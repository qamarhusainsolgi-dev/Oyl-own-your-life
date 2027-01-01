import type {
  AttributeDefinition,
  AttributeKey,
  MissionDifficulty,
  MissionType,
  StreakFreezeState,
} from '../types/evolve';

export const ATTRIBUTE_DEFINITIONS: AttributeDefinition[] = [
  {
    key: 'intelligence',
    name: 'Intelligence',
    shortName: 'INT',
    description: 'Analytical reasoning, problem solving, and cognitive sharpness.',
  },
  {
    key: 'knowledge',
    name: 'Knowledge',
    shortName: 'KNW',
    description: 'Breadth and depth of studied concepts, reading, and retained notes.',
  },
  {
    key: 'physical_fitness',
    name: 'Physical Fitness',
    shortName: 'PHY',
    description: 'Strength, endurance, mobility, daily movement, and recovery.',
  },
  {
    key: 'discipline',
    name: 'Discipline',
    shortName: 'DSC',
    description: 'Consistency in daily habits, commitments, and self-command.',
  },
  {
    key: 'skills',
    name: 'Skills',
    shortName: 'SKL',
    description: 'Practical mastery built through deliberate practice and projects.',
  },
  {
    key: 'financial_intelligence',
    name: 'Financial Intelligence',
    shortName: 'FIN',
    description: 'Cashflow awareness, saving discipline, and business literacy.',
  },
  {
    key: 'social_intelligence',
    name: 'Social Intelligence',
    shortName: 'SOC',
    description: 'Communication clarity, presence, empathy, and persuasion.',
  },
  {
    key: 'mental_strength',
    name: 'Mental Strength',
    shortName: 'MNT',
    description: 'Emotional regulation, resilience under pressure, and self-awareness.',
  },
  {
    key: 'creativity',
    name: 'Creativity',
    shortName: 'CRT',
    description: 'Original thinking, synthesis of ideas, and creative output.',
  },
  {
    key: 'productivity',
    name: 'Productivity',
    shortName: 'PRD',
    description: 'Focused execution, planning, and high-leverage output.',
  },
];

export const VALID_ATTRIBUTE_KEYS = new Set<string>(
  ATTRIBUTE_DEFINITIONS.map((d) => d.key)
);

export const DIFFICULTY_XP: Record<MissionDifficulty, number> = {
  easy: 25,
  medium: 50,
  hard: 100,
  elite: 200,
};

/**
 * Character Level progression (preserved from OYL repo):
 * Level 1 starts at 0 XP.
 * Each subsequent level N requires 100 * N XP.
 * Total XP to reach Level L = 50 * L * (L - 1).
 */
export function getLevelInfo(totalXp: number) {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  while (50 * (level + 1) * level <= safeXp) {
    level++;
  }
  const currentLevelFloor = 50 * level * (level - 1);
  const nextLevelCeiling = 50 * (level + 1) * level;
  const xpIntoLevel = safeXp - currentLevelFloor;
  const xpForNextLevel = nextLevelCeiling - currentLevelFloor;
  const progressPercent = Math.min(100, Math.round((xpIntoLevel / xpForNextLevel) * 100));
  return {
    level,
    totalXp: safeXp,
    xpIntoLevel,
    xpForNextLevel,
    progressPercent,
    rankTitle: getRankTitle(level),
  };
}

export function getRankTitle(level: number): string {
  if (level >= 50) return 'Sovereign';
  if (level >= 35) return 'Architect';
  if (level >= 25) return 'Vanguard';
  if (level >= 15) return 'Adept';
  if (level >= 10) return 'Practitioner';
  if (level >= 5) return 'Apprentice';
  return 'Initiate';
}

