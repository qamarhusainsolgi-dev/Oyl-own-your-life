import type {
  AchievementCategory,
  AttributeKey,
  EvolveDatabaseSnapshot,
  GoalTimeframe,
  LevelUpEvent,
  MissionDifficulty,
  UnlockedAchievementRecord,
  WorkoutLog,
  XpEvent,
  XpSourceType,
} from '../types/evolve';
import {
  DIFFICULTY_XP,
  computeStreak,
  getLevelInfo,
  getRankTitle,
  getTodayDateString,
} from './progression';

function createEventId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Formats any Date instance into the user's local YYYY-MM-DD calendar date.
 */
export function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Resolves the local YYYY-MM-DD calendar date for an XP event.
 * Prefers the persisted localDate; falls back to converting legacy ISO timestamps to local time.
 */
export function getXpEventLocalDate(
  ev: Pick<XpEvent, 'localDate' | 'timestamp'>
): string {
  if (ev.localDate && /^\d{4}-\d{2}-\d{2}$/.test(ev.localDate)) {
    return ev.localDate;
  }
  const parsed = new Date(ev.timestamp);
  if (!Number.isNaN(parsed.getTime())) {
    return toLocalDateString(parsed);
  }
  return ev.timestamp.slice(0, 10);
}

/**
 * Centralized source module labels for transparent UI & audit logs.
 */
export const SOURCE_MODULE_LABELS: Record<XpSourceType, string> = {
  habit: 'Habits',
  mission: 'Quests & Missions',
  goal: 'Goals',
  milestone: 'Goal Milestones',
  planner: 'Daily Planner',
  study: 'Intelligence & Learning',
  reading: 'Reading List',
  workout: 'Physical Development',
  skill: 'Skills Development',
  journal: 'Reflection & Reviews',
  challenge: 'Personal Challenges',
  streak: 'Consistency',
  correction: 'Audit Correction',
  manual: 'Manual Entry',
};

/**
 * Centralized default activity-to-attribute mapping.
 * Uses only the 10 approved OYL AttributeKey identifiers.
 */
export const DEFAULT_ACTIVITY_ATTRIBUTE_MAP: Record<XpSourceType, AttributeKey> = {
  habit: 'discipline',
  mission: 'productivity',
  goal: 'productivity',
  milestone: 'productivity',
  planner: 'productivity',
  study: 'intelligence',
  reading: 'knowledge',
  workout: 'physical_fitness',
  skill: 'skills',
  journal: 'mental_strength',
  challenge: 'mental_strength',
  streak: 'discipline',
  correction: 'productivity',
  manual: 'productivity',
};

export function resolveActivityAttribute(
  sourceType: XpSourceType,
  hint?: { explicit?: AttributeKey; challengeArea?: 'confidence' | 'communication' | 'emotional' | 'mindset' }
): AttributeKey {
  if (hint?.explicit) return hint.explicit;
  if (sourceType === 'challenge' && hint?.challengeArea === 'communication') {
    return 'social_intelligence';
  }
  return DEFAULT_ACTIVITY_ATTRIBUTE_MAP[sourceType];
}

/**
 * Centralized XP reward formulas (preserved from existing OYL economics).
 */
export function calculateStudySessionXp(durationMinutes: number): { xp: number; attributeDelta: number } {
  const safeMins = Math.max(5, Number(durationMinutes) || 5);
  const xp = Math.max(15, Math.min(120, Math.round(safeMins * 0.8)));
  return { xp, attributeDelta: Math.max(6, Math.round(xp * 0.35)) };
}

export function calculateSkillPracticeXp(durationMinutes: number): { xp: number; attributeDelta: number } {
  const safeMins = Math.max(5, Number(durationMinutes) || 5);
  const xp = Math.max(15, Math.min(100, Math.round(safeMins * 0.7)));
  return { xp, attributeDelta: Math.max(6, Math.round(xp * 0.4)) };
}

export function calculateWorkoutXp(intensity: WorkoutLog['intensity']): { xp: number; attributeDelta: number } {
  const xp = intensity === 'high' ? 60 : intensity === 'moderate' ? 40 : 25;
  return { xp, attributeDelta: Math.max(10, Math.round(xp * 0.4)) };
}

export function calculateGoalCompletionXp(timeframe: GoalTimeframe): { xp: number; attributeDelta: number } {
  const xp = timeframe === 'long_term' ? 200 : timeframe === 'monthly' ? 120 : 60;
  return { xp, attributeDelta: 25 };
}

