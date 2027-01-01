import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyDispatchChoice,
  claimDailyAetherContract,
  computeAetherResonance,
  equipMarketItem,
  evaluateDailyAetherContract,
  formatConcordCurrency,
  getEquippedCosmetics,
  isCodexUnlocked,
  isNodeUnlocked,
  purchaseMarketItem,
  DEFAULT_AETHERIA_PROGRESS,
} from '../src/engine/aetheriaEngine';
import { AETHERIA_CODEX, GREYWATCH_MARCH_NODES } from '../src/data/aetheriaWorld';
import {
  computeBestStreakEver,
  computeConsistencyInsights,
  computeDailyActionProgress,
  computeDailyTriadStatus,
  computeSkillMasteryTree,
} from '../src/engine/consistencyEngine';
import { createEmptySnapshot } from '../src/db/indexedDb';

test('computeAetherResonance scales deterministically from real XP, streaks, and skill minutes', () => {
  const zero = computeAetherResonance({
    totalXp: 0,
    streak: 0,
    totalSkillMinutes: 0,
    activeDaysLast30: 0,
  });
  assert.equal(zero.resonance, 0);
  assert.equal(zero.tierName, 'Unawakened');

  const adept = computeAetherResonance({
    totalXp: 250,
    streak: 4,
    totalSkillMinutes: 60,
    activeDaysLast30: 6,
  });
  // 250 + 60 + 90 + 60 = 460
  assert.equal(adept.resonance, 460);
  assert.equal(adept.tierName, 'Adept');
  assert.equal(adept.nextTierName, 'Expert');
});

test('applyDispatchChoice grants Concord Marks once per site and unlocks linked codex lore', () => {
  const first = applyDispatchChoice(DEFAULT_AETHERIA_PROGRESS, 'valewatch', 'repair_channels');
  assert.equal(first.applied, true);
  assert.equal(first.rewardMarks, 12);
  assert.equal(first.nextProgress.marks, 12);
  assert.equal(first.nextProgress.standing, 20);

  // Idempotent — repeating same dispatch grants 0
  const second = applyDispatchChoice(first.nextProgress, 'valewatch', 'reinforce_patrols');
  assert.equal(second.applied, false);
  assert.equal(second.nextProgress.marks, 12);

  const valemontCodex = AETHERIA_CODEX.find((c) => c.id === 'codex_house_valemont')!;
  assert.equal(
    isCodexUnlocked(valemontCodex, first.nextProgress, { resonance: 0, totalSkillMinutes: 0, streak: 0 }),
    true
  );

  assert.equal(formatConcordCurrency(12), '12 M');
  assert.equal(formatConcordCurrency(135), '1 Cr 35 M');
});

test('isNodeUnlocked enforces real skill minutes and streak requirements', () => {
  const thornrest = GREYWATCH_MARCH_NODES.find((n) => n.id === 'thornrest')!;
  assert.equal(
    isNodeUnlocked(thornrest, { resonance: 150, totalSkillMinutes: 10, streak: 2, activeDaysLast30: 2 }),
    false
  );
  assert.equal(
    isNodeUnlocked(thornrest, { resonance: 150, totalSkillMinutes: 20, streak: 2, activeDaysLast30: 2 }),
    true
  );
});