export function getAttributeLevelInfo(score: number) {
  const safeScore = Math.max(0, Math.floor(score));
  let level = 1;
  while (25 * (level + 1) * level <= safeScore) {
    level++;
  }
  const floor = 25 * level * (level - 1);
  const ceiling = 25 * (level + 1) * level;
  const intoLevel = safeScore - floor;
  const needed = ceiling - floor;
  const progressPercent = Math.min(100, Math.round((intoLevel / needed) * 100));
  return {
    level,
    score: safeScore,
    intoLevel,
    needed,
    progressPercent,
  };
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPastDateString(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const MAX_STREAK_FREEZES = 3;

export function getDefaultStreakFreezeState(): StreakFreezeState {
  return {
    available: 0,
    maxCapacity: MAX_STREAK_FREEZES,
    frozenDates: [],
    earnedMilestoneIds: [],
    armedForMissedDay: false,
  };
}

export function normalizeStreakFreezeState(
  state?: Partial<StreakFreezeState> | null
): StreakFreezeState {
  const maxCapacity =
    typeof state?.maxCapacity === 'number' &&
    Number.isInteger(state.maxCapacity) &&
    state.maxCapacity >= 1 &&
    state.maxCapacity <= 100
      ? state.maxCapacity
      : MAX_STREAK_FREEZES;
  const available =
    typeof state?.available === 'number' && Number.isFinite(state.available)
      ? Math.max(0, Math.min(maxCapacity, Math.floor(state.available)))
      : 0;
  const frozenDates = Array.isArray(state?.frozenDates)
    ? Array.from(new Set(state.frozenDates.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))))
    : [];
  const earnedMilestoneIds = Array.isArray(state?.earnedMilestoneIds)
    ? Array.from(new Set(state.earnedMilestoneIds.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)))
    : [];

  return {
    available,
    maxCapacity,
    frozenDates,
    earnedMilestoneIds,
    armedForMissedDay: Boolean(state?.armedForMissedDay),
    lastUpdatedAt: typeof state?.lastUpdatedAt === 'string' ? state.lastUpdatedAt : undefined,
  };
}

export function computeStreak(activeDates: string[], frozenDates: string[] = []): number {
  const activeSet = new Set(activeDates);
  const frozenSet = new Set(frozenDates);
  const today = getTodayDateString();
  const yesterday = getPastDateString(1);
  let startOffset = 0;
  if (activeSet.has(today) || frozenSet.has(today)) {
    startOffset = 0;
  } else if (activeSet.has(yesterday) || frozenSet.has(yesterday)) {
    startOffset = 1;
  } else {
    return 0;
  }
  let streak = 0;
  let offset = startOffset;
  let steps = 0;
  while (steps < 3650) {
    const dateStr = getPastDateString(offset);
    if (activeSet.has(dateStr)) {
      streak++;
    } else if (!frozenSet.has(dateStr)) {
      break;
    }
    offset++;
    steps++;
  }
  return streak;
}

export function computeHabitStreak(
  habitLogs: ReadonlyArray<{ habitId: string; date: string; completed: boolean }>,
  habitId: string,
  frozenDates: string[] = []
): number {
  const activeDates = habitLogs
    .filter((l) => l.habitId === habitId && l.completed)
    .map((l) => l.date);
  return computeStreak(activeDates, frozenDates);
}

export interface StreakFreezeMilestone {
  id: string;
  label: string;
  requirementLabel: string;
  check: (metrics: { totalXp: number; streak: number; habitLogsCount: number }) => boolean;
  progress?: (metrics: { totalXp: number; streak: number; habitLogsCount: number }) => {
    current: number;
    target: number;
    unit: string;
  };
}

export const STREAK_FREEZE_MILESTONES: StreakFreezeMilestone[] = [
  {
    id: 'first_activity',
    label: 'First Check-In Shield',
    requirementLabel: 'Complete 1 habit or earn XP',
    check: (m) => m.habitLogsCount >= 1 || m.totalXp > 0,
    progress: (m) => ({ current: Math.min(1, m.habitLogsCount + (m.totalXp > 0 ? 1 : 0)), target: 1, unit: 'check-in' }),
  },
  {
    id: 'streak_3',
    label: '3-Day Streak Shield',
    requirementLabel: 'Reach a 3-day streak',
    check: (m) => m.streak >= 3,
    progress: (m) => ({ current: Math.min(3, m.streak), target: 3, unit: 'days' }),
  },
  {
    id: 'habits_10',
    label: '10 Habits Shield',
    requirementLabel: 'Complete 10 habit check-ins',
    check: (m) => m.habitLogsCount >= 10,
    progress: (m) => ({ current: Math.min(10, m.habitLogsCount), target: 10, unit: 'habits' }),
  },
  {
    id: 'streak_7',
    label: '7-Day Streak Shield',
    requirementLabel: 'Reach a 7-day streak',
    check: (m) => m.streak >= 7,
    progress: (m) => ({ current: Math.min(7, m.streak), target: 7, unit: 'days' }),
  },
  {
    id: 'habits_25',
    label: '25 Habits Shield',
    requirementLabel: 'Complete 25 habit check-ins',
    check: (m) => m.habitLogsCount >= 25,
    progress: (m) => ({ current: Math.min(25, m.habitLogsCount), target: 25, unit: 'habits' }),
  },
  {
    id: 'streak_14',
    label: '14-Day Streak Shield',
    requirementLabel: 'Reach a 14-day streak',
    check: (m) => m.streak >= 14,
    progress: (m) => ({ current: Math.min(14, m.streak), target: 14, unit: 'days' }),
  },
  {
    id: 'xp_1500',
    label: '1,500 XP Shield',
    requirementLabel: 'Earn 1,500 total XP',
    check: (m) => m.totalXp >= 1500,
    progress: (m) => ({ current: Math.min(1500, m.totalXp), target: 1500, unit: 'XP' }),
  },
  {
    id: 'streak_30',
    label: '30-Day Streak Shield',
    requirementLabel: 'Reach a 30-day streak',
    check: (m) => m.streak >= 30,
    progress: (m) => ({ current: Math.min(30, m.streak), target: 30, unit: 'days' }),
  },
  {
    id: 'habits_50',
    label: '50 Habits Shield',
    requirementLabel: 'Complete 50 habit check-ins',
    check: (m) => m.habitLogsCount >= 50,
    progress: (m) => ({ current: Math.min(50, m.habitLogsCount), target: 50, unit: 'habits' }),
  },
  {
    id: 'xp_3500',
    label: '3,500 XP Shield',
    requirementLabel: 'Earn 3,500 total XP',
    check: (m) => m.totalXp >= 3500,
    progress: (m) => ({ current: Math.min(3500, m.totalXp), target: 3500, unit: 'XP' }),
  },
];