export function calculateHabitAttributeDelta(xpReward: number): number {
  return Math.max(4, Math.round(xpReward * 0.4));
}

export function calculateMissionXp(difficulty: MissionDifficulty, overrideXp?: number): number {
  return overrideXp !== undefined && Number.isFinite(overrideXp) && overrideXp > 0
    ? Math.round(overrideXp)
    : DIFFICULTY_XP[difficulty];
}

export function calculateMissionAttributeDelta(xpReward: number): number {
  return Math.max(8, Math.round(xpReward * 0.35));
}

export const FIXED_REWARD_XP = {
  dailyTask: { xp: 15, attributeDelta: 5 },
  goalMilestone: { xp: 30, attributeDelta: 10 },
  learningMilestone: { xp: 25, attributeDelta: 8 },
  skillMilestone: { xp: 20, attributeDelta: 8 },
  readingCompleted: { xp: 80, attributeDelta: 25 },
  journalEntry: { xp: 25, attributeDelta: 8 },
  weeklyReview: { xp: 45, attributeDelta: 12 },
  challengeCompleted: { xp: 100, attributeDelta: 25 },
} as const;

export interface AwardXpInput {
  sourceId: string;
  sourceType: XpSourceType;
  sourceModule?: string;
  idempotencyKey?: string;
  amount: number;
  reason: string;
  attributeKey?: AttributeKey;
  attributeDelta?: number;
  correctionOfEventId?: string;
  allowZeroOrNegativeCorrection?: boolean;
  timestamp?: string;
  localDate?: string;
}

export interface AwardXpResult {
  next: EvolveDatabaseSnapshot;
  awarded: boolean;
  event?: XpEvent;
  leveledUp: boolean;
  levelUpEvent?: LevelUpEvent;
  newlyUnlockedAchievements: UnlockedAchievementRecord[];
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  conditionLabel: string;
  iconKey:
    | 'sparkles'
    | 'flame'
    | 'shield'
    | 'award'
    | 'book'
    | 'dumbbell'
    | 'wrench'
    | 'scroll'
    | 'target'
    | 'compass';
  check: (metrics: AchievementMetrics) => boolean;
}

export interface AchievementMetrics {
  totalXp: number;
  level: number;
  streak: number;
  completedMissions: number;
  completedGoals: number;
  habitLogsCount: number;
  journalCount: number;
  studySessionsCount: number;
  totalStudyMinutes: number;
  readingCompletedCount: number;
  workoutsCount: number;
  skillsCount: number;
  totalSkillMinutes: number;
  completedChallengesCount: number;
  weeklyReviewsCount: number;
}

export const ACHIEVEMENT_CATEGORY_LABELS: Record<AchievementCategory, string> = {
  consistency: 'Consistency',
  learning: 'Learning',
  fitness: 'Fitness',
  skills: 'Skills',
  missions: 'Missions',
  goals: 'Goal Completion',
  personal_development: 'Personal Development',
};

/**
 * Canonical Achievement Catalog.
 * Preserves all 9 original achievement IDs while adding category metadata and real-module milestones.
 */
