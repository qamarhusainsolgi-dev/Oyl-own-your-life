import { ATTRIBUTE_DEFINITIONS, getPastDateString, getTodayDateString } from './progression';
import { getXpEventLocalDate } from './xpEngine';
import type { AttributeKey, EvolveDatabaseSnapshot } from '../types/evolve';

export interface HeatmapDay {
  date: string;
  count: number;
  xpEarned: number;
  level: 0 | 1 | 2 | 3 | 4;
  isFrozen: boolean;
  isToday: boolean;
}

export interface ConsistencyInsights {
  heatmap: HeatmapDay[];
  bestStreakEver: number;
  activeDaysLast30: number;
  activeDaysLast84: number;
  totalSkillMinutes: number;
  topAttribute: { key: AttributeKey; name: string; score: number } | null;
  focusOpportunity: { key: AttributeKey; name: string; score: number };
  nextBestMove: {
    title: string;
    detail: string;
    actionLabel: string;
    target: 'habits' | 'skills' | 'planner' | 'goals' | 'aetheria';
  };
  skillConsistencyDays: number;
}

function addDaysIso(isoDate: string, delta: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(
    dt.getUTCDate()
  ).padStart(2, '0')}`;
}

export function computeBestStreakEver(activeDates: string[], frozenDates: string[] = []): number {
  const activeSet = new Set(activeDates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
  const frozenSet = new Set(frozenDates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
  if (activeSet.size === 0) return 0;

  const sortedActive = Array.from(activeSet).sort();
  let best = 0;
  let current = 0;
  let cursor = sortedActive[0];
  const end = sortedActive[sortedActive.length - 1];

  let safety = 0;
  while (cursor <= end && safety < 4000) {
    if (activeSet.has(cursor)) {
      current += 1;
      if (current > best) best = current;
    } else if (frozenSet.has(cursor)) {
      // Frozen day bridges streak without incrementing active count
    } else {
      current = 0;
    }
    cursor = addDaysIso(cursor, 1);
    safety += 1;
  }

  return best;
}

export function computeConsistencyInsights(
  snapshot: EvolveDatabaseSnapshot,
  options?: { today?: string; days?: number }
): ConsistencyInsights {
  const today = options?.today ?? getTodayDateString();
  const totalDays = options?.days ?? 84;
  const frozenSet = new Set(snapshot.streakFreeze?.frozenDates ?? []);

  const countByDate = new Map<string, number>();
  const xpByDate = new Map<string, number>();
  const activeDatesSet = new Set<string>();
  const skillActiveDates = new Set<string>();

  for (const log of snapshot.habitLogs) {
    if (!log.completed) continue;
    countByDate.set(log.date, (countByDate.get(log.date) ?? 0) + 1);
    activeDatesSet.add(log.date);
  }

  for (const ev of snapshot.xpEvents) {
    const dt = getXpEventLocalDate(ev);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dt)) continue;
    if (ev.amount > 0) {
      xpByDate.set(dt, (xpByDate.get(dt) ?? 0) + ev.amount);
      countByDate.set(dt, (countByDate.get(dt) ?? 0) + 1);
      activeDatesSet.add(dt);
      if (ev.sourceType === 'skill') {
        skillActiveDates.add(dt);
      }
    }
  }

  const heatmap: HeatmapDay[] = [];
  let activeDaysLast30 = 0;
  let activeDaysLast84 = 0;

  for (let offset = totalDays - 1; offset >= 0; offset--) {
    const date = options?.today ? addDaysIso(today, -offset) : getPastDateString(offset);
    const count = countByDate.get(date) ?? 0;
    const xpEarned = xpByDate.get(date) ?? 0;
    const isFrozen = count === 0 && frozenSet.has(date);
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : xpEarned >= 120 || count >= 5 ? 4 : xpEarned >= 70 || count >= 3 ? 3 : xpEarned >= 30 || count >= 2 ? 2 : 1;

    if (count > 0) {
      activeDaysLast84 += 1;
      if (offset < 30) activeDaysLast30 += 1;
    }

    heatmap.push({
      date,
      count,
      xpEarned,
      level,
      isFrozen,
      isToday: date === today,
    });
  }

  const bestStreakEver = computeBestStreakEver(
    Array.from(activeDatesSet),
    Array.from(frozenSet)
  );

  const totalSkillMinutes = snapshot.skills.reduce((sum, s) => sum + s.practiceMinutes, 0);

  const scoredAttrs = ATTRIBUTE_DEFINITIONS.map((def) => {
    const found = snapshot.attributes.find((a) => a.key === def.key);
    return { key: def.key, name: def.name, score: found?.score ?? 0 };
  });

  const sortedDesc = [...scoredAttrs].sort((a, b) => b.score - a.score);
  const topAttribute = sortedDesc[0] && sortedDesc[0].score > 0 ? sortedDesc[0] : null;

  const selectedAreas = snapshot.preferences.selectedLifeAreas ?? [];
  const preferredPool =
    selectedAreas.length > 0
      ? scoredAttrs.filter((a) => selectedAreas.includes(a.key))
      : scoredAttrs;
  const focusOpportunity =
    [...preferredPool].sort((a, b) => a.score - b.score)[0] ?? scoredAttrs[0];

  const activeHabits = snapshot.habits.filter((h) => !h.archived);
  const completedHabitToday = activeHabits.some((h) =>
    snapshot.habitLogs.some((l) => l.habitId === h.id && l.date === today && l.completed)
  );
  const openTasksToday = snapshot.dailyPlanTasks.filter((t) => t.date === today && !t.completed);
  const trainedSkillToday = skillActiveDates.has(today);

  let nextBestMove: ConsistencyInsights['nextBestMove'];
  if (activeHabits.length === 0) {
    nextBestMove = {
      title: 'Create one small daily habit',
      detail: 'Start with a 5-minute anchor routine you can repeat effortlessly.',
      actionLabel: 'Add Habit',
      target: 'habits',
    };
  } else if (!completedHabitToday) {
    nextBestMove = {
      title: 'Keep today’s streak alive',
      detail: 'Complete just one active habit to record momentum and charge Aether Resonance.',
      actionLabel: 'Open Habits',
      target: 'habits',
    };
  } else if (snapshot.skills.length === 0) {
    nextBestMove = {
      title: 'Track a craft you want to master',
      detail: 'Add one real skill and run a focused 25-minute practice block.',
      actionLabel: 'Add Skill',
      target: 'skills',
    };
  } else if (!trainedSkillToday) {
    nextBestMove = {
      title: `Practice ${snapshot.skills[0].name}`,
      detail: 'Run a 15- or 25-minute focused timer session to level up your skill stat.',
      actionLabel: 'Start Timer',
      target: 'skills',
    };
  } else if (openTasksToday.length > 0) {
    nextBestMove = {
      title: `Finish “${openTasksToday[0].title}”`,
      detail: `${openTasksToday.length} scheduled task${openTasksToday.length === 1 ? '' : 's'} remaining for today.`,
      actionLabel: 'Open Planner',
      target: 'planner',
    };
  } else {
    nextBestMove = {
      title: 'Explore Greywatch March',
      detail: 'Your real-world consistency today earned Aether Resonance — check unlocked lore and trials.',
      actionLabel: 'Enter Aetheria',
      target: 'aetheria',
    };
  }

  return {
    heatmap,
    bestStreakEver,
    activeDaysLast30,
    activeDaysLast84,
    totalSkillMinutes,
    topAttribute,
    focusOpportunity,
    nextBestMove,
    skillConsistencyDays: skillActiveDates.size,
  };
}

export interface DailyTriadStatus {
  date: string;
  habitDone: boolean;
  focusDone: boolean;
  reflectionDone: boolean;
  completedCount: number;
  triadKey: string;
  claimed: boolean;
  ready: boolean;
  rewardXp: number;
}

export function computeDailyTriadStatus(
  snapshot: EvolveDatabaseSnapshot,
  today: string = getTodayDateString()
): DailyTriadStatus {
  const triadKey = `daily_triad_${today}`;
  const habitDone = snapshot.habitLogs.some((l) => l.date === today && l.completed);
  const focusDone =
    snapshot.xpEvents.some(
      (e) =>
        getXpEventLocalDate(e) === today &&
        (e.sourceType === 'skill' || e.sourceType === 'study' || e.sourceType === 'workout')
    ) ||
    snapshot.studySessions.some((s) => s.date === today) ||
    snapshot.workouts.some((w) => w.date === today);
  const reflectionDone = snapshot.journalEntries.some((j) => j.date === today);
  const completedCount = Number(habitDone) + Number(focusDone) + Number(reflectionDone);
  const claimed = snapshot.xpEvents.some((e) => e.idempotencyKey === triadKey);
  return {
    date: today,
    habitDone,
    focusDone,
    reflectionDone,
    completedCount,
    triadKey,
    claimed,
    ready: completedCount === 3 && !claimed,
    rewardXp: 150,
  };
}

export interface DailyActionProgress {
  date: string;
  habitsDone: number;
  tasksDone: number;
  missionsDone: number;
  focusSessionsDone: number;
  reflectionsDone: number;
  totalActionsDone: number;
  dailyBonusKey: string;
  dailyBonusClaimed: boolean;
  dailyBonusReady: boolean;
  rewardXp: number;
}

/**
 * Counts real daily actions across habits, planner tasks, quests, skill/study/workout logs,
 * and journal reflections so the Daily Mission Bonus stays consistent with the Daily Triad.
 */
export function computeDailyActionProgress(
  snapshot: EvolveDatabaseSnapshot,
  today: string = getTodayDateString()
): DailyActionProgress {
  const habitsDone = snapshot.habitLogs.filter((l) => l.date === today && l.completed).length;
  const tasksDone = snapshot.dailyPlanTasks.filter((t) => t.date === today && t.completed).length;
  const missionsDone = snapshot.missions.filter(
    (m) => m.completed && m.completedAt?.slice(0, 10) === today
  ).length;
  const skillLogsDone = snapshot.xpEvents.filter(
    (e) => getXpEventLocalDate(e) === today && e.sourceType === 'skill' && e.amount > 0
  ).length;
  const studyDone = snapshot.studySessions.filter((s) => s.date === today).length;
  const workoutsDone = snapshot.workouts.filter((w) => w.date === today).length;
  const focusSessionsDone = skillLogsDone + studyDone + workoutsDone;
  const reflectionsDone = snapshot.journalEntries.filter((j) => j.date === today).length;

  const totalActionsDone =
    habitsDone + tasksDone + missionsDone + focusSessionsDone + reflectionsDone;
  const dailyBonusKey = `daily_3_actions_${today}`;
  const dailyBonusClaimed = snapshot.xpEvents.some((ev) => ev.idempotencyKey === dailyBonusKey);
  return {
    date: today,
    habitsDone,
    tasksDone,
    missionsDone,
    focusSessionsDone,
    reflectionsDone,
    totalActionsDone,
    dailyBonusKey,
    dailyBonusClaimed,
    dailyBonusReady: totalActionsDone >= 3 && !dailyBonusClaimed,
    rewardXp: 100,
  };
}

export interface SkillMasteryNode {
  id: string;
  label: string;
  minMinutes: number;
  unlocked: boolean;
}

export const SKILL_MASTERY_TIERS: Array<{ id: string; label: string; minMinutes: number }> = [
  { id: 'spark', label: 'Spark', minMinutes: 15 },
  { id: 'apprentice', label: 'Apprentice', minMinutes: 60 },
  { id: 'practitioner', label: 'Practitioner', minMinutes: 180 },
  { id: 'specialist', label: 'Specialist', minMinutes: 420 },
  { id: 'master', label: 'Master', minMinutes: 900 },
];

export function computeSkillMasteryTree(input: {
  practiceMinutes: number;
  completedMilestones: number;
  projectCount: number;
}): {
  effectiveMinutes: number;
  nodes: SkillMasteryNode[];
  unlockedCount: number;
  currentRank: string;
  nextNode: SkillMasteryNode | null;
  progressToNext: number;
} {
  // Completed milestones & real projects accelerate mastery truthfully
  const effectiveMinutes =
    Math.max(0, Math.floor(input.practiceMinutes)) +
    Math.max(0, input.completedMilestones) * 30 +
    Math.max(0, input.projectCount) * 45;

  const nodes: SkillMasteryNode[] = SKILL_MASTERY_TIERS.map((tier) => ({
    ...tier,
    unlocked: effectiveMinutes >= tier.minMinutes,
  }));

  const unlockedCount = nodes.filter((n) => n.unlocked).length;
  const currentRank = unlockedCount > 0 ? nodes[unlockedCount - 1].label : 'Novice';
  const nextNode = nodes.find((n) => !n.unlocked) ?? null;

  let progressToNext = 100;
  if (nextNode) {
    const prevMin = unlockedCount > 0 ? nodes[unlockedCount - 1].minMinutes : 0;
    const span = Math.max(1, nextNode.minMinutes - prevMin);
    progressToNext = Math.min(100, Math.round(((effectiveMinutes - prevMin) / span) * 100));
  }

  return {
    effectiveMinutes,
    nodes,
    unlockedCount,
    currentRank,
    nextNode,
    progressToNext,
  };
}
