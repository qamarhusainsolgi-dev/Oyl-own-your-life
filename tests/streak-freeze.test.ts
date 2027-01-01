import assert from 'node:assert/strict';
import test from 'node:test';
import { createEmptySnapshot, validateAndNormalizeSnapshot } from '../src/db/indexedDb';
import {
  activateStreakFreeze,
  computeHabitStreak,
  computeStreak,
  evaluateStreakFreezeRewards,
  getDefaultStreakFreezeState,
  getPastDateString,
  getStreakProtectionStatus,
  getTodayDateString,
  MAX_STREAK_FREEZES,
  toggleStreakFreezeAutoArm,
} from '../src/engine/progression';

test('computeStreak bridges frozen days without inflating completed streak counts', () => {
  const today = getTodayDateString();
  const d1 = getPastDateString(1);
  const d2 = getPastDateString(2);
  const d3 = getPastDateString(3);

  // Missed yesterday breaks normal streak from 2 -> 0
  assert.equal(computeStreak([d2, d3]), 0);

  // Freezing missed yesterday rescues the 2-day streak without counting d1 as completed
  assert.equal(computeStreak([d2, d3], [d1]), 2);

  // Freezing a mid-chain gap keeps total equal to active days only
  assert.equal(computeStreak([today, d2, d3], [d1]), 3);

  // Freezing today while resting keeps yesterday's streak intact
  assert.equal(computeStreak([d1, d2], [today]), 2);

  // Only frozen days with zero active days never produce a fake streak
  assert.equal(computeStreak([], [today, d1]), 0);
});

test('evaluateStreakFreezeRewards grants idempotently up to max capacity and resumes after spending', () => {
  let freeze = getDefaultStreakFreezeState();

  // First habit / XP milestone awards starter shield
  const r1 = evaluateStreakFreezeRewards(freeze, {
    totalXp: 25,
    streak: 1,
    habitLogsCount: 1,
  });
  assert.equal(r1.earnedCount, 1);
  assert.equal(r1.nextState.available, 1);
  freeze = r1.nextState;

  // Duplicate evaluation with same metrics awards nothing
  const rDup = evaluateStreakFreezeRewards(freeze, {
    totalXp: 25,
    streak: 1,
    habitLogsCount: 1,
  });
  assert.equal(rDup.earnedCount, 0);
  assert.equal(rDup.nextState.available, 1);

  // Reaching 3-day streak + 10 habits + 7-day streak hits capacity 3 without wasting 7-day milestone
  const rCap = evaluateStreakFreezeRewards(freeze, {
    totalXp: 250,
    streak: 7,
    habitLogsCount: 10,
  });
  assert.equal(rCap.earnedCount, 2);
  assert.equal(rCap.nextState.available, MAX_STREAK_FREEZES);
  freeze = rCap.nextState;

  // Spending 1 freeze allows the held milestone (streak_7) to be claimed on next sync
  const today = getTodayDateString();
  const used = activateStreakFreeze(freeze, today);
  assert.equal(used.activated, true);
  assert.equal(used.nextState.available, 2);

  const rAfterSpend = evaluateStreakFreezeRewards(used.nextState, {
    totalXp: 250,
    streak: 7,
    habitLogsCount: 10,
  });
  assert.equal(rAfterSpend.earnedCount, 1);
  assert.equal(rAfterSpend.nextState.available, MAX_STREAK_FREEZES);
});

test('activateStreakFreeze and getStreakProtectionStatus handle rescue, today protection, and validation guards', () => {
  const today = getTodayDateString();
  const d1 = getPastDateString(1);
  const d2 = getPastDateString(2);
  const d3 = getPastDateString(3);

  const state = {
    ...getDefaultStreakFreezeState(),
    available: 1,
    earnedMilestoneIds: ['first_activity'],
  };

  // Missed yesterday with active d2 and d3 can be rescued
  const statusBefore = getStreakProtectionStatus([d2, d3], state);
  assert.equal(statusBefore.currentStreak, 0);
  assert.equal(statusBefore.canRescueYesterday, true);
  assert.equal(statusBefore.rescuableStreak, 2);

  const rescued = activateStreakFreeze(state, d1);
  assert.equal(rescued.activated, true);
  assert.equal(rescued.nextState.available, 0);
  assert.deepEqual(rescued.nextState.frozenDates, [d1]);

  // Re-activating same date or with 0 inventory fails gracefully
  const emptyRetry = activateStreakFreeze(rescued.nextState, today);
  assert.equal(emptyRetry.activated, false);

  const duplicateDate = activateStreakFreeze({ ...rescued.nextState, available: 1 }, d1);
  assert.equal(duplicateDate.activated, false);

  const invalidDate = activateStreakFreeze(state, '2026-02-30');
  assert.equal(invalidDate.activated, false);

  // Active streak with today open allows Protect Today
  const statusAfter = getStreakProtectionStatus([d2, d3], { ...rescued.nextState, available: 1 });
  assert.equal(statusAfter.currentStreak, 2);
  assert.equal(statusAfter.canRescueYesterday, false);
  assert.equal(statusAfter.canProtectToday, true);

  // Auto-arm toggle flips cleanly
  const armed = toggleStreakFreezeAutoArm(state);
  assert.equal(armed.armedForMissedDay, true);
  assert.equal(toggleStreakFreezeAutoArm(armed).armedForMissedDay, false);
});