test('computeBestStreakEver bridges frozen days cleanly and computeConsistencyInsights builds 84-day heatmap', () => {
  const best = computeBestStreakEver(
    ['2026-12-01', '2026-12-02', '2026-12-04', '2026-12-05'],
    ['2026-12-03']
  );
  assert.equal(best, 4);

  const snap = createEmptySnapshot();
  snap.habits.push({
    id: 'h1',
    title: 'Practice coding',
    category: 'Skills',
    attributeKey: 'skills',
    xpReward: 20,
    targetDaysPerWeek: 5,
    createdAt: '2026-12-01T00:00:00.000Z',
    archived: false,
  });
  snap.habitLogs.push({
    id: 'hl1',
    habitId: 'h1',
    date: '2026-12-31',
    completed: true,
    completedAt: '2026-12-31T08:00:00.000Z',
  });
  snap.xpEvents.push({
    id: 'x1',
    sourceId: 's1',
    sourceType: 'skill',
    amount: 45,
    reason: 'Skill practice',
    localDate: '2026-12-31',
    timestamp: '2026-12-31T08:10:00.000Z',
  });

  const insights = computeConsistencyInsights(snap, { today: '2026-12-31', days: 84 });
  assert.equal(insights.heatmap.length, 84);
  assert.equal(insights.activeDaysLast30, 1);
  assert.equal(insights.skillConsistencyDays, 1);
  assert.equal(insights.nextBestMove.target, 'skills');
});

test('evaluateDailyAetherContract and claimDailyAetherContract enforce daily idempotency', () => {
  const locked = evaluateDailyAetherContract({
    today: '2026-12-31',
    completedHabitToday: true,
    focusedEffortDoneToday: false,
    progress: DEFAULT_AETHERIA_PROGRESS,
  });
  assert.equal(locked.ready, false);
  assert.equal(locked.claimed, false);

  const ready = evaluateDailyAetherContract({
    today: '2026-12-31',
    completedHabitToday: true,
    focusedEffortDoneToday: true,
    progress: DEFAULT_AETHERIA_PROGRESS,
  });
  assert.equal(ready.ready, true);

  const first = claimDailyAetherContract(DEFAULT_AETHERIA_PROGRESS, {
    today: '2026-12-31',
    completedHabitToday: true,
    focusedEffortDoneToday: true,
  });
  assert.equal(first.applied, true);
  assert.equal(first.rewardMarks, 30);
  assert.equal(first.standingDelta, 25);
  assert.equal(first.nextProgress.marks, 30);
  assert.equal(first.nextProgress.standing, 25);
  assert.deepEqual(first.nextProgress.claimedContracts, ['2026-12-31']);

  const duplicate = claimDailyAetherContract(first.nextProgress, {
    today: '2026-12-31',
    completedHabitToday: true,
    focusedEffortDoneToday: true,
  });
  assert.equal(duplicate.applied, false);
  assert.equal(duplicate.nextProgress.marks, 30);
});

test('Concord Market enforces balance, unlocks items once, and equips cosmetics cleanly', () => {
  const broke = purchaseMarketItem(DEFAULT_AETHERIA_PROGRESS, 'frame_gilded');
  assert.equal(broke.purchased, false);

  const funded = { ...DEFAULT_AETHERIA_PROGRESS, marks: 100 };
  const bought = purchaseMarketItem(funded, 'frame_gilded');
  assert.equal(bought.purchased, true);
  assert.equal(bought.nextProgress.marks, 60);
  assert.equal(bought.nextProgress.equippedFrameId, 'frame_gilded');

  const boughtTitle = purchaseMarketItem(bought.nextProgress, 'title_scout');
  assert.equal(boughtTitle.purchased, true);
  assert.equal(boughtTitle.nextProgress.marks, 35);
  assert.equal(boughtTitle.nextProgress.equippedTitleId, 'title_scout');

  const cosmetics = getEquippedCosmetics(boughtTitle.nextProgress);
  assert.equal(cosmetics.frame.id, 'frame_gilded');
  assert.equal(cosmetics.title?.titleLabel, 'Frontier Scout');

  const clearedTitle = equipMarketItem(boughtTitle.nextProgress, null, 'title');
  assert.equal(clearedTitle.equippedTitleId, null);
});

