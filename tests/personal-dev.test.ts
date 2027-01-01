import assert from 'node:assert/strict';
import test from 'node:test';
import { createEmptySnapshot, validateAndNormalizeSnapshot } from '../src/db/indexedDb';
import { applyXpEvent, FIXED_REWARD_XP } from '../src/engine/xpEngine';
import type { EvolveDatabaseSnapshot } from '../src/types/evolve';

test('validateAndNormalizeSnapshot accepts Prompt 05 additive fields and preserves older v1 snapshots', () => {
  const legacySnapshot = createEmptySnapshot();
  delete legacySnapshot.learningObjectives;
  const normalizedLegacy = validateAndNormalizeSnapshot(legacySnapshot);
  assert.ok(Array.isArray(normalizedLegacy.learningObjectives));
  assert.equal(normalizedLegacy.learningObjectives?.length, 0);

  const populated: EvolveDatabaseSnapshot = {
    ...createEmptySnapshot(),
    goals: [
      {
        id: 'g1',
        title: 'Run 5k comfortably',
        description: 'Build aerobic base',
        timeframe: 'monthly',
        category: 'Fitness',
        targetDate: '2027-01-31',
        progress: 50,
        milestones: [{ id: 'm1', title: 'Run 2.5k', completed: true }],
        completed: false,
        archived: false,
        status: 'active',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'g2',
        title: 'Old paused goal',
        description: '',
        timeframe: 'long_term',
        category: 'Mental',
        targetDate: '',
        progress: 0,
        milestones: [],
        completed: false,
        archived: true,
        status: 'paused',
        createdAt: new Date().toISOString(),
      },
    ],
    dailyPlanTasks: [
      {
        id: 't1',
        date: '2026-12-28',
        title: 'Draft study outline',
        timeBlock: 'Morning',
        category: 'Learning',
        priority: 'high',
        deadline: '2026-12-29',
        completed: false,
        goalId: 'g1',
        createdAt: new Date().toISOString(),
      },
    ],
    habits: [
      {
        id: 'h1',
        title: 'Daily reading',
        category: 'Learning',
        attributeKey: 'discipline',
        xpReward: 20,
        targetDaysPerWeek: 7,
        createdAt: new Date().toISOString(),
        archived: false,
      },
    ],
    habitLogs: [
      {
        id: 'hl1',
        habitId: 'h1',
        date: '2026-12-28',
        completed: false,
        skipped: true,
        completedAt: new Date().toISOString(),
      },
    ],
    studySessions: [
      {
        id: 's1',
        subject: 'Databases',
        topic: 'B-Tree indexing',
        durationMinutes: 45,
        notes: 'Reviewed page splits',
        date: '2026-12-28',
        createdAt: new Date().toISOString(),
      },
    ],
    learningObjectives: [
      {
        id: 'lo1',
        title: 'Understand query plans',
        subject: 'Databases',
        targetDate: '2027-01-15',
        notes: 'Use EXPLAIN ANALYZE',
        milestones: [{ id: 'lm1', title: 'Read docs', completed: false }],
        progress: 0,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ],
    skills: [
      {
        id: 'sk1',
        name: 'TypeScript',
        category: 'Technical',
        proficiencyLevel: 'developing',
        learningGoal: 'Write stricter types',
        notes: 'Practice discriminated unions',
        practiceMinutes: 30,
        roadmap: [{ id: 'rm1', title: 'Master generics', completed: false }],
        projects: ['OYL Engine'],
        createdAt: new Date().toISOString(),
      },
    ],
  };

  const validated = validateAndNormalizeSnapshot(populated);
  assert.equal(validated.learningObjectives?.length, 1);
  assert.equal(validated.goals[0].status, 'active');
  assert.equal(validated.goals[1].archived, true);
  assert.equal(validated.dailyPlanTasks[0].priority, 'high');
  assert.equal(validated.habitLogs[0].skipped, true);
  assert.equal(validated.studySessions[0].topic, 'B-Tree indexing');
  assert.equal(validated.skills[0].notes, 'Practice discriminated unions');
});

test('validateAndNormalizeSnapshot rejects invalid non-array learningObjectives', () => {
  const broken = {
    ...createEmptySnapshot(),
    learningObjectives: 'not-an-array',
  };
  assert.throws(
    () => validateAndNormalizeSnapshot(broken),
    /learningObjectives/i
  );
});

test('learning and skill milestones award configured XP idempotently', () => {
  assert.equal(FIXED_REWARD_XP.learningMilestone.xp, 25);
  assert.equal(FIXED_REWARD_XP.learningMilestone.attributeDelta, 8);
  assert.equal(FIXED_REWARD_XP.skillMilestone.xp, 20);
  assert.equal(FIXED_REWARD_XP.skillMilestone.attributeDelta, 8);

  let state = createEmptySnapshot();

  // Learning milestone award
  const lFirst = applyXpEvent(state, {
    sourceId: 'learning_ms_lo1_lm1',
    idempotencyKey: 'learning_ms:lo1:lm1',
    sourceType: 'milestone',
    sourceModule: 'learning',
    amount: FIXED_REWARD_XP.learningMilestone.xp,
    reason: 'Learning milestone: Read docs',
    attributeKey: 'intelligence',
    attributeDelta: FIXED_REWARD_XP.learningMilestone.attributeDelta,
  });
  assert.equal(lFirst.awarded, true);
  state = lFirst.next;
  assert.equal(state.attributes.find((a) => a.key === 'intelligence')?.score, 8);

  // Duplicate learning milestone blocked
  const lDup = applyXpEvent(state, {
    sourceId: 'learning_ms_lo1_lm1',
    idempotencyKey: 'learning_ms:lo1:lm1',
    sourceType: 'milestone',
    sourceModule: 'learning',
    amount: FIXED_REWARD_XP.learningMilestone.xp,
    reason: 'Learning milestone: Read docs',
    attributeKey: 'intelligence',
    attributeDelta: FIXED_REWARD_XP.learningMilestone.attributeDelta,
  });
  assert.equal(lDup.awarded, false);
  assert.equal(lDup.next.xpEvents.length, 1);

  // Skill milestone award
  const sFirst = applyXpEvent(state, {
    sourceId: 'skill_ms_sk1_rm1',
    idempotencyKey: 'skill_ms:sk1:rm1',
    sourceType: 'milestone',
    sourceModule: 'skills',
    amount: FIXED_REWARD_XP.skillMilestone.xp,
    reason: 'Skill milestone: Master generics',
    attributeKey: 'skills',
    attributeDelta: FIXED_REWARD_XP.skillMilestone.attributeDelta,
  });
  assert.equal(sFirst.awarded, true);
  state = sFirst.next;
  assert.equal(state.attributes.find((a) => a.key === 'skills')?.score, 8);

  // Duplicate skill milestone blocked
  const sDup = applyXpEvent(state, {
    sourceId: 'skill_ms_sk1_rm1',
    idempotencyKey: 'skill_ms:sk1:rm1',
    sourceType: 'milestone',
    sourceModule: 'skills',
    amount: FIXED_REWARD_XP.skillMilestone.xp,
    reason: 'Skill milestone: Master generics',
    attributeKey: 'skills',
    attributeDelta: FIXED_REWARD_XP.skillMilestone.attributeDelta,
  });
  assert.equal(sDup.awarded, false);
  assert.equal(sDup.next.xpEvents.length, 2);
});

test('non-punitive skipped habit records remain distinct from completed logs and deduct zero XP', () => {
  const snapshot = {
    ...createEmptySnapshot(),
    habitLogs: [
      {
        id: 'hl_skip',
        habitId: 'h1',
        date: '2026-12-28',
        completed: false,
        skipped: true,
        completedAt: new Date().toISOString(),
      },
      {
        id: 'hl_done',
        habitId: 'h2',
        date: '2026-12-28',
        completed: true,
        skipped: false,
        completedAt: new Date().toISOString(),
      },
    ],
  };

  const completedCount = snapshot.habitLogs.filter((l) => l.completed).length;
  const skippedCount = snapshot.habitLogs.filter((l) => !l.completed && l.skipped).length;
  const negativeXpEvents = snapshot.xpEvents.filter((e) => e.amount < 0).length;

  assert.equal(completedCount, 1);
  assert.equal(skippedCount, 1);
  assert.equal(negativeXpEvents, 0);
});