test('validateAndNormalizeSnapshot preserves legacy snapshots and validates streakFreeze fields', () => {
  const legacy = createEmptySnapshot();
  delete legacy.streakFreeze;
  const normalizedLegacy = validateAndNormalizeSnapshot(legacy);
  assert.equal(normalizedLegacy.streakFreeze?.available, 0);
  assert.equal(normalizedLegacy.streakFreeze?.maxCapacity, MAX_STREAK_FREEZES);
  assert.deepEqual(normalizedLegacy.streakFreeze?.frozenDates, []);

  const valid = {
    ...createEmptySnapshot(),
    streakFreeze: {
      available: 2,
      maxCapacity: 3,
      frozenDates: ['2026-12-27', '2026-12-27'],
      earnedMilestoneIds: ['first_activity', 'streak_3'],
      armedForMissedDay: true,
      lastUpdatedAt: '2026-12-28T10:00:00.000Z',
    },
  };
  const normalizedValid = validateAndNormalizeSnapshot(valid);
  assert.equal(normalizedValid.streakFreeze?.available, 2);
  assert.deepEqual(normalizedValid.streakFreeze?.frozenDates, ['2026-12-27']);
  assert.equal(normalizedValid.streakFreeze?.armedForMissedDay, true);

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...createEmptySnapshot(),
        streakFreeze: { available: -1, maxCapacity: 3, frozenDates: [], earnedMilestoneIds: [] },
      }),
    /streakFreeze\.available/i
  );

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...createEmptySnapshot(),
        streakFreeze: {
          available: 1,
          maxCapacity: 3,
          frozenDates: ['2026-02-30'],
          earnedMilestoneIds: [],
        },
      }),
    /streakFreeze\.frozenDates/i
  );

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...createEmptySnapshot(),
        streakFreeze: {
          available: 1,
          maxCapacity: 3,
          frozenDates: [],
          earnedMilestoneIds: [],
          armedForMissedDay: 'yes',
        },
      }),
    /armedForMissedDay/i
  );
});

test('computeHabitStreak isolates per-habit completions and bridges frozen days', () => {
  const today = getTodayDateString();
  const d1 = getPastDateString(1);
  const d2 = getPastDateString(2);
  const d3 = getPastDateString(3);

  const logs = [
    { habitId: 'h1', date: today, completed: true },
    { habitId: 'h1', date: d2, completed: true },
    { habitId: 'h1', date: d3, completed: true },
    { habitId: 'h2', date: d1, completed: true },
    { habitId: 'h2', date: d2, completed: false },
  ];

  // Without freeze, h1 breaks on missed d1 (only today counts)
  assert.equal(computeHabitStreak(logs, 'h1'), 1);
  // With d1 frozen, h1 bridges cleanly to 3 completed days
  assert.equal(computeHabitStreak(logs, 'h1', [d1]), 3);
  // h2 ignores h1 logs and incomplete entries
  assert.equal(computeHabitStreak(logs, 'h2'), 1);
  // Missing habit returns 0
  assert.equal(computeHabitStreak(logs, 'h_none', [today, d1]), 0);
});

test('validateAndNormalizeSnapshot preserves optional habit description and rejects non-strings', () => {
  const withDesc = {
    ...createEmptySnapshot(),
    habits: [
      {
        id: 'hab_1',
        title: 'Read nightly',
        description: 'Leave book on pillow',
        category: 'Learning',
        attributeKey: 'knowledge' as const,
        xpReward: 20,
        targetDaysPerWeek: 7,
        createdAt: '2026-12-28T10:00:00.000Z',
        archived: false,
      },
    ],
  };
  const normalized = validateAndNormalizeSnapshot(withDesc);
  assert.equal(normalized.habits[0]?.description, 'Leave book on pillow');

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...createEmptySnapshot(),
        habits: [
          {
            id: 'hab_bad',
            title: 'Read nightly',
            description: 123,
            category: 'Learning',
            attributeKey: 'knowledge',
            xpReward: 20,
            targetDaysPerWeek: 7,
            createdAt: '2026-12-28T10:00:00.000Z',
            archived: false,
          },
        ],
      }),
    /invalid description/i
  );
});
