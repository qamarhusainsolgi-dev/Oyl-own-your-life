import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ATTRIBUTE_DEFINITIONS,
  computeStreak,
  evaluateAchievements,
  getAttributeLevelInfo,
  getLevelInfo,
  getPastDateString,
  getRankTitle,
  getSuggestedQuests,
  getTodayDateString,
} from '../src/engine/progression';
import { createEmptySnapshot, validateAndNormalizeSnapshot } from '../src/db/indexedDb';

test('getLevelInfo preserves exact 50 * L * (L - 1) curve', () => {
  assert.equal(getLevelInfo(0).level, 1);
  assert.equal(getLevelInfo(0).xpForNextLevel, 100);
  assert.equal(getLevelInfo(99).level, 1);
  assert.equal(getLevelInfo(100).level, 2);
  assert.equal(getLevelInfo(100).xpIntoLevel, 0);
  assert.equal(getLevelInfo(100).xpForNextLevel, 200);
  assert.equal(getLevelInfo(300).level, 3);
  assert.equal(getLevelInfo(1000).level, 5);
  assert.equal(getLevelInfo(4500).level, 10);
  assert.equal(getLevelInfo(-50).level, 1);
  assert.equal(getLevelInfo(-50).totalXp, 0);
});

test('getRankTitle matches milestone level tiers', () => {
  assert.equal(getRankTitle(1), 'Initiate');
  assert.equal(getRankTitle(5), 'Apprentice');
  assert.equal(getRankTitle(10), 'Practitioner');
  assert.equal(getRankTitle(15), 'Adept');
  assert.equal(getRankTitle(25), 'Vanguard');
  assert.equal(getRankTitle(35), 'Architect');
  assert.equal(getRankTitle(50), 'Sovereign');
});

test('getAttributeLevelInfo scales on 25 * L * (L - 1)', () => {
  assert.equal(getAttributeLevelInfo(0).level, 1);
  assert.equal(getAttributeLevelInfo(49).level, 1);
  assert.equal(getAttributeLevelInfo(50).level, 2);
  assert.equal(getAttributeLevelInfo(150).level, 3);
  assert.equal(getAttributeLevelInfo(-10).score, 0);
});

test('computeStreak handles today, yesterday grace, duplicates, and gaps', () => {
  const today = getTodayDateString();
  const d1 = getPastDateString(1);
  const d2 = getPastDateString(2);
  const d4 = getPastDateString(4);

  assert.equal(computeStreak([]), 0);
  assert.equal(computeStreak([today, today, d1, d2]), 3);
  assert.equal(computeStreak([d1, d2]), 2);
  assert.equal(computeStreak([d2, d4]), 0);
  assert.equal(computeStreak([today, d2]), 1);
});

test('evaluateAchievements unlocks expected milestones without false positives', () => {
  const empty = evaluateAchievements({
    totalXp: 0,
    level: 1,
    streak: 0,
    completedMissions: 0,
    completedGoals: 0,
    habitLogsCount: 0,
    journalCount: 0,
  });
  assert.equal(empty.filter((a) => a.unlocked).length, 0);

  const unlocked = evaluateAchievements({
    totalXp: 1200,
    level: 5,
    streak: 7,
    completedMissions: 10,
    completedGoals: 3,
    habitLogsCount: 25,
    journalCount: 7,
  });
  assert.equal(unlocked.find((a) => a.id === 'first_xp')?.unlocked, true);
  assert.equal(unlocked.find((a) => a.id === 'streak_7')?.unlocked, true);
  assert.equal(unlocked.find((a) => a.id === 'level_5')?.unlocked, true);
  assert.equal(unlocked.find((a) => a.id === 'level_10')?.unlocked, false);
  assert.equal(unlocked.find((a) => a.id === 'missions_10')?.unlocked, true);
  assert.equal(unlocked.find((a) => a.id === 'goals_3')?.unlocked, true);
  assert.equal(unlocked.find((a) => a.id === 'habits_25')?.unlocked, true);
  assert.equal(unlocked.find((a) => a.id === 'journal_7')?.unlocked, true);
});

test('getSuggestedQuests prioritizes selected focus areas and caps at 4', () => {
  const defaults = getSuggestedQuests();
  assert.equal(defaults.length, 4);

  const focused = getSuggestedQuests(['financial_intelligence', 'creativity']);
  assert.equal(focused.length, 4);
  assert.equal(focused[0].attributeKey, 'financial_intelligence');
  assert.equal(focused[1].attributeKey, 'creativity');
});

test('validateAndNormalizeSnapshot accepts valid v1 backup and fills missing attributes', () => {
  const minimal = {
    version: 1,
    attributes: [{ key: 'discipline', score: 40, updatedAt: '2026-01-01T00:00:00.000Z' }],
    learningSubjects: ['Systems Design', 'Writing'],
  };
  const normalized = validateAndNormalizeSnapshot(minimal);
  assert.equal(normalized.version, 1);
  assert.equal(normalized.attributes.length, ATTRIBUTE_DEFINITIONS.length);
  assert.equal(normalized.attributes.find((a) => a.key === 'discipline')?.score, 40);
  assert.equal(normalized.attributes.find((a) => a.key === 'knowledge')?.score, 0);
  assert.deepEqual(normalized.learningSubjects, ['Systems Design', 'Writing']);
});

test('validateAndNormalizeSnapshot rejects invalid or unsafe payloads', () => {
  const base = createEmptySnapshot();

  assert.throws(() => validateAndNormalizeSnapshot(null), /valid JSON object/i);
  assert.throws(() => validateAndNormalizeSnapshot({ ...base, version: 99 }), /Unsupported backup version/i);
  assert.throws(() => validateAndNormalizeSnapshot({ ...base, attributes: [] }), /attributes list/i);
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...base,
        attributes: [{ key: 'unknown_attr', score: 10, updatedAt: '' }],
      }),
    /unknown attribute key/i
  );
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...base,
        xpEvents: [
          {
            id: 'xp_1',
            sourceId: 'src_1',
            sourceType: 'habit',
            amount: -10,
            reason: 'invalid',
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    /invalid XP event/i
  );
  assert.throws(
    () => validateAndNormalizeSnapshot({ ...base, habits: 'not-an-array' }),
    /must be an array/i
  );
  assert.throws(
    () => validateAndNormalizeSnapshot({ ...base, learningSubjects: 'invalid' }),
    /learningSubjects/i
  );
});
