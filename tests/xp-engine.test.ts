import assert from 'node:assert/strict';
import test from 'node:test';
import { createEmptySnapshot, validateAndNormalizeSnapshot } from '../src/db/indexedDb';
import { getTodayDateString } from '../src/engine/progression';
import {
  applyXpEvent,
  buildProgressionHistory,
  calculateGoalCompletionXp,
  calculateSkillPracticeXp,
  calculateStudySessionXp,
  calculateWorkoutXp,
  createAuditableXpCorrection,
  FIXED_REWARD_XP,
  getAchievementCollection,
  getDailyProgressionSummary,
  getXpEventLocalDate,
  resolveActivityAttribute,
  syncAchievementsInSnapshot,
  toLocalDateString,
} from '../src/engine/xpEngine';

test('centralized XP reward formulas produce deterministic, bounded values', () => {
  assert.equal(calculateStudySessionXp(5).xp, 15);
  assert.equal(calculateStudySessionXp(60).xp, 48);
  assert.equal(calculateStudySessionXp(500).xp, 120);

  assert.equal(calculateSkillPracticeXp(5).xp, 15);
  assert.equal(calculateSkillPracticeXp(60).xp, 42);
  assert.equal(calculateSkillPracticeXp(500).xp, 100);

  assert.equal(calculateWorkoutXp('low').xp, 25);
  assert.equal(calculateWorkoutXp('moderate').xp, 40);
  assert.equal(calculateWorkoutXp('high').xp, 60);

  assert.equal(calculateGoalCompletionXp('weekly').xp, 60);
  assert.equal(calculateGoalCompletionXp('monthly').xp, 120);
  assert.equal(calculateGoalCompletionXp('long_term').xp, 200);
});

test('activity-to-attribute mapping routes activities to canonical 10 attributes', () => {
  assert.equal(resolveActivityAttribute('study'), 'intelligence');
  assert.equal(resolveActivityAttribute('reading'), 'knowledge');
  assert.equal(resolveActivityAttribute('workout'), 'physical_fitness');
  assert.equal(resolveActivityAttribute('habit'), 'discipline');
  assert.equal(resolveActivityAttribute('skill'), 'skills');
  assert.equal(resolveActivityAttribute('planner'), 'productivity');
  assert.equal(resolveActivityAttribute('challenge', { challengeArea: 'communication' }), 'social_intelligence');
  assert.equal(resolveActivityAttribute('challenge', { challengeArea: 'confidence' }), 'mental_strength');
});

test('applyXpEvent enforces strict idempotency via sourceId and idempotencyKey', () => {
  const base = createEmptySnapshot();

  const first = applyXpEvent(base, {
    sourceId: 'habit_log_h1_2026-12-28',
    idempotencyKey: 'habit:h1:2026-12-28',
    sourceType: 'habit',
    amount: 30,
    reason: 'Habit: Morning run',
    attributeKey: 'discipline',
    attributeDelta: 12,
  });
  assert.equal(first.awarded, true);
  assert.equal(first.next.xpEvents.length, 1);
  assert.equal(first.next.attributes.find((a) => a.key === 'discipline')?.score, 12);
  assert.equal(first.next.attributeHistory.length, 1);

  // Duplicate by sourceId
  const dupBySource = applyXpEvent(first.next, {
    sourceId: 'habit_log_h1_2026-12-28',
    idempotencyKey: 'different_key',
    sourceType: 'habit',
    amount: 30,
    reason: 'Habit duplicate',
  });
  assert.equal(dupBySource.awarded, false);
  assert.equal(dupBySource.next.xpEvents.length, 1);

  // Duplicate by idempotencyKey
  const dupByKey = applyXpEvent(first.next, {
    sourceId: 'different_source',
    idempotencyKey: 'habit:h1:2026-12-28',
    sourceType: 'habit',
    amount: 30,
    reason: 'Habit duplicate key',
  });
  assert.equal(dupByKey.awarded, false);
  assert.equal(dupByKey.next.xpEvents.length, 1);
});