export const ACHIEVEMENT_CATALOG: AchievementDefinition[] = [
  {
    id: 'first_xp',
    title: 'First Step',
    description: 'Earn your first XP through a real completed activity.',
    category: 'personal_development',
    conditionLabel: 'Total XP > 0',
    iconKey: 'sparkles',
    check: (m) => m.totalXp > 0,
  },
  {
    id: 'streak_3',
    title: 'Momentum',
    description: 'Stay active on 3 consecutive local calendar days.',
    category: 'consistency',
    conditionLabel: '3-day streak',
    iconKey: 'flame',
    check: (m) => m.streak >= 3,
  },
  {
    id: 'streak_7',
    title: 'Iron Week',
    description: 'Stay active on 7 consecutive local calendar days.',
    category: 'consistency',
    conditionLabel: '7-day streak',
    iconKey: 'shield',
    check: (m) => m.streak >= 7,
  },
  {
    id: 'habits_25',
    title: 'Disciplined',
    description: 'Log 25 completed habit check-ins without punishment on missed days.',
    category: 'consistency',
    conditionLabel: '25 habit completions',
    iconKey: 'shield',
    check: (m) => m.habitLogsCount >= 25,
  },
  {
    id: 'level_5',
    title: 'Apprentice Rank',
    description: 'Reach Character Level 5 through steady effort.',
    category: 'personal_development',
    conditionLabel: 'Reach Level 5',
    iconKey: 'award',
    check: (m) => m.level >= 5,
  },
  {
    id: 'level_10',
    title: 'Practitioner Rank',
    description: 'Reach Character Level 10 through sustained progression.',
    category: 'personal_development',
    conditionLabel: 'Reach Level 10',
    iconKey: 'award',
    check: (m) => m.level >= 10,
  },
  {
    id: 'missions_10',
    title: 'Executor',
    description: 'Complete 10 quests or missions.',
    category: 'missions',
    conditionLabel: '10 completed quests',
    iconKey: 'scroll',
    check: (m) => m.completedMissions >= 10,
  },
  {
    id: 'goals_3',
    title: 'Target Locked',
    description: 'Complete 3 personal goals.',
    category: 'goals',
    conditionLabel: '3 completed goals',
    iconKey: 'target',
    check: (m) => m.completedGoals >= 3,
  },
  {
    id: 'journal_7',
    title: 'Self-Aware',
    description: 'Write 7 honest reflection journal entries.',
    category: 'personal_development',
    conditionLabel: '7 journal entries',
    iconKey: 'compass',
    check: (m) => m.journalCount >= 7,
  },
  {
    id: 'study_first',
    title: 'Focused Mind',
    description: 'Complete your first logged study session.',
    category: 'learning',
    conditionLabel: '1 study session',
    iconKey: 'book',
    check: (m) => m.studySessionsCount >= 1,
  },
  {
    id: 'study_300m',
    title: 'Deep Learner',
    description: 'Accumulate 300 minutes (5 hours) of focused study.',
    category: 'learning',
    conditionLabel: '300 study minutes',
    iconKey: 'book',
    check: (m) => m.totalStudyMinutes >= 300,
  },
  {
    id: 'reading_1',
    title: 'Cover to Cover',
    description: 'Finish your first book, paper, or manual from your reading list.',
    category: 'learning',
    conditionLabel: '1 finished reading item',
    iconKey: 'book',
    check: (m) => m.readingCompletedCount >= 1,
  },
  {
    id: 'workout_1',
    title: 'In Motion',
    description: 'Log your first physical training or movement session.',
    category: 'fitness',
    conditionLabel: '1 workout logged',
    iconKey: 'dumbbell',
    check: (m) => m.workoutsCount >= 1,
  },
  {
    id: 'workout_10',
    title: 'Built Resilience',
    description: 'Complete 10 logged workouts or movement sessions.',
    category: 'fitness',
    conditionLabel: '10 workouts logged',
    iconKey: 'dumbbell',
    check: (m) => m.workoutsCount >= 10,
  },
  {
    id: 'skill_180m',
    title: 'Craft in Progress',
    description: 'Log 180 minutes (3 hours) of deliberate skill practice.',
    category: 'skills',
    conditionLabel: '180 skill practice min',
    iconKey: 'wrench',
    check: (m) => m.totalSkillMinutes >= 180,
  },
  {
    id: 'challenge_1',
    title: 'Growth Step',
    description: 'Complete a multi-day personal confidence or communication challenge.',
    category: 'personal_development',
    conditionLabel: '1 completed challenge',
    iconKey: 'compass',
    check: (m) => m.completedChallengesCount >= 1,
  },
  {
    id: 'weekly_review_1',
    title: 'Clear Perspective',
    description: 'Complete your first weekly review in the Daily Planner.',
    category: 'missions',
    conditionLabel: '1 weekly review',
    iconKey: 'scroll',
    check: (m) => m.weeklyReviewsCount >= 1,
  },
];

export function computeAchievementMetrics(snapshot: EvolveDatabaseSnapshot): AchievementMetrics {
  const totalXp = snapshot.xpEvents.reduce((sum, e) => sum + e.amount, 0);
  const levelInfo = getLevelInfo(totalXp);
  const activeDates = [
    ...snapshot.xpEvents.map((e) => getXpEventLocalDate(e)),
    ...snapshot.habitLogs.filter((l) => l.completed).map((l) => l.date),
  ];
  const streak = computeStreak(activeDates, snapshot.streakFreeze?.frozenDates ?? []);

  return {
    totalXp,
    level: levelInfo.level,
    streak,
    completedMissions: snapshot.missions.filter((m) => m.completed).length,
    completedGoals: snapshot.goals.filter((g) => g.completed).length,
    habitLogsCount: snapshot.habitLogs.filter((l) => l.completed).length,
    journalCount: snapshot.journalEntries.length,
    studySessionsCount: snapshot.studySessions.length,
    totalStudyMinutes: snapshot.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0),
    readingCompletedCount: snapshot.readingItems.filter((r) => r.status === 'completed').length,
    workoutsCount: snapshot.workouts.length,
    skillsCount: snapshot.skills.length,
    totalSkillMinutes: snapshot.skills.reduce((sum, s) => sum + s.practiceMinutes, 0),
    completedChallengesCount: snapshot.personalChallenges.filter((c) => c.completed).length,
    weeklyReviewsCount: snapshot.weeklyReviews.length,
  };
}