export function evaluateStreakFreezeRewards(
  state: StreakFreezeState | undefined,
  metrics: { totalXp: number; streak: number; habitLogsCount: number },
  nowIso = new Date().toISOString()
): {
  nextState: StreakFreezeState;
  earnedCount: number;
  newlyEarnedLabels: string[];
} {
  const current = normalizeStreakFreezeState(state);
  const earnedSet = new Set(current.earnedMilestoneIds);
  let nextAvailable = current.available;
  const newlyEarnedLabels: string[] = [];

  for (const milestone of STREAK_FREEZE_MILESTONES) {
    if (nextAvailable >= current.maxCapacity) break;
    if (earnedSet.has(milestone.id)) continue;
    if (milestone.check(metrics)) {
      nextAvailable += 1;
      earnedSet.add(milestone.id);
      newlyEarnedLabels.push(milestone.label);
    }
  }

  if (newlyEarnedLabels.length === 0) {
    return { nextState: current, earnedCount: 0, newlyEarnedLabels: [] };
  }

  return {
    nextState: {
      ...current,
      available: nextAvailable,
      earnedMilestoneIds: Array.from(earnedSet),
      lastUpdatedAt: nowIso,
    },
    earnedCount: newlyEarnedLabels.length,
    newlyEarnedLabels,
  };
}

function isValidIsoCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function activateStreakFreeze(
  state: StreakFreezeState | undefined,
  targetDate = getTodayDateString(),
  nowIso = new Date().toISOString()
): {
  nextState: StreakFreezeState;
  activated: boolean;
  reason?: string;
} {
  const current = normalizeStreakFreezeState(state);
  if (!isValidIsoCalendarDate(targetDate)) {
    return { nextState: current, activated: false, reason: 'Invalid target date.' };
  }
  if (current.available <= 0) {
    return { nextState: current, activated: false, reason: 'No Streak Freezes available yet.' };
  }
  if (current.frozenDates.includes(targetDate)) {
    return { nextState: current, activated: false, reason: 'This day is already protected.' };
  }

  return {
    nextState: {
      ...current,
      available: current.available - 1,
      frozenDates: [targetDate, ...current.frozenDates],
      lastUpdatedAt: nowIso,
    },
    activated: true,
  };
}

export function toggleStreakFreezeAutoArm(
  state: StreakFreezeState | undefined,
  nowIso = new Date().toISOString()
): StreakFreezeState {
  const current = normalizeStreakFreezeState(state);
  return {
    ...current,
    armedForMissedDay: !current.armedForMissedDay,
    lastUpdatedAt: nowIso,
  };
}

export interface StreakProtectionStatus {
  available: number;
  maxCapacity: number;
  armedForMissedDay: boolean;
  frozenDates: string[];
  currentStreak: number;
  isTodayActive: boolean;
  isTodayFrozen: boolean;
  isYesterdayActive: boolean;
  isYesterdayFrozen: boolean;
  canRescueYesterday: boolean;
  rescuableStreak: number;
  canProtectToday: boolean;
  nextMilestoneHint: string;
  nextMilestoneProgressLabel: string | null;
  nextMilestonePercent: number;
  todayDate: string;
  yesterdayDate: string;
}