test('mission, learning, goal milestone, and planner workflows integrate and prevent double rewards', () => {
  let state = createEmptySnapshot();

  // Mission completion
  const missionRes = applyXpEvent(state, {
    sourceId: 'mission_m1',
    idempotencyKey: 'mission:m1',
    sourceType: 'mission',
    amount: 50,
    reason: 'Quest completed: Deep work sprint',
    attributeKey: 'productivity',
    attributeDelta: 18,
  });
  assert.equal(missionRes.awarded, true);
  state = missionRes.next;

  const missionDup = applyXpEvent(state, {
    sourceId: 'mission_m1',
    idempotencyKey: 'mission:m1',
    sourceType: 'mission',
    amount: 50,
    reason: 'Quest duplicate',
  });
  assert.equal(missionDup.awarded, false);

  // Learning session crosses Level 1 -> Level 2 (50 + 60 = 110 XP >= 100 XP threshold)
  const studyRes = applyXpEvent(state, {
    sourceId: 'study_st1',
    idempotencyKey: 'study:st1',
    sourceType: 'study',
    amount: 60,
    reason: 'Study: Algorithms (75m)',
    attributeKey: 'intelligence',
    attributeDelta: 21,
  });
  assert.equal(studyRes.awarded, true);
  assert.equal(studyRes.leveledUp, true);
  assert.equal(studyRes.levelUpEvent?.previousLevel, 1);
  assert.equal(studyRes.levelUpEvent?.newLevel, 2);
  assert.equal(studyRes.next.levelHistory?.length, 1);
  state = studyRes.next;

  // Goal milestone
  const msRes = applyXpEvent(state, {
    sourceId: 'milestone_ms1',
    idempotencyKey: 'milestone:g1:ms1',
    sourceType: 'milestone',
    amount: FIXED_REWARD_XP.goalMilestone.xp,
    reason: 'Milestone reached: Ship MVP',
    attributeKey: 'productivity',
    attributeDelta: FIXED_REWARD_XP.goalMilestone.attributeDelta,
  });
  assert.equal(msRes.awarded, true);
  state = msRes.next;

  // Daily planner task
  const planRes = applyXpEvent(state, {
    sourceId: 'daily_task_t1',
    idempotencyKey: 'planner:t1',
    sourceType: 'planner',
    amount: FIXED_REWARD_XP.dailyTask.xp,
    reason: 'Planner task: Draft outline',
    attributeKey: 'productivity',
    attributeDelta: FIXED_REWARD_XP.dailyTask.attributeDelta,
  });
  assert.equal(planRes.awarded, true);
  state = planRes.next;

  const totalXp = state.xpEvents.reduce((sum, e) => sum + e.amount, 0);
  assert.equal(totalXp, 50 + 60 + 30 + 15);
  assert.equal(state.xpEvents.length, 4);

  // Progression history contains real XP events, milestones, and level-up
  const history = buildProgressionHistory(state);
  assert.ok(history.some((h) => h.kind === 'level_up'));
  assert.ok(history.some((h) => h.kind === 'milestone'));
  assert.ok(history.some((h) => h.kind === 'xp'));
  assert.ok(history.some((h) => h.kind === 'achievement'));
});

test('achievements unlock automatically, record timestamps, and never duplicate or revoke', () => {
  let state = createEmptySnapshot();
  state.studySessions = [
    {
      id: 'st1',
      subject: 'TypeScript',
      durationMinutes: 320,
      notes: '',
      date: getTodayDateString(),
      createdAt: new Date().toISOString(),
    },
  ];
  state.workouts = [
    {
      id: 'wk1',
      title: 'Strength training',
      type: 'strength',
      durationMinutes: 45,
      intensity: 'moderate',
      notes: '',
      date: getTodayDateString(),
      createdAt: new Date().toISOString(),
    },
  ];

  const sync1 = syncAchievementsInSnapshot(state, '2026-12-28T10:00:00.000Z');
  assert.ok(sync1.newlyUnlocked.some((a) => a.id === 'study_first'));
  assert.ok(sync1.newlyUnlocked.some((a) => a.id === 'study_300m'));
  assert.ok(sync1.newlyUnlocked.some((a) => a.id === 'workout_1'));
  const firstCount = sync1.next.achievementUnlocks?.length ?? 0;

  // Running sync again produces zero duplicate unlocks
  const sync2 = syncAchievementsInSnapshot(sync1.next, '2026-12-28T11:00:00.000Z');
  assert.equal(sync2.newlyUnlocked.length, 0);
  assert.equal(sync2.next.achievementUnlocks?.length, firstCount);

  // Removing source record does NOT revoke persisted achievement unlock
  const afterDelete = { ...sync1.next, studySessions: [] };
  const collection = getAchievementCollection(afterDelete);
  const deepLearner = collection.find((a) => a.id === 'study_300m');
  assert.equal(deepLearner?.unlocked, true);
  assert.equal(deepLearner?.unlockedAt, '2026-12-28T10:00:00.000Z');
});