/**
 * Persists newly satisfied achievements into snapshot.achievementUnlocks immutably.
 * Existing unlocks are never revoked or duplicated.
 */
export function syncAchievementsInSnapshot(
  snapshot: EvolveDatabaseSnapshot,
  timestamp?: string
): {
  next: EvolveDatabaseSnapshot;
  newlyUnlocked: UnlockedAchievementRecord[];
} {
  const existing = snapshot.achievementUnlocks ?? [];
  const existingIds = new Set(existing.map((a) => a.id));
  const metrics = computeAchievementMetrics(snapshot);
  const nowIso = timestamp ?? new Date().toISOString();
  const localDate = toLocalDateString(new Date(nowIso));

  const newlyUnlocked: UnlockedAchievementRecord[] = [];
  for (const def of ACHIEVEMENT_CATALOG) {
    if (existingIds.has(def.id)) continue;
    if (def.check(metrics)) {
      newlyUnlocked.push({
        id: def.id,
        title: def.title,
        category: def.category,
        description: def.description,
        unlockedAt: nowIso,
        localDate,
      });
    }
  }

  if (newlyUnlocked.length === 0) {
    return { next: snapshot, newlyUnlocked: [] };
  }

  return {
    next: {
      ...snapshot,
      achievementUnlocks: [...newlyUnlocked, ...existing],
    },
    newlyUnlocked,
  };
}

export interface EvaluatedAchievement {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  conditionLabel: string;
  iconKey: AchievementDefinition['iconKey'];
  unlocked: boolean;
  unlockedAt?: string;
}

export function getAchievementCollection(snapshot: EvolveDatabaseSnapshot): EvaluatedAchievement[] {
  const unlockMap = new Map(
    (snapshot.achievementUnlocks ?? []).map((u) => [u.id, u.unlockedAt])
  );
  const metrics = computeAchievementMetrics(snapshot);

  return ACHIEVEMENT_CATALOG.map((def) => {
    const persistedAt = unlockMap.get(def.id);
    const unlocked = Boolean(persistedAt) || def.check(metrics);
    return {
      id: def.id,
      title: def.title,
      description: def.description,
      category: def.category,
      conditionLabel: def.conditionLabel,
      iconKey: def.iconKey,
      unlocked,
      unlockedAt: persistedAt,
    };
  });
}

/**
 * Centralized idempotent XP Award Engine.
 * - Prevents duplicate rewards using BOTH idempotencyKey and sourceId.
 * - Preserves immutable XP history (never mutates or deletes past events).
 * - Updates attribute scores and attributeHistory atomically.
 * - Records LevelUpEvents when crossing level boundaries.
 * - Evaluates and persists newly unlocked achievements.
 */