test('computeDailyTriadStatus and computeSkillMasteryTree derive accurately from real logs', () => {
  const snap = createEmptySnapshot();
  snap.habitLogs.push({
    id: 'hl1',
    habitId: 'h1',
    date: '2026-12-31',
    completed: true,
    completedAt: '2026-12-31T08:00:00.000Z',
  });
  snap.studySessions.push({
    id: 'st1',
    subject: 'TypeScript',
    topic: 'Types',
    durationMinutes: 30,
    date: '2026-12-31',
    notes: '',
    createdAt: '2026-12-31T08:30:00.000Z',
  });
  const partial = computeDailyTriadStatus(snap, '2026-12-31');
  assert.equal(partial.completedCount, 2);
  assert.equal(partial.ready, false);

  snap.journalEntries.push({
    id: 'j1',
    date: '2026-12-31',
    mood: 4,
    reflection: 'Focused day.',
    gratitude: '',
    communicationPractice: '',
    confidenceExercise: '',
    createdAt: '2026-12-31T09:00:00.000Z',
  });
  const full = computeDailyTriadStatus(snap, '2026-12-31');
  assert.equal(full.completedCount, 3);
  assert.equal(full.ready, true);

  const tree = computeSkillMasteryTree({
    practiceMinutes: 120,
    completedMilestones: 2,
    projectCount: 1,
  });
  // 120 + 60 + 45 = 225 -> Practitioner unlocked (180), Specialist (420) next
  assert.equal(tree.effectiveMinutes, 225);
  assert.equal(tree.currentRank, 'Practitioner');
  assert.equal(tree.nextNode?.label, 'Specialist');
});

test('computeDailyActionProgress matches Daily Triad across habits, skill practice, study, workouts, and reflections', () => {
  const snap = createEmptySnapshot();
  snap.habitLogs.push({
    id: 'hl1',
    habitId: 'h1',
    date: '2026-12-31',
    completed: true,
    completedAt: '2026-12-31T08:00:00.000Z',
  });
  snap.xpEvents.push({
    id: 'xp_skill_1',
    sourceId: 'skill_py',
    sourceType: 'skill',
    amount: 45,
    reason: '30m Python practice',
    localDate: '2026-12-31',
    timestamp: '2026-12-31T08:30:00.000Z',
  });
  snap.journalEntries.push({
    id: 'j1',
    date: '2026-12-31',
    mood: 5,
    reflection: 'Steady progress.',
    gratitude: '',
    communicationPractice: '',
    confidenceExercise: '',
    createdAt: '2026-12-31T09:00:00.000Z',
  });

  const progress = computeDailyActionProgress(snap, '2026-12-31');
  assert.equal(progress.habitsDone, 1);
  assert.equal(progress.focusSessionsDone, 1);
  assert.equal(progress.reflectionsDone, 1);
  assert.equal(progress.totalActionsDone, 3);
  assert.equal(progress.dailyBonusReady, true);

  // Study and workout logs add without double-counting their xpEvents
  snap.studySessions.push({
    id: 'st1',
    subject: 'Math',
    topic: 'Calculus',
    durationMinutes: 25,
    date: '2026-12-31',
    notes: '',
    createdAt: '2026-12-31T10:00:00.000Z',
  });
  snap.xpEvents.push({
    id: 'xp_study_1',
    sourceId: 'st1',
    sourceType: 'study',
    amount: 25,
    reason: 'Study Math',
    localDate: '2026-12-31',
    timestamp: '2026-12-31T10:00:00.000Z',
  });
  const afterStudy = computeDailyActionProgress(snap, '2026-12-31');
  assert.equal(afterStudy.totalActionsDone, 4);

  // Day-1 Codex pacing: 286 Resonance with Valewatch resolved unlocks only starter + Valewatch (2/6)
  const dispatched = applyDispatchChoice(DEFAULT_AETHERIA_PROGRESS, 'valewatch', 'repair_channels').nextProgress;
  const unlockedOnDay1 = AETHERIA_CODEX.filter((entry) =>
    isCodexUnlocked(entry, dispatched, { resonance: 286, totalSkillMinutes: 30, streak: 1 })
  );
  assert.equal(unlockedOnDay1.length, 2);
});