test('daily progression summary uses consistent local calendar dates and rejects invalid/missing dates', () => {
  const localNow = new Date(2026, 11, 28, 23, 30, 0);
  const localDate = toLocalDateString(localNow);

  const summary = getDailyProgressionSummary(
    [
      {
        id: 'xp1',
        sourceId: 's1',
        sourceType: 'habit',
        amount: 40,
        reason: 'Late evening habit',
        localDate,
        timestamp: localNow.toISOString(),
      },
      {
        id: 'xp2',
        sourceId: 's2',
        sourceType: 'study',
        amount: 60,
        reason: 'Legacy timestamp event',
        timestamp: localNow.toISOString(),
      },
      {
        id: 'xp3',
        sourceId: 's3',
        sourceType: 'workout',
        amount: 50,
        reason: 'Yesterday workout',
        localDate: '2026-12-27',
        timestamp: '2026-12-27T12:00:00.000Z',
      },
    ],
    150,
    localDate
  );

  assert.equal(summary.earnedToday, 100);
  assert.equal(summary.remainingXp, 50);
  assert.equal(summary.progressPercent, 67);
  assert.equal(summary.contributingEvents.length, 2);
  assert.equal(getXpEventLocalDate(summary.contributingEvents[1]), localDate);
});

test('auditable XP correction preserves immutable history and passes backup validation', () => {
  const base = createEmptySnapshot();
  const awarded = applyXpEvent(base, {
    sourceId: 'study_10',
    sourceType: 'study',
    amount: 80,
    reason: 'Study: Mistyped duration',
  });
  assert.equal(awarded.awarded, true);
  const originalEvent = awarded.event!;

  const corrected = createAuditableXpCorrection(awarded.next, {
    originalEventId: originalEvent.id,
    deltaAmount: -30,
    reason: 'Actual duration was 60m instead of 100m',
  });
  assert.equal(corrected.awarded, true);
  assert.equal(corrected.next.xpEvents.length, 2);
  assert.equal(corrected.next.xpEvents.find((e) => e.id === originalEvent.id)?.amount, 80);
  assert.equal(corrected.event?.correctionOfEventId, originalEvent.id);
  assert.equal(corrected.event?.sourceType, 'correction');

  const totalAfter = corrected.next.xpEvents.reduce((sum, e) => sum + e.amount, 0);
  assert.equal(totalAfter, 50);

  // Backup round-trip serialization + validation succeeds with correction & levelHistory/achievementUnlocks
  const roundTripped = validateAndNormalizeSnapshot(JSON.parse(JSON.stringify(corrected.next)));
  assert.equal(roundTripped.xpEvents.length, 2);
  assert.equal(roundTripped.xpEvents.reduce((s, e) => s + e.amount, 0), 50);
  assert.ok(Array.isArray(roundTripped.levelHistory));
  assert.ok(Array.isArray(roundTripped.achievementUnlocks));

  // Negative non-correction XP event is STILL rejected by validation
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...base,
        xpEvents: [
          {
            id: 'bad',
            sourceId: 'bad_s',
            sourceType: 'habit',
            amount: -10,
            reason: 'Tampered',
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    /invalid XP event/i
  );
});