export function applyXpEvent(
  prev: EvolveDatabaseSnapshot,
  input: AwardXpInput
): AwardXpResult {
  const idempotencyKey = input.idempotencyKey ?? `${input.sourceType}:${input.sourceId}`;
  const isDuplicate = prev.xpEvents.some(
    (e) =>
      e.sourceId === input.sourceId ||
      (e.idempotencyKey !== undefined && e.idempotencyKey === idempotencyKey)
  );

  if (isDuplicate) {
    return {
      next: prev,
      awarded: false,
      leveledUp: false,
      newlyUnlockedAchievements: [],
    };
  }

  const isCorrection = Boolean(input.allowZeroOrNegativeCorrection && input.sourceType === 'correction');
  if (!Number.isFinite(input.amount) || (!isCorrection && input.amount <= 0) || input.amount === 0) {
    return {
      next: prev,
      awarded: false,
      leveledUp: false,
      newlyUnlockedAchievements: [],
    };
  }

  const nowDate = input.timestamp ? new Date(input.timestamp) : new Date();
  const safeDate = Number.isNaN(nowDate.getTime()) ? new Date() : nowDate;
  const timestamp = safeDate.toISOString();
  const localDate = input.localDate && /^\d{4}-\d{2}-\d{2}$/.test(input.localDate)
    ? input.localDate
    : toLocalDateString(safeDate);

  const prevTotalXp = prev.xpEvents.reduce((sum, e) => sum + e.amount, 0);
  const prevLevel = getLevelInfo(prevTotalXp).level;

  const attributeKey = input.attributeKey ?? (isCorrection ? undefined : resolveActivityAttribute(input.sourceType));
  const xpEvent: XpEvent = {
    id: createEventId('xp'),
    sourceId: input.sourceId,
    sourceType: input.sourceType,
    sourceModule: input.sourceModule ?? SOURCE_MODULE_LABELS[input.sourceType],
    idempotencyKey,
    localDate,
    amount: Math.round(input.amount),
    reason: input.reason.trim() || `${SOURCE_MODULE_LABELS[input.sourceType]} activity`,
    attributeKey,
    correctionOfEventId: input.correctionOfEventId,
    timestamp,
  };

  let nextAttributes = prev.attributes;
  let nextAttrHistory = prev.attributeHistory;
  const delta = input.attributeDelta ?? 0;

  if (attributeKey && delta !== 0) {
    nextAttributes = prev.attributes.map((a) =>
      a.key === attributeKey
        ? { ...a, score: Math.max(0, a.score + delta), updatedAt: timestamp }
        : a
    );
    nextAttrHistory = [
      {
        id: createEventId('ah'),
        attributeKey,
        delta,
        reason: xpEvent.reason,
        source: input.sourceType === 'manual' ? 'manual' : 'activity',
        timestamp,
      },
      ...prev.attributeHistory,
    ];
  }

  const nextTotalXp = Math.max(0, prevTotalXp + xpEvent.amount);
  const nextLevelInfo = getLevelInfo(nextTotalXp);
  const existingLevelHistory = prev.levelHistory ?? [];
  let nextLevelHistory = existingLevelHistory;
  let levelUpEvent: LevelUpEvent | undefined;
  let leveledUp = false;

  if (nextLevelInfo.level > prevLevel) {
    const alreadyLogged = existingLevelHistory.some((lh) => lh.newLevel === nextLevelInfo.level);
    if (!alreadyLogged) {
      levelUpEvent = {
        id: createEventId('lvl'),
        previousLevel: prevLevel,
        newLevel: nextLevelInfo.level,
        rankTitle: getRankTitle(nextLevelInfo.level),
        totalXpAtEvent: nextTotalXp,
        triggerEventId: xpEvent.id,
        triggerReason: xpEvent.reason,
        localDate,
        timestamp,
      };
      nextLevelHistory = [levelUpEvent, ...existingLevelHistory];
      leveledUp = true;
    }
  }

  const updatedSnapshot: EvolveDatabaseSnapshot = {
    ...prev,
    xpEvents: [xpEvent, ...prev.xpEvents],
    attributes: nextAttributes,
    attributeHistory: nextAttrHistory,
    levelHistory: nextLevelHistory,
  };

  const { next: withAchievements, newlyUnlocked } = syncAchievementsInSnapshot(
    updatedSnapshot,
    timestamp
  );

  return {
    next: withAchievements,
    awarded: true,
    event: xpEvent,
    leveledUp,
    levelUpEvent,
    newlyUnlockedAchievements: newlyUnlocked,
  };
}

/**
 * Auditable XP correction record.
 * Never edits or deletes an existing XpEvent; appends a correction referencing the original event ID.
 */
export function createAuditableXpCorrection(
  prev: EvolveDatabaseSnapshot,
  params: { originalEventId: string; deltaAmount: number; reason: string }
): AwardXpResult {
  const cleanedReason = params.reason.trim();
  if (!cleanedReason || !Number.isFinite(params.deltaAmount) || params.deltaAmount === 0) {
    return {
      next: prev,
      awarded: false,
      leveledUp: false,
      newlyUnlockedAchievements: [],
    };
  }
  const original = prev.xpEvents.find((e) => e.id === params.originalEventId);
  if (!original) {
    return {
      next: prev,
      awarded: false,
      leveledUp: false,
      newlyUnlockedAchievements: [],
    };
  }
  const correctionKey = `correction:${params.originalEventId}:${Date.now()}`;
  return applyXpEvent(prev, {
    sourceId: correctionKey,
    idempotencyKey: correctionKey,
    sourceType: 'correction',
    sourceModule: SOURCE_MODULE_LABELS.correction,
    amount: Math.round(params.deltaAmount),
    reason: `Correction (${original.reason}): ${cleanedReason}`,
    correctionOfEventId: params.originalEventId,
    allowZeroOrNegativeCorrection: true,
  });
}