export function getStreakProtectionStatus(
  activeDates: string[],
  streakFreeze?: StreakFreezeState,
  metrics?: { totalXp: number; habitLogsCount: number }
): StreakProtectionStatus {
  const normalized = normalizeStreakFreezeState(streakFreeze);
  const activeSet = new Set(activeDates);
  const frozenSet = new Set(normalized.frozenDates);
  const todayDate = getTodayDateString();
  const yesterdayDate = getPastDateString(1);

  const isTodayActive = activeSet.has(todayDate);
  const isTodayFrozen = frozenSet.has(todayDate);
  const isYesterdayActive = activeSet.has(yesterdayDate);
  const isYesterdayFrozen = frozenSet.has(yesterdayDate);

  const currentStreak = computeStreak(activeDates, normalized.frozenDates);
  const rescuableStreak =
    !isYesterdayActive && !isYesterdayFrozen
      ? computeStreak(activeDates, [...normalized.frozenDates, yesterdayDate])
      : currentStreak;

  const canRescueYesterday =
    normalized.available > 0 &&
    !isYesterdayActive &&
    !isYesterdayFrozen &&
    rescuableStreak > currentStreak;

  const canProtectToday =
    normalized.available > 0 &&
    !isTodayActive &&
    !isTodayFrozen &&
    currentStreak > 0;

  const earnedSet = new Set(normalized.earnedMilestoneIds);
  const nextMilestone = STREAK_FREEZE_MILESTONES.find((m) => !earnedSet.has(m.id));
  const nextMilestoneHint =
    normalized.available >= normalized.maxCapacity
      ? `Capacity full (${normalized.available}/${normalized.maxCapacity})`
      : nextMilestone
        ? `Next freeze: ${nextMilestone.requirementLabel}`
        : `All milestone freezes collected`;

  let nextMilestoneProgressLabel: string | null = null;
  let nextMilestonePercent = normalized.available >= normalized.maxCapacity ? 100 : 0;
  if (normalized.available < normalized.maxCapacity && nextMilestone?.progress && metrics) {
    const p = nextMilestone.progress({
      totalXp: metrics.totalXp,
      habitLogsCount: metrics.habitLogsCount,
      streak: currentStreak,
    });
    nextMilestoneProgressLabel = `${p.current.toLocaleString()} / ${p.target.toLocaleString()} ${p.unit} to next freeze`;
    nextMilestonePercent = Math.min(100, Math.round((p.current / Math.max(1, p.target)) * 100));
  }

  return {
    available: normalized.available,
    maxCapacity: normalized.maxCapacity,
    armedForMissedDay: Boolean(normalized.armedForMissedDay),
    frozenDates: normalized.frozenDates,
    currentStreak,
    isTodayActive,
    isTodayFrozen,
    isYesterdayActive,
    isYesterdayFrozen,
    canRescueYesterday,
    rescuableStreak,
    canProtectToday,
    nextMilestoneHint,
    nextMilestoneProgressLabel,
    nextMilestonePercent,
    todayDate,
    yesterdayDate,
  };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function evaluateAchievements(params: {
  totalXp: number;
  level: number;
  streak: number;
  completedMissions: number;
  completedGoals: number;
  habitLogsCount: number;
  journalCount: number;
}): Achievement[] {
  return [
    {
      id: 'first_xp',
      title: 'First Step',
      description: 'Earn your first XP through a completed activity.',
      unlocked: params.totalXp > 0,
    },
    {
      id: 'streak_3',
      title: 'Momentum',
      description: 'Maintain a 3-day active streak.',
      unlocked: params.streak >= 3,
    },
    {
      id: 'streak_7',
      title: 'Iron Week',
      description: 'Maintain a 7-day active streak.',
      unlocked: params.streak >= 7,
    },
    {
      id: 'level_5',
      title: 'Apprentice Rank',
      description: 'Reach Character Level 5.',
      unlocked: params.level >= 5,
    },
    {
      id: 'level_10',
      title: 'Practitioner Rank',
      description: 'Reach Character Level 10.',
      unlocked: params.level >= 10,
    },
    {
      id: 'missions_10',
      title: 'Executor',
      description: 'Complete 10 quests.',
      unlocked: params.completedMissions >= 10,
    },
    {
      id: 'goals_3',
      title: 'Target Locked',
      description: 'Complete 3 personal goals.',
      unlocked: params.completedGoals >= 3,
    },
    {
      id: 'habits_25',
      title: 'Disciplined',
      description: 'Log 25 habit completions.',
      unlocked: params.habitLogsCount >= 25,
    },
    {
      id: 'journal_7',
      title: 'Self-Aware',
      description: 'Write 7 reflection journal entries.',
      unlocked: params.journalCount >= 7,
    },
  ];
}

export function getAttributeName(key: AttributeKey): string {
  return ATTRIBUTE_DEFINITIONS.find((a) => a.key === key)?.name ?? key;
}

export interface SuggestedQuestTemplate {
  key: string;
  title: string;
  description: string;
  type: MissionType;
  category: string;
  difficulty: MissionDifficulty;
  attributeKey: AttributeKey;
}

const QUEST_LIBRARY: SuggestedQuestTemplate[] = [
  {
    key: 'q_morning_anchor',
    title: 'Complete one morning habit before checking messages',
    description: 'Protect the first 20 minutes of your day for an intentional action.',
    type: 'daily',
    category: 'Discipline',
    difficulty: 'easy',
    attributeKey: 'discipline',
  },
  {
    key: 'q_deep_study',
    title: '25-minute focused study with written recall notes',
    description: 'Pick one concept, put distractions away, and write three key takeaways in your own words.',
    type: 'learning',
    category: 'Learning',
    difficulty: 'medium',
    attributeKey: 'knowledge',
  },
  {
    key: 'q_brisk_walk',
    title: 'Walk outdoors for 30 minutes without skipping recovery',
    description: 'Steady low-impact movement improves clarity, mood, and daily energy.',
    type: 'fitness',
    category: 'Physical Fitness',
    difficulty: 'easy',
    attributeKey: 'physical_fitness',
  },
  {
    key: 'q_expense_audit',
    title: 'Log every income and expense entry from this week',
    description: 'Build clear cashflow awareness with zero judgment—only accurate numbers.',
    type: 'weekly',
    category: 'Finance',
    difficulty: 'medium',
    attributeKey: 'financial_intelligence',
  },
  {
    key: 'q_skill_sprint',
    title: 'Run a 45-minute deliberate skill practice block',
    description: 'Focus on the hardest sub-skill inside your active roadmap.',
    type: 'personal',
    category: 'Skills',
    difficulty: 'medium',
    attributeKey: 'skills',
  },
  {
    key: 'q_evening_reflection',
    title: 'Write a 3-sentence honest reflection before sleep',
    description: 'Capture one win, one friction point, and one realistic adjustment for tomorrow.',
    type: 'daily',
    category: 'Mental Strength',
    difficulty: 'easy',
    attributeKey: 'mental_strength',
  },
  {
    key: 'q_clear_talk',
    title: 'Have one thoughtful, distraction-free conversation',
    description: 'Listen fully without preparing your reply early and ask one follow-up question.',
    type: 'personal',
    category: 'Social',
    difficulty: 'easy',
    attributeKey: 'social_intelligence',
  },
  {
    key: 'q_idea_sketch',
    title: 'Draft one rough creative outline or prototype',
    description: 'Move an idea out of your head and into concrete form without aiming for perfection.',
    type: 'personal',
    category: 'Creativity',
    difficulty: 'medium',
    attributeKey: 'creativity',
  },
  {
    key: 'q_priority_block',
    title: 'Finish your single highest-leverage task before noon',
    description: 'Choose the outcome that makes the rest of today calmer and easier.',
    type: 'daily',
    category: 'Productivity',
    difficulty: 'hard',
    attributeKey: 'productivity',
  },
  {
    key: 'q_problem_breakdown',
    title: 'Break a complex problem into three smaller steps',
    description: 'Write the bottleneck clearly, test one assumption, and decide the next concrete action.',
    type: 'learning',
    category: 'Intelligence',
    difficulty: 'medium',
    attributeKey: 'intelligence',
  },
];

export function getSuggestedQuests(selectedAreas?: AttributeKey[]): SuggestedQuestTemplate[] {
  if (!selectedAreas || selectedAreas.length === 0) {
    return QUEST_LIBRARY.slice(0, 4);
  }
  const preferred = QUEST_LIBRARY.filter((q) => selectedAreas.includes(q.attributeKey));
  const fallback = QUEST_LIBRARY.filter((q) => !selectedAreas.includes(q.attributeKey));
  return [...preferred, ...fallback].slice(0, 4);
}