export interface DailyProgressionSummary {
  date: string;
  dailyTarget: number;
  earnedToday: number;
  remainingXp: number;
  progressPercent: number;
  contributingEvents: XpEvent[];
}

export function getDailyProgressionSummary(
  xpEvents: XpEvent[],
  dailyTarget: number,
  date = getTodayDateString()
): DailyProgressionSummary {
  const safeTarget = Math.max(25, Math.round(dailyTarget || 150));
  const contributingEvents = xpEvents.filter((ev) => getXpEventLocalDate(ev) === date);
  const earnedToday = Math.max(
    0,
    contributingEvents.reduce((sum, ev) => sum + ev.amount, 0)
  );
  const remainingXp = Math.max(0, safeTarget - earnedToday);
  const progressPercent = Math.min(100, Math.round((earnedToday / safeTarget) * 100));

  return {
    date,
    dailyTarget: safeTarget,
    earnedToday,
    remainingXp,
    progressPercent,
    contributingEvents,
  };
}

export type ProgressionHistoryKind =
  | 'xp'
  | 'level_up'
  | 'achievement'
  | 'attribute'
  | 'milestone';

export interface ProgressionHistoryItem {
  id: string;
  kind: ProgressionHistoryKind;
  title: string;
  detail: string;
  badgeText: string;
  timestamp: string;
  localDate: string;
  attributeKey?: AttributeKey;
}

/**
 * Unified chronological progression feed derived exclusively from recorded events.
 */
export function buildProgressionHistory(
  snapshot: EvolveDatabaseSnapshot
): ProgressionHistoryItem[] {
  const items: ProgressionHistoryItem[] = [];

  for (const ev of snapshot.xpEvents) {
    const isMilestone = ev.sourceType === 'milestone' || ev.sourceType === 'goal';
    items.push({
      id: `hist_xp_${ev.id}`,
      kind: isMilestone ? 'milestone' : 'xp',
      title: ev.reason,
      detail: `${ev.sourceModule ?? SOURCE_MODULE_LABELS[ev.sourceType]}`,
      badgeText: `${ev.amount >= 0 ? '+' : ''}${ev.amount} XP`,
      timestamp: ev.timestamp,
      localDate: getXpEventLocalDate(ev),
      attributeKey: ev.attributeKey,
    });
  }

  for (const lh of snapshot.levelHistory ?? []) {
    items.push({
      id: `hist_lvl_${lh.id}`,
      kind: 'level_up',
      title: `Reached Level ${lh.newLevel} (${lh.rankTitle})`,
      detail: `From Lv. ${lh.previousLevel} · ${lh.triggerReason}`,
      badgeText: `Lv. ${lh.newLevel}`,
      timestamp: lh.timestamp,
      localDate: lh.localDate,
    });
  }

  for (const ach of snapshot.achievementUnlocks ?? []) {
    items.push({
      id: `hist_ach_${ach.id}`,
      kind: 'achievement',
      title: `Achievement Unlocked: ${ach.title}`,
      detail: `${ACHIEVEMENT_CATEGORY_LABELS[ach.category]} · ${ach.description}`,
      badgeText: 'Unlocked',
      timestamp: ach.unlockedAt,
      localDate: ach.localDate,
    });
  }

  for (const ah of snapshot.attributeHistory) {
    // Include manual adjustments & notable attribute history records explicitly
    if (ah.source === 'manual') {
      const d = new Date(ah.timestamp);
      const localDate = Number.isNaN(d.getTime()) ? ah.timestamp.slice(0, 10) : toLocalDateString(d);
      items.push({
        id: `hist_attr_${ah.id}`,
        kind: 'attribute',
        title: ah.reason,
        detail: `Manual attribute adjustment (${ah.attributeKey})`,
        badgeText: `${ah.delta >= 0 ? '+' : ''}${ah.delta} pts`,
        timestamp: ah.timestamp,
        localDate,
        attributeKey: ah.attributeKey,
      });
    }
  }

  items.sort((a, b) => (b.timestamp > a.timestamp ? 1 : b.timestamp < a.timestamp ? -1 : 0));
  return items;
}
