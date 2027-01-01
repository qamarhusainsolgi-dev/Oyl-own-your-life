import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createEmptySnapshot,
  loadSnapshotFromIndexedDB,
  parseAndValidateBackup,
  resetIndexedDB,
  restoreSnapshotAtomically,
  SnapshotWriteQueue,
  type BackupPreview,
} from '../db/indexedDb';
import {
  activateStreakFreeze,
  computeStreak,
  DIFFICULTY_XP,
  evaluateAchievements,
  evaluateStreakFreezeRewards,
  getDefaultStreakFreezeState,
  getLevelInfo,
  getStreakProtectionStatus,
  getTodayDateString,
  toggleStreakFreezeAutoArm,
  type Achievement,
  type StreakProtectionStatus,
} from '../engine/progression';
import {
  applyXpEvent,
  buildProgressionHistory,
  calculateGoalCompletionXp,
  calculateHabitAttributeDelta,
  calculateMissionAttributeDelta,
  calculateSkillPracticeXp,
  calculateStudySessionXp,
  calculateWorkoutXp,
  createAuditableXpCorrection,
  FIXED_REWARD_XP,
  getAchievementCollection,
  getDailyProgressionSummary,
  getXpEventLocalDate,
  resolveActivityAttribute,
  type AwardXpInput,
  type DailyProgressionSummary,
  type EvaluatedAchievement,
  type ProgressionHistoryItem,
} from '../engine/xpEngine';
import { registerAppPauseFlush, triggerLightHaptic } from '../platform/nativeBridge';
import { playHabitCompleteChime, playLevelUpChord } from '../utils/soundEffects';
import type {
  AttributeKey,
  BusinessIdea,
  DailyPlanTask,
  EvolveDatabaseSnapshot,
  FinanceEntry,
  Goal,
  GoalStatus,
  GoalTimeframe,
  Habit,
  HabitTrackingMode,
  JournalEntry,
  KnowledgeNote,
  LearningObjective,
  Mission,
  MissionDifficulty,
  MissionType,
  PersonalChallenge,
  PhysicalDailyLog,
  ReadingItem,
  SavingsGoal,
  SkillItem,
  StorageStatus,
  StreakFreezeState,
  StudySession,
  TaskPriority,
  UserPreferences,
  WeeklyReview,
  WorkoutLog,
  XpEvent,
} from '../types/evolve';

export interface ProgressionNotice {
  id: string;
  kind: 'level_up' | 'achievement' | 'streak_freeze';
  title: string;
  subtitle: string;
  badgeText?: string;
}

export interface UndoNotice {
  id: string;
  title: string;
  subtitle?: string;
  onUndo: () => void;
}

function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function collectActiveDates(snapshot: EvolveDatabaseSnapshot): string[] {
  return [
    ...snapshot.xpEvents.map((e) => getXpEventLocalDate(e)),
    ...snapshot.habitLogs.filter((l) => l.completed).map((l) => l.date),
  ];
}

function syncStreakFreezesOnSnapshot(snapshot: EvolveDatabaseSnapshot): {
  next: EvolveDatabaseSnapshot;
  earnedLabels: string[];
} {
  const activeDates = collectActiveDates(snapshot);
  const frozenDates = snapshot.streakFreeze?.frozenDates ?? [];
  const streak = computeStreak(activeDates, frozenDates);
  const totalXp = Math.max(0, snapshot.xpEvents.reduce((sum, e) => sum + e.amount, 0));
  const habitLogsCount = snapshot.habitLogs.filter((l) => l.completed).length;

  const rewardEval = evaluateStreakFreezeRewards(snapshot.streakFreeze, {
    totalXp,
    streak,
    habitLogsCount,
  });

  if (rewardEval.earnedCount === 0 && snapshot.streakFreeze) {
    return { next: snapshot, earnedLabels: [] };
  }

  return {
    next: {
      ...snapshot,
      streakFreeze: rewardEval.nextState,
    },
    earnedLabels: rewardEval.newlyEarnedLabels,
  };
}

interface EvolveContextValue {
  data: EvolveDatabaseSnapshot;
  isLoading: boolean;
  storageStatus: StorageStatus;
  storageError: string | null;
  retryLoadFromStorage: () => Promise<void>;
  retrySaveToStorage: () => Promise<void>;
  totalXp: number;
  todayXp: number;
  streak: number;
  streakFreeze: StreakFreezeState;
  streakProtection: StreakProtectionStatus;
  useStreakFreeze: (targetDate?: string) => boolean;
  toggleStreakFreezeAutoProtect: () => void;
  levelInfo: ReturnType<typeof getLevelInfo>;
  dailyProgress: DailyProgressionSummary;
  achievements: Achievement[];
  achievementCollection: EvaluatedAchievement[];
  progressionHistory: ProgressionHistoryItem[];
  progressionNotice: ProgressionNotice | null;
  dismissProgressionNotice: () => void;
  undoNotice: UndoNotice | null;
  dismissUndoNotice: () => void;
  triggerUndoNotice: () => void;
  habitCelebrationKey: number;
  lastCelebratedHabitId: string | null;
  awardXp: (params: AwardXpInput) => boolean;
  recordXpCorrection: (originalEventId: string, deltaAmount: number, reason: string) => boolean;
  adjustAttributeManually: (key: AttributeKey, delta: number, reason: string) => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  completeOnboarding: (prefs?: Partial<UserPreferences>) => void;
  // Habits
  addHabit: (input: {
    title: string;
    description?: string;
    category: string;
    attributeKey: AttributeKey;
    xpReward: number;
    targetDaysPerWeek: number;
    trackingMode?: HabitTrackingMode;
    targetValue?: number;
    unit?: string;
  }) => void;
  updateHabit: (
    habitId: string,
    patch: Partial<
      Pick<
        Habit,
        | 'title'
        | 'description'
        | 'category'
        | 'attributeKey'
        | 'xpReward'
        | 'targetDaysPerWeek'
        | 'trackingMode'
        | 'targetValue'
        | 'unit'
      >
    >
  ) => void;
  toggleHabitToday: (habitId: string, date?: string) => void;
  markHabitSkipped: (habitId: string, date?: string) => void;
  logHabitProgress: (habitId: string, value: number, date?: string) => void;
  reduceHabitTarget: (habitId: string) => void;
  archiveHabit: (habitId: string, archived: boolean) => void;
  deleteHabit: (habitId: string) => void;
  // Goals
  addGoal: (input: {
    title: string;
    description: string;
    timeframe: GoalTimeframe;
    category: string;
    targetDate: string;
    milestones: string[];
  }) => void;
  updateGoal: (
    goalId: string,
    patch: Partial<Pick<Goal, 'title' | 'description' | 'timeframe' | 'category' | 'targetDate' | 'progress' | 'status'>>
  ) => void;
  addGoalMilestone: (goalId: string, title: string) => void;
  toggleGoalMilestone: (goalId: string, milestoneId: string) => void;
  toggleGoalComplete: (goalId: string) => void;
  toggleGoalPause: (goalId: string) => void;
  setGoalStatus: (goalId: string, status: GoalStatus) => void;
  archiveGoal: (goalId: string, archived: boolean) => void;
  deleteGoal: (goalId: string) => void;
  // Daily planner & reviews
  addDailyTask: (
    title: string,
    timeBlock: string,
    date?: string,
    goalId?: string,
    category?: string,
    priority?: TaskPriority,
    deadline?: string
  ) => void;
  updateDailyTask: (
    taskId: string,
    patch: Partial<Pick<DailyPlanTask, 'title' | 'timeBlock' | 'date' | 'category' | 'priority' | 'deadline' | 'goalId'>>
  ) => void;
  moveTaskToDate: (taskId: string, newDate: string) => void;
  toggleDailyTask: (taskId: string) => void;
  deleteDailyTask: (taskId: string) => void;
  addWeeklyReview: (input: Omit<WeeklyReview, 'id' | 'createdAt'>) => void;
  deleteWeeklyReview: (id: string) => void;
  // Missions / Quests
  addMission: (input: {
    title: string;
    description: string;
    type: MissionType;
    category: string;
    difficulty: MissionDifficulty;
    attributeKey: AttributeKey;
    deadline: string;
    xpReward?: number;
  }) => void;
  updateMission: (
    missionId: string,
    patch: Partial<
      Pick<Mission, 'title' | 'description' | 'type' | 'category' | 'difficulty' | 'attributeKey' | 'deadline' | 'xpReward'>
    >
  ) => void;
  completeMission: (missionId: string) => void;
  skipMission: (missionId: string) => void;
  reopenMission: (missionId: string) => void;
  deleteMission: (missionId: string) => void;
  // Learning
  addLearningSubject: (subject: string) => void;
  deleteLearningSubject: (subject: string) => void;
  addLearningObjective: (input: {
    title: string;
    subject: string;
    notes?: string;
    targetDate?: string;
    milestones: string[];
  }) => void;
  toggleLearningMilestone: (objectiveId: string, milestoneId: string) => void;
  deleteLearningObjective: (objectiveId: string) => void;
  addStudySession: (input: Omit<StudySession, 'id' | 'createdAt'>) => void;
  updateStudySession: (id: string, patch: Partial<Pick<StudySession, 'subject' | 'topic' | 'durationMinutes' | 'notes' | 'date'>>) => void;
  deleteStudySession: (id: string) => void;
  addReadingItem: (input: Omit<ReadingItem, 'id' | 'updatedAt'>) => void;
  updateReadingProgress: (id: string, currentPage: number) => void;
  deleteReadingItem: (id: string) => void;
  addKnowledgeNote: (input: Omit<KnowledgeNote, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateKnowledgeNote: (id: string, patch: Partial<Pick<KnowledgeNote, 'title' | 'tag' | 'content'>>) => void;
  deleteKnowledgeNote: (id: string) => void;
  // Fitness
  addWorkout: (input: Omit<WorkoutLog, 'id' | 'createdAt'>) => void;
  deleteWorkout: (id: string) => void;
  savePhysicalDailyLog: (input: Omit<PhysicalDailyLog, 'id'>) => void;
  // Skills
  addSkill: (input: Omit<SkillItem, 'id' | 'createdAt'>) => void;
  updateSkill: (
    skillId: string,
    patch: Partial<Pick<SkillItem, 'name' | 'category' | 'proficiencyLevel' | 'learningGoal' | 'notes'>>
  ) => void;
  deleteSkill: (skillId: string) => void;
  logSkillPractice: (skillId: string, minutes: number) => void;
  toggleSkillMilestone: (skillId: string, milestoneId: string) => void;
  addSkillProject: (skillId: string, projectName: string) => void;
  // Finance
  addFinanceEntry: (input: Omit<FinanceEntry, 'id' | 'createdAt'>) => void;
  updateFinanceEntry: (
    id: string,
    patch: Partial<Pick<FinanceEntry, 'type' | 'amount' | 'category' | 'note' | 'date'>>
  ) => void;
  deleteFinanceEntry: (id: string) => void;
  addSavingsGoal: (input: Omit<SavingsGoal, 'id' | 'createdAt'>) => void;
  updateSavingsGoal: (
    id: string,
    currentAmount: number,
    patch?: Partial<Pick<SavingsGoal, 'title' | 'targetAmount' | 'deadline'>>
  ) => void;
  deleteSavingsGoal: (id: string) => void;
  addBusinessIdea: (input: Omit<BusinessIdea, 'id' | 'createdAt'>) => void;
  updateBusinessIdeaStatus: (id: string, status: BusinessIdea['status']) => void;
  deleteBusinessIdea: (id: string) => void;
  // Mental & Social
  addJournalEntry: (input: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  updateJournalEntry: (
    id: string,
    patch: Partial<Pick<JournalEntry, 'mood' | 'reflection' | 'gratitude' | 'communicationPractice' | 'confidenceExercise'>>
  ) => void;
  deleteJournalEntry: (id: string) => void;
  addPersonalChallenge: (input: Omit<PersonalChallenge, 'id' | 'createdAt' | 'completedDays' | 'completed'>) => void;
  advanceChallengeDay: (id: string) => void;
  deletePersonalChallenge: (id: string) => void;
  // Data portability
  exportSnapshotJson: () => string;
  previewBackupJson: (jsonText: string) => BackupPreview;
  restoreValidatedSnapshot: (snapshot: EvolveDatabaseSnapshot) => Promise<void>;
  importSnapshotJson: (jsonText: string) => Promise<void>;
  resetAllData: () => Promise<void>;
}

const EvolveContext = createContext<EvolveContextValue | null>(null);

export const EvolveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<EvolveDatabaseSnapshot>(() => createEmptySnapshot());
  const [isLoading, setIsLoading] = useState(true);
  const [storageStatus, setStorageStatus] = useState<StorageStatus>('loading');
  const [storageError, setStorageError] = useState<string | null>(null);
  const [progressionNotice, setProgressionNotice] = useState<ProgressionNotice | null>(null);
  const [undoNotice, setUndoNotice] = useState<UndoNotice | null>(null);
  const [habitCelebrationKey, setHabitCelebrationKey] = useState(0);
  const [lastCelebratedHabitId, setLastCelebratedHabitId] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const dataRef = useRef<EvolveDatabaseSnapshot>(data);
  const hasLoadedRef = useRef(false);
  const autoWriteBlockedRef = useRef(false);
  const isDirtyRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  const saveRevisionRef = useRef(0);
  const writeQueueRef = useRef<SnapshotWriteQueue>(new SnapshotWriteQueue());

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const clearPendingSaveTimer = useCallback(() => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
  }, []);

  const persistSnapshot = useCallback((snapshot: EvolveDatabaseSnapshot): Promise<void> => {
    const rev = ++saveRevisionRef.current;
    setStorageStatus('saving');
    return writeQueueRef.current
      .enqueue(snapshot)
      .then(() => {
        if (rev === saveRevisionRef.current) {
          isDirtyRef.current = false;
          setStorageStatus('saved');
          setStorageError(null);
        }
      })
      .catch((err) => {
        if (rev === saveRevisionRef.current) {
          setStorageStatus('write_error');
          setStorageError(err instanceof Error ? err.message : 'Unable to save data locally.');
        }
        throw err;
      });
  }, []);

  const performLoad = useCallback(async () => {
    clearPendingSaveTimer();
    setIsLoading(true);
    setStorageStatus('loading');
    setStorageError(null);
    const result = await loadSnapshotFromIndexedDB();
    if (result.status === 'error') {
      // Never wipe existing in-memory data or treat a read failure as a first-install empty state
      autoWriteBlockedRef.current = true;
      hasLoadedRef.current = false;
      setStorageStatus('load_error');
      setStorageError(result.error);
    } else if (result.status === 'empty') {
      autoWriteBlockedRef.current = false;
      hasLoadedRef.current = true;
      if (!isDirtyRef.current) {
        dataRef.current = result.snapshot;
        setData(result.snapshot);
      }
      setStorageStatus('saved');
      setStorageError(null);
    } else {
      autoWriteBlockedRef.current = false;
      hasLoadedRef.current = true;

      let loadedSnapshot = result.snapshot;
      let autoProtectedNotice: ProgressionNotice | null = null;
      let mutatedOnLoad = false;

      if (loadedSnapshot.streakFreeze?.armedForMissedDay && loadedSnapshot.streakFreeze.available > 0) {
        const activeDates = collectActiveDates(loadedSnapshot);
        const prot = getStreakProtectionStatus(activeDates, loadedSnapshot.streakFreeze);
        if (prot.canRescueYesterday) {
          const applied = activateStreakFreeze(loadedSnapshot.streakFreeze, prot.yesterdayDate);
          if (applied.activated) {
            loadedSnapshot = { ...loadedSnapshot, streakFreeze: applied.nextState };
            mutatedOnLoad = true;
            autoProtectedNotice = {
              id: `freeze_auto_${prot.yesterdayDate}`,
              kind: 'streak_freeze',
              title: 'Streak Freeze saved your streak',
              subtitle: `Auto-protected ${prot.yesterdayDate} to preserve your ${prot.rescuableStreak}-day streak.`,
            };
          }
        }
      }

      const freezeRewardCheck = syncStreakFreezesOnSnapshot(loadedSnapshot);
      if (freezeRewardCheck.next !== loadedSnapshot) {
        loadedSnapshot = freezeRewardCheck.next;
        mutatedOnLoad = true;
      }

      isDirtyRef.current = mutatedOnLoad;
      dataRef.current = loadedSnapshot;
      setData(loadedSnapshot);
      setStorageStatus('saved');
      setStorageError(null);
      if (autoProtectedNotice) {
        if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
        setProgressionNotice(autoProtectedNotice);
        noticeTimerRef.current = window.setTimeout(() => {
          setProgressionNotice(null);
          noticeTimerRef.current = null;
        }, 4500);
      }
    }
    setIsLoading(false);
  }, [clearPendingSaveTimer]);

  const retrySaveToStorage = useCallback(async () => {
    if (autoWriteBlockedRef.current || !hasLoadedRef.current) {
      // Cannot safely write while read failure blocks auto-saves; prompt user to retry load or restore
      setStorageStatus('load_error');
      return;
    }
    clearPendingSaveTimer();
    try {
      await persistSnapshot(dataRef.current);
    } catch {
      // Storage error already surfaced via storageStatus='write_error' and storageError
    }
  }, [clearPendingSaveTimer, persistSnapshot]);

  useEffect(() => {
    void performLoad();
  }, [performLoad]);

  // Debounced serialized IndexedDB persistence — never writes after a failed load or before dirty edits
  useEffect(() => {
    if (!hasLoadedRef.current || autoWriteBlockedRef.current || !isDirtyRef.current) return;
    clearPendingSaveTimer();
    setStorageStatus('saving');
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null;
      void persistSnapshot(dataRef.current).catch(() => {
        // Error state already updated inside persistSnapshot; in-memory data remains preserved
      });
    }, 250);

    return () => {
      clearPendingSaveTimer();
    };
  }, [data, clearPendingSaveTimer, persistSnapshot]);

  // Flush pending writes through the same serialized queue when app moves to background or tab hides
  useEffect(() => {
    const flushNow = () => {
      if (!hasLoadedRef.current || autoWriteBlockedRef.current || !isDirtyRef.current) return;
      clearPendingSaveTimer();
      void persistSnapshot(dataRef.current).catch(() => {
        // Error state already updated inside persistSnapshot
      });
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushNow();
    };
    window.addEventListener('pagehide', flushNow);
    document.addEventListener('visibilitychange', onVisibility);
    const removeAppPause = registerAppPauseFlush(flushNow);
    return () => {
      window.removeEventListener('pagehide', flushNow);
      document.removeEventListener('visibilitychange', onVisibility);
      removeAppPause();
    };
  }, [clearPendingSaveTimer, persistSnapshot]);

  // Synchronous single-execution mutate ensures rapid back-to-back updates never see stale dataRef
  const mutate = useCallback(
    (updater: (prev: EvolveDatabaseSnapshot) => EvolveDatabaseSnapshot) => {
      const next = updater(dataRef.current);
      if (next === dataRef.current) return;
      isDirtyRef.current = true;
      dataRef.current = next;
      setData(next);
    },
    []
  );

  const dismissProgressionNotice = useCallback(() => {
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
    setProgressionNotice(null);
  }, []);

  const dismissUndoNotice = useCallback(() => {
    if (undoTimerRef.current) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    setUndoNotice(null);
  }, []);

  const pushUndoNotice = useCallback((notice: Omit<UndoNotice, 'id'>) => {
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    setUndoNotice({ ...notice, id: uid('undo') });
    undoTimerRef.current = window.setTimeout(() => {
      setUndoNotice(null);
      undoTimerRef.current = null;
    }, 5500);
  }, []);

  const triggerUndoNotice = useCallback(() => {
    setUndoNotice((current) => {
      if (current) {
        current.onUndo();
      }
      if (undoTimerRef.current) {
        window.clearTimeout(undoTimerRef.current);
        undoTimerRef.current = null;
      }
      return null;
    });
  }, []);

  const showNotice = useCallback((nextNotice: ProgressionNotice) => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    setProgressionNotice(nextNotice);
    noticeTimerRef.current = window.setTimeout(() => {
      setProgressionNotice(null);
      noticeTimerRef.current = null;
    }, 4500);
  }, []);

  const pushNoticeFromResult = useCallback(
    (result: ReturnType<typeof applyXpEvent>, earnedFreezeLabels: string[] = []) => {
      if (!result.awarded && earnedFreezeLabels.length === 0) return;
      let nextNotice: ProgressionNotice | null = null;
      if (result.leveledUp && result.levelUpEvent) {
        playLevelUpChord();
        nextNotice = {
          id: result.levelUpEvent.id,
          kind: 'level_up',
          title: `Level ${result.levelUpEvent.newLevel} reached`,
          subtitle: `Rank: ${result.levelUpEvent.rankTitle}`,
          badgeText:
            result.event && result.event.amount > 0
              ? `+${Math.round(result.event.amount)} XP earned`
              : undefined,
        };
      } else if (result.newlyUnlockedAchievements.length > 0) {
        const first = result.newlyUnlockedAchievements[0];
        nextNotice = {
          id: `ach_${first.id}`,
          kind: 'achievement',
          title: `Achievement unlocked: ${first.title}`,
          subtitle: first.description,
        };
      } else if (earnedFreezeLabels.length > 0) {
        nextNotice = {
          id: `freeze_earn_${Date.now()}`,
          kind: 'streak_freeze',
          title: `Streak Freeze earned (+${earnedFreezeLabels.length})`,
          subtitle: `${earnedFreezeLabels[0]} · Ready to protect a missed day`,
        };
      }
      if (!nextNotice) return;
      showNotice(nextNotice);
    },
    [showNotice]
  );

  // Deterministic single-execution transition: computes once synchronously against dataRef.current
  // so return values are guaranteed accurate even on back-to-back calls in the same render tick.
  const applyAndNotifyDetailed = useCallback(
    (
      updater: (prev: EvolveDatabaseSnapshot) => ReturnType<typeof applyXpEvent>
    ): { awarded: boolean; leveledUp: boolean } => {
      const res = updater(dataRef.current);
      if (res.next === dataRef.current && !res.awarded) {
        return { awarded: false, leveledUp: false };
      }
      const { next: withFreezeRewards, earnedLabels } = syncStreakFreezesOnSnapshot(res.next);
      isDirtyRef.current = true;
      dataRef.current = withFreezeRewards;
      setData(withFreezeRewards);
      pushNoticeFromResult(res, earnedLabels);
      return { awarded: res.awarded, leveledUp: res.leveledUp };
    },
    [pushNoticeFromResult]
  );

  const applyAndNotify = useCallback(
    (
      updater: (prev: EvolveDatabaseSnapshot) => ReturnType<typeof applyXpEvent>
    ): boolean => applyAndNotifyDetailed(updater).awarded,
    [applyAndNotifyDetailed]
  );

  const awardXp = useCallback(
    (params: AwardXpInput): boolean => {
      return applyAndNotify((prev) => applyXpEvent(prev, params));
    },
    [applyAndNotify]
  );

  const recordXpCorrection = useCallback(
    (originalEventId: string, deltaAmount: number, reason: string) => {
      return applyAndNotify((prev) =>
        createAuditableXpCorrection(prev, { originalEventId, deltaAmount, reason })
      );
    },
    [applyAndNotify]
  );

  const adjustAttributeManually = useCallback(
    (key: AttributeKey, delta: number, reason: string) => {
      if (!reason.trim() || delta === 0) return;
      const now = new Date().toISOString();
      mutate((prev) => ({
        ...prev,
        attributes: prev.attributes.map((a) =>
          a.key === key ? { ...a, score: Math.max(0, a.score + delta), updatedAt: now } : a
        ),
        attributeHistory: [
          {
            id: uid('ah'),
            attributeKey: key,
            delta,
            reason: reason.trim(),
            source: 'manual',
            timestamp: now,
          },
          ...prev.attributeHistory,
        ],
      }));
    },
    [mutate]
  );

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      mutate((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...patch },
      }));
    },
    [mutate]
  );

  const completeOnboarding = useCallback(
    (patch?: Partial<UserPreferences>) => {
      updatePreferences({ ...patch, onboardingCompleted: true });
    },
    [updatePreferences]
  );

  // Habits
  const addHabit = useCallback(
    (input: {
      title: string;
      description?: string;
      category: string;
      attributeKey: AttributeKey;
      xpReward: number;
      targetDaysPerWeek: number;
      trackingMode?: HabitTrackingMode;
      targetValue?: number;
      unit?: string;
    }) => {
      if (!input.title.trim()) return;
      const trimmedDesc = input.description?.trim();
      const habit: Habit = {
        id: uid('hab'),
        title: input.title.trim(),
        ...(trimmedDesc ? { description: trimmedDesc } : {}),
        category: input.category.trim() || 'General',
        attributeKey: input.attributeKey,
        xpReward: Math.max(5, Math.min(200, Math.round(input.xpReward))),
        targetDaysPerWeek: Math.max(1, Math.min(7, Math.round(input.targetDaysPerWeek))),
        trackingMode: input.trackingMode ?? 'completion',
        targetValue:
          input.trackingMode && input.trackingMode !== 'completion'
            ? Math.max(1, Number(input.targetValue) || 1)
            : undefined,
        unit:
          input.trackingMode === 'duration'
            ? 'min'
            : input.trackingMode === 'quantity'
              ? input.unit?.trim() || 'reps'
              : undefined,
        createdAt: new Date().toISOString(),
        archived: false,
      };
      mutate((prev) => ({ ...prev, habits: [habit, ...prev.habits] }));
    },
    [mutate]
  );

  const toggleHabitToday = useCallback(
    (habitId: string, date = getTodayDateString()) => {
      const logId = `${habitId}_${date}`;
      let removedLog: EvolveDatabaseSnapshot['habitLogs'][number] | null = null;
      let removedHabitTitle = '';
      const outcome = applyAndNotifyDetailed((prev) => {
        const habit = prev.habits.find((h) => h.id === habitId);
        if (!habit) return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        const existing = prev.habitLogs.find((l) => l.id === logId);
        if (existing && existing.completed) {
          removedLog = existing;
          removedHabitTitle = habit.title;
          return {
            next: {
              ...prev,
              habitLogs: prev.habitLogs.filter((l) => l.id !== logId),
            },
            awarded: false,
            leveledUp: false,
            newlyUnlockedAchievements: [],
          };
        }
        const now = new Date().toISOString();
        const nextLog = {
          id: logId,
          habitId,
          date,
          completed: true,
          value: habit.targetValue,
          completedAt: now,
        };
        const updated = {
          ...prev,
          habitLogs: [nextLog, ...prev.habitLogs.filter((l) => l.id !== logId)],
        };
        return applyXpEvent(updated, {
          sourceId: `habit_log_${logId}`,
          idempotencyKey: `habit:${habitId}:${date}`,
          sourceType: 'habit',
          amount: habit.xpReward,
          reason: `Habit: ${habit.title}`,
          attributeKey: resolveActivityAttribute('habit', { explicit: habit.attributeKey }),
          attributeDelta: calculateHabitAttributeDelta(habit.xpReward),
          localDate: date,
        });
      });
      if (outcome.awarded) {
        triggerLightHaptic(14);
        setLastCelebratedHabitId(habitId);
        setHabitCelebrationKey((k) => k + 1);
        if (!outcome.leveledUp) {
          playHabitCompleteChime();
        }
      } else if (removedLog) {
        const snapshotLog = removedLog;
        pushUndoNotice({
          title: 'Habit check-in cleared',
          subtitle: removedHabitTitle,
          onUndo: () => {
            mutate((prev) => ({
              ...prev,
              habitLogs: [snapshotLog, ...prev.habitLogs.filter((l) => l.id !== logId)],
            }));
          },
        });
      }
    },
    [applyAndNotifyDetailed, mutate, pushUndoNotice]
  );

  const logHabitProgress = useCallback(
    (habitId: string, value: number, date = getTodayDateString()) => {
      const logId = `${habitId}_${date}`;
      const outcome = applyAndNotifyDetailed((prev) => {
        const habit = prev.habits.find((h) => h.id === habitId);
        if (!habit) return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        const target = habit.targetValue ?? 1;
        const safeVal = Math.max(0, Number(value) || 0);
        const completed = safeVal >= target;
        const nextLog = {
          id: logId,
          habitId,
          date,
          completed,
          value: safeVal,
          completedAt: new Date().toISOString(),
        };
        const updated = {
          ...prev,
          habitLogs: [nextLog, ...prev.habitLogs.filter((l) => l.id !== logId)],
        };
        if (!completed) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `habit_log_${logId}`,
          idempotencyKey: `habit:${habitId}:${date}`,
          sourceType: 'habit',
          amount: habit.xpReward,
          reason: `Habit: ${habit.title} (${safeVal} ${habit.unit ?? ''})`.trim(),
          attributeKey: resolveActivityAttribute('habit', { explicit: habit.attributeKey }),
          attributeDelta: calculateHabitAttributeDelta(habit.xpReward),
          localDate: date,
        });
      });
      if (outcome.awarded) {
        setLastCelebratedHabitId(habitId);
        setHabitCelebrationKey((k) => k + 1);
        if (!outcome.leveledUp) {
          playHabitCompleteChime();
        }
      }
    },
    [applyAndNotifyDetailed]
  );

  const reduceHabitTarget = useCallback(
    (habitId: string) => {
      mutate((prev) => ({
        ...prev,
        habits: prev.habits.map((h) => {
          if (h.id !== habitId) return h;
          const nextDays = Math.max(1, h.targetDaysPerWeek - 1);
          const nextValue = h.targetValue ? Math.max(1, Math.round(h.targetValue * 0.75)) : undefined;
          return { ...h, targetDaysPerWeek: nextDays, targetValue: nextValue };
        }),
      }));
    },
    [mutate]
  );

  const markHabitSkipped = useCallback(
    (habitId: string, date = getTodayDateString()) => {
      const logId = `${habitId}_${date}`;
      let prevLog: EvolveDatabaseSnapshot['habitLogs'][number] | undefined;
      let habitTitle = '';
      let didSkip = false;
      mutate((prev) => {
        const habit = prev.habits.find((h) => h.id === habitId);
        if (!habit) return prev;
        habitTitle = habit.title;
        const existing = prev.habitLogs.find((l) => l.id === logId);
        prevLog = existing;
        if (existing && existing.skipped) {
          didSkip = false;
          return { ...prev, habitLogs: prev.habitLogs.filter((l) => l.id !== logId) };
        }
        didSkip = true;
        return {
          ...prev,
          habitLogs: [
            {
              id: logId,
              habitId,
              date,
              completed: false,
              skipped: true,
              completedAt: new Date().toISOString(),
            },
            ...prev.habitLogs.filter((l) => l.id !== logId),
          ],
        };
      });
      if (habitTitle) {
        const savedPrev = prevLog;
        pushUndoNotice({
          title: didSkip ? 'Habit skipped (no penalty)' : 'Skip removed',
          subtitle: habitTitle,
          onUndo: () => {
            mutate((prev) => ({
              ...prev,
              habitLogs: savedPrev
                ? [savedPrev, ...prev.habitLogs.filter((l) => l.id !== logId)]
                : prev.habitLogs.filter((l) => l.id !== logId),
            }));
          },
        });
      }
    },
    [mutate, pushUndoNotice]
  );

  const archiveHabit = useCallback(
    (habitId: string, archived: boolean) => {
      const target = dataRef.current.habits.find((h) => h.id === habitId);
      if (!target) return;
      mutate((prev) => ({
        ...prev,
        habits: prev.habits.map((h) => (h.id === habitId ? { ...h, archived } : h)),
      }));
      pushUndoNotice({
        title: archived ? 'Habit archived' : 'Habit restored',
        subtitle: target.title,
        onUndo: () => {
          mutate((prev) => ({
            ...prev,
            habits: prev.habits.map((h) => (h.id === habitId ? { ...h, archived: !archived } : h)),
          }));
        },
      });
    },
    [mutate, pushUndoNotice]
  );

  const updateHabit = useCallback(
    (
      habitId: string,
      patch: Partial<
        Pick<
          Habit,
          | 'title'
          | 'description'
          | 'category'
          | 'attributeKey'
          | 'xpReward'
          | 'targetDaysPerWeek'
          | 'trackingMode'
          | 'targetValue'
          | 'unit'
        >
      >
    ) => {
      mutate((prev) => ({
        ...prev,
        habits: prev.habits.map((h) => {
          if (h.id !== habitId) return h;
          const nextMode = patch.trackingMode ?? h.trackingMode ?? 'completion';
          const nextDescription =
            patch.description !== undefined
              ? patch.description.trim() || undefined
              : h.description;
          return {
            ...h,
            ...patch,
            title: patch.title !== undefined ? patch.title.trim() || h.title : h.title,
            description: nextDescription,
            xpReward:
              patch.xpReward !== undefined
                ? Math.max(5, Math.min(200, Math.round(patch.xpReward)))
                : h.xpReward,
            targetDaysPerWeek:
              patch.targetDaysPerWeek !== undefined
                ? Math.max(1, Math.min(7, Math.round(patch.targetDaysPerWeek)))
                : h.targetDaysPerWeek,
            trackingMode: nextMode,
            targetValue:
              nextMode === 'completion'
                ? undefined
                : Math.max(1, Number(patch.targetValue ?? h.targetValue) || 1),
            unit:
              nextMode === 'duration'
                ? 'min'
                : nextMode === 'quantity'
                  ? (patch.unit ?? h.unit)?.trim() || 'reps'
                  : undefined,
          };
        }),
      }));
    },
    [mutate]
  );

  const deleteHabit = useCallback(
    (habitId: string) => {
      mutate((prev) => ({
        ...prev,
        habits: prev.habits.filter((h) => h.id !== habitId),
        habitLogs: prev.habitLogs.filter((l) => l.habitId !== habitId),
      }));
    },
    [mutate]
  );

  // Goals
  const addGoal = useCallback(
    (input: {
      title: string;
      description: string;
      timeframe: GoalTimeframe;
      category: string;
      targetDate: string;
      milestones: string[];
    }) => {
      if (!input.title.trim()) return;
      const goal: Goal = {
        id: uid('goal'),
        title: input.title.trim(),
        description: input.description.trim(),
        timeframe: input.timeframe,
        category: input.category.trim() || 'Personal',
        targetDate: input.targetDate,
        progress: 0,
        milestones: input.milestones
          .map((m) => m.trim())
          .filter(Boolean)
          .map((title) => ({ id: uid('ms'), title, completed: false })),
        completed: false,
        paused: false,
        createdAt: new Date().toISOString(),
      };
      mutate((prev) => ({ ...prev, goals: [goal, ...prev.goals] }));
    },
    [mutate]
  );

  const toggleGoalMilestone = useCallback(
    (goalId: string, milestoneId: string) => {
      applyAndNotify((prev) => {
        const goal = prev.goals.find((g) => g.id === goalId);
        if (!goal) return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        let justCompleted = false;
        const milestones = goal.milestones.map((m) => {
          if (m.id !== milestoneId) return m;
          const nextCompleted = !m.completed;
          if (nextCompleted) justCompleted = true;
          return { ...m, completed: nextCompleted };
        });
        const doneCount = milestones.filter((m) => m.completed).length;
        const progress = milestones.length > 0 ? Math.round((doneCount / milestones.length) * 100) : goal.progress;
        const updated: EvolveDatabaseSnapshot = {
          ...prev,
          goals: prev.goals.map((g) =>
            g.id === goalId ? { ...g, milestones, progress } : g
          ),
        };
        if (!justCompleted) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `milestone_${milestoneId}`,
          idempotencyKey: `milestone:${goalId}:${milestoneId}`,
          sourceType: 'milestone',
          amount: FIXED_REWARD_XP.goalMilestone.xp,
          reason: `Milestone reached: ${goal.title}`,
          attributeKey: resolveActivityAttribute('milestone'),
          attributeDelta: FIXED_REWARD_XP.goalMilestone.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const toggleGoalComplete = useCallback(
    (goalId: string) => {
      applyAndNotify((prev) => {
        const goal = prev.goals.find((g) => g.id === goalId);
        if (!goal) return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        const completed = !goal.completed;
        const updated: EvolveDatabaseSnapshot = {
          ...prev,
          goals: prev.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  completed,
                  paused: false,
                  progress: completed ? 100 : g.progress === 100 ? 0 : g.progress,
                  completedAt: completed ? new Date().toISOString() : undefined,
                }
              : g
          ),
        };
        if (!completed) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const reward = calculateGoalCompletionXp(goal.timeframe);
        return applyXpEvent(updated, {
          sourceId: `goal_complete_${goalId}`,
          idempotencyKey: `goal:${goalId}`,
          sourceType: 'goal',
          amount: reward.xp,
          reason: `Goal completed: ${goal.title}`,
          attributeKey: resolveActivityAttribute('goal'),
          attributeDelta: reward.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const toggleGoalPause = useCallback(
    (goalId: string) => {
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => {
          if (g.id !== goalId) return g;
          const nextPaused = !g.paused;
          return { ...g, paused: nextPaused, status: nextPaused ? 'paused' : 'active' };
        }),
      }));
    },
    [mutate]
  );

  const setGoalStatus = useCallback(
    (goalId: string, status: GoalStatus) => {
      applyAndNotify((prev) => {
        const goal = prev.goals.find((g) => g.id === goalId);
        if (!goal) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const completed = status === 'completed';
        const paused = status === 'paused';
        const updated: EvolveDatabaseSnapshot = {
          ...prev,
          goals: prev.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  status,
                  completed,
                  paused,
                  progress: completed ? 100 : status === 'not_started' && g.milestones.length === 0 ? 0 : g.progress,
                  completedAt: completed ? new Date().toISOString() : undefined,
                }
              : g
          ),
        };
        if (!completed) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const reward = calculateGoalCompletionXp(goal.timeframe);
        return applyXpEvent(updated, {
          sourceId: `goal_complete_${goalId}`,
          idempotencyKey: `goal:${goalId}`,
          sourceType: 'goal',
          amount: reward.xp,
          reason: `Goal completed: ${goal.title}`,
          attributeKey: resolveActivityAttribute('goal'),
          attributeDelta: reward.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const archiveGoal = useCallback(
    (goalId: string, archived: boolean) => {
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => (g.id === goalId ? { ...g, archived } : g)),
      }));
    },
    [mutate]
  );

  const updateGoal = useCallback(
    (
      goalId: string,
      patch: Partial<Pick<Goal, 'title' | 'description' | 'timeframe' | 'category' | 'targetDate' | 'progress' | 'status'>>
    ) => {
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === goalId
            ? {
                ...g,
                ...patch,
                title: patch.title !== undefined ? patch.title.trim() || g.title : g.title,
                completed: patch.status !== undefined ? patch.status === 'completed' : g.completed,
                paused: patch.status !== undefined ? patch.status === 'paused' : g.paused,
                progress:
                  patch.progress !== undefined
                    ? Math.max(0, Math.min(100, Math.round(patch.progress)))
                    : g.progress,
              }
            : g
        ),
      }));
    },
    [mutate]
  );

  const addGoalMilestone = useCallback(
    (goalId: string, title: string) => {
      if (!title.trim()) return;
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => {
          if (g.id !== goalId) return g;
          const milestones = [...g.milestones, { id: uid('ms'), title: title.trim(), completed: false }];
          const done = milestones.filter((m) => m.completed).length;
          return {
            ...g,
            milestones,
            progress: Math.round((done / milestones.length) * 100),
          };
        }),
      }));
    },
    [mutate]
  );

  const deleteGoal = useCallback(
    (goalId: string) => {
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.filter((g) => g.id !== goalId),
        dailyPlanTasks: prev.dailyPlanTasks.map((t) =>
          t.goalId === goalId ? { ...t, goalId: undefined } : t
        ),
      }));
    },
    [mutate]
  );

  // Daily tasks & reviews
  const addDailyTask = useCallback(
    (
      title: string,
      timeBlock: string,
      date = getTodayDateString(),
      goalId?: string,
      category?: string,
      priority: TaskPriority = 'medium',
      deadline?: string
    ) => {
      if (!title.trim()) return;
      const task: DailyPlanTask = {
        id: uid('dt'),
        date,
        title: title.trim(),
        timeBlock: timeBlock.trim() || 'Focus Block',
        category: category?.trim() || 'General',
        priority,
        deadline: deadline?.trim() || undefined,
        completed: false,
        goalId,
        createdAt: new Date().toISOString(),
      };
      mutate((prev) => ({ ...prev, dailyPlanTasks: [task, ...prev.dailyPlanTasks] }));
    },
    [mutate]
  );

  const updateDailyTask = useCallback(
    (
      taskId: string,
      patch: Partial<Pick<DailyPlanTask, 'title' | 'timeBlock' | 'date' | 'category' | 'priority' | 'deadline' | 'goalId'>>
    ) => {
      mutate((prev) => ({
        ...prev,
        dailyPlanTasks: prev.dailyPlanTasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                ...patch,
                title: patch.title !== undefined ? patch.title.trim() || t.title : t.title,
              }
            : t
        ),
      }));
    },
    [mutate]
  );

  const moveTaskToDate = useCallback(
    (taskId: string, newDate: string) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate)) return;
      mutate((prev) => ({
        ...prev,
        dailyPlanTasks: prev.dailyPlanTasks.map((t) =>
          t.id === taskId ? { ...t, date: newDate } : t
        ),
      }));
    },
    [mutate]
  );

  const toggleDailyTask = useCallback(
    (taskId: string) => {
      applyAndNotify((prev) => {
        const task = prev.dailyPlanTasks.find((t) => t.id === taskId);
        if (!task) return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        const completed = !task.completed;
        const updated = {
          ...prev,
          dailyPlanTasks: prev.dailyPlanTasks.map((t) =>
            t.id === taskId ? { ...t, completed } : t
          ),
        };
        if (!completed) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `daily_task_${taskId}`,
          idempotencyKey: `planner:${taskId}`,
          sourceType: 'planner',
          amount: FIXED_REWARD_XP.dailyTask.xp,
          reason: `Planner task: ${task.title}`,
          attributeKey: resolveActivityAttribute('planner'),
          attributeDelta: FIXED_REWARD_XP.dailyTask.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const deleteDailyTask = useCallback(
    (taskId: string) => {
      mutate((prev) => ({
        ...prev,
        dailyPlanTasks: prev.dailyPlanTasks.filter((t) => t.id !== taskId),
      }));
    },
    [mutate]
  );

  const addWeeklyReview = useCallback(
    (input: Omit<WeeklyReview, 'id' | 'createdAt'>) => {
      const review: WeeklyReview = {
        ...input,
        id: uid('wr'),
        createdAt: new Date().toISOString(),
      };
      applyAndNotify((prev) => {
        const updated = { ...prev, weeklyReviews: [review, ...prev.weeklyReviews] };
        return applyXpEvent(updated, {
          sourceId: `weekly_review_${review.id}`,
          idempotencyKey: `weekly_review:${review.id}`,
          sourceType: 'journal',
          amount: FIXED_REWARD_XP.weeklyReview.xp,
          reason: `Weekly review: ${review.weekStartDate}`,
          attributeKey: resolveActivityAttribute('journal'),
          attributeDelta: FIXED_REWARD_XP.weeklyReview.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const deleteWeeklyReview = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        weeklyReviews: prev.weeklyReviews.filter((r) => r.id !== id),
      }));
    },
    [mutate]
  );

  // Missions / Quests
  const addMission = useCallback(
    (input: {
      title: string;
      description: string;
      type: MissionType;
      category: string;
      difficulty: MissionDifficulty;
      attributeKey: AttributeKey;
      deadline: string;
      xpReward?: number;
    }) => {
      if (!input.title.trim()) return;
      const mission: Mission = {
        id: uid('ms'),
        title: input.title.trim(),
        description: input.description.trim(),
        type: input.type,
        category: input.category.trim() || 'General',
        difficulty: input.difficulty,
        xpReward: input.xpReward ?? DIFFICULTY_XP[input.difficulty],
        attributeKey: input.attributeKey,
        deadline: input.deadline,
        completed: false,
        skipped: false,
        createdAt: new Date().toISOString(),
      };
      mutate((prev) => ({ ...prev, missions: [mission, ...prev.missions] }));
    },
    [mutate]
  );

  const updateMission = useCallback(
    (
      missionId: string,
      patch: Partial<
        Pick<
          Mission,
          'title' | 'description' | 'type' | 'category' | 'difficulty' | 'attributeKey' | 'deadline' | 'xpReward'
        >
      >
    ) => {
      mutate((prev) => ({
        ...prev,
        missions: prev.missions.map((m) => {
          if (m.id !== missionId) return m;
          const nextDifficulty = patch.difficulty ?? m.difficulty;
          return {
            ...m,
            ...patch,
            title: patch.title !== undefined ? patch.title.trim() || m.title : m.title,
            difficulty: nextDifficulty,
            xpReward:
              patch.xpReward !== undefined
                ? patch.xpReward
                : patch.difficulty
                  ? DIFFICULTY_XP[nextDifficulty]
                  : m.xpReward,
          };
        }),
      }));
    },
    [mutate]
  );

  const completeMission = useCallback(
    (missionId: string) => {
      applyAndNotify((prev) => {
        const mission = prev.missions.find((m) => m.id === missionId);
        if (!mission || mission.completed) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const updated = {
          ...prev,
          missions: prev.missions.map((m) =>
            m.id === missionId
              ? { ...m, completed: true, skipped: false, completedAt: new Date().toISOString() }
              : m
          ),
        };
        return applyXpEvent(updated, {
          sourceId: `mission_${missionId}`,
          idempotencyKey: `mission:${missionId}`,
          sourceType: 'mission',
          amount: mission.xpReward,
          reason: `Quest completed: ${mission.title}`,
          attributeKey: resolveActivityAttribute('mission', { explicit: mission.attributeKey }),
          attributeDelta: calculateMissionAttributeDelta(mission.xpReward),
        });
      });
    },
    [applyAndNotify]
  );

  const skipMission = useCallback(
    (missionId: string) => {
      mutate((prev) => ({
        ...prev,
        missions: prev.missions.map((m) =>
          m.id === missionId ? { ...m, skipped: true } : m
        ),
      }));
    },
    [mutate]
  );

  const reopenMission = useCallback(
    (missionId: string) => {
      mutate((prev) => ({
        ...prev,
        missions: prev.missions.map((m) =>
          m.id === missionId ? { ...m, skipped: false } : m
        ),
      }));
    },
    [mutate]
  );

  const deleteMission = useCallback(
    (missionId: string) => {
      mutate((prev) => ({ ...prev, missions: prev.missions.filter((m) => m.id !== missionId) }));
    },
    [mutate]
  );

  // Learning
  const addStudySession = useCallback(
    (input: Omit<StudySession, 'id' | 'createdAt'>) => {
      if (!input.subject.trim()) return;
      const item: StudySession = {
        ...input,
        id: uid('st'),
        createdAt: new Date().toISOString(),
      };
      const reward = calculateStudySessionXp(input.durationMinutes);
      applyAndNotify((prev) =>
        applyXpEvent(
          { ...prev, studySessions: [item, ...prev.studySessions] },
          {
            sourceId: `study_${item.id}`,
            idempotencyKey: `study:${item.id}`,
            sourceType: 'study',
            amount: reward.xp,
            reason: `Study: ${item.subject} (${item.durationMinutes}m)`,
            attributeKey: resolveActivityAttribute('study'),
            attributeDelta: reward.attributeDelta,
            localDate: input.date,
          }
        )
      );
    },
    [applyAndNotify]
  );

  const addReadingItem = useCallback(
    (input: Omit<ReadingItem, 'id' | 'updatedAt'>) => {
      if (!input.title.trim()) return;
      const item: ReadingItem = {
        ...input,
        id: uid('rd'),
        updatedAt: new Date().toISOString(),
      };
      mutate((prev) => ({ ...prev, readingItems: [item, ...prev.readingItems] }));
    },
    [mutate]
  );

  const updateReadingProgress = useCallback(
    (id: string, currentPage: number) => {
      applyAndNotify((prev) => {
        const target = prev.readingItems.find((r) => r.id === id);
        if (!target) return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        const clamped = Math.max(0, Math.min(target.totalPages, currentPage));
        const status: ReadingItem['status'] =
          clamped >= target.totalPages ? 'completed' : clamped > 0 ? 'reading' : 'queued';
        const updated = {
          ...prev,
          readingItems: prev.readingItems.map((r) =>
            r.id === id
              ? { ...r, currentPage: clamped, status, updatedAt: new Date().toISOString() }
              : r
          ),
        };
        if (status !== 'completed') {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `reading_done_${id}`,
          idempotencyKey: `reading:${id}`,
          sourceType: 'reading',
          amount: FIXED_REWARD_XP.readingCompleted.xp,
          reason: `Finished reading: ${target.title}`,
          attributeKey: resolveActivityAttribute('reading'),
          attributeDelta: FIXED_REWARD_XP.readingCompleted.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const addKnowledgeNote = useCallback(
    (input: Omit<KnowledgeNote, 'id' | 'createdAt' | 'updatedAt'>) => {
      if (!input.title.trim()) return;
      const now = new Date().toISOString();
      const note: KnowledgeNote = { ...input, id: uid('kn'), createdAt: now, updatedAt: now };
      mutate((prev) => ({ ...prev, knowledgeNotes: [note, ...prev.knowledgeNotes] }));
    },
    [mutate]
  );

  const addLearningSubject = useCallback(
    (subject: string) => {
      const clean = subject.trim();
      if (!clean) return;
      mutate((prev) => {
        const existing = prev.learningSubjects ?? [];
        if (existing.some((s) => s.toLowerCase() === clean.toLowerCase())) return prev;
        return { ...prev, learningSubjects: [...existing, clean] };
      });
    },
    [mutate]
  );

  const deleteLearningSubject = useCallback(
    (subject: string) => {
      mutate((prev) => ({
        ...prev,
        learningSubjects: (prev.learningSubjects ?? []).filter((s) => s !== subject),
      }));
    },
    [mutate]
  );

  const addLearningObjective = useCallback(
    (input: {
      title: string;
      subject: string;
      notes?: string;
      targetDate?: string;
      milestones: string[];
    }) => {
      if (!input.title.trim()) return;
      const obj: LearningObjective = {
        id: uid('lo'),
        title: input.title.trim(),
        subject: input.subject.trim() || 'General',
        notes: input.notes?.trim() || undefined,
        targetDate: input.targetDate?.trim() || undefined,
        milestones: input.milestones
          .map((m) => m.trim())
          .filter(Boolean)
          .map((title) => ({ id: uid('lm'), title, completed: false })),
        progress: 0,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      mutate((prev) => ({
        ...prev,
        learningObjectives: [obj, ...(prev.learningObjectives ?? [])],
      }));
    },
    [mutate]
  );

  const toggleLearningMilestone = useCallback(
    (objectiveId: string, milestoneId: string) => {
      applyAndNotify((prev) => {
        const objectives = prev.learningObjectives ?? [];
        const obj = objectives.find((o) => o.id === objectiveId);
        if (!obj) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        let justCompleted = false;
        let msTitle = '';
        const milestones = obj.milestones.map((m) => {
          if (m.id !== milestoneId) return m;
          const nextCompleted = !m.completed;
          if (nextCompleted) {
            justCompleted = true;
            msTitle = m.title;
          }
          return { ...m, completed: nextCompleted };
        });
        const doneCount = milestones.filter((m) => m.completed).length;
        const progress =
          milestones.length > 0 ? Math.round((doneCount / milestones.length) * 100) : obj.progress;
        const completed = milestones.length > 0 && doneCount === milestones.length;
        const updated: EvolveDatabaseSnapshot = {
          ...prev,
          learningObjectives: objectives.map((o) =>
            o.id === objectiveId ? { ...o, milestones, progress, completed } : o
          ),
        };
        if (!justCompleted) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `learning_ms_${milestoneId}`,
          idempotencyKey: `learning_ms:${objectiveId}:${milestoneId}`,
          sourceType: 'study',
          amount: FIXED_REWARD_XP.learningMilestone.xp,
          reason: `Learning milestone: ${msTitle || obj.title}`,
          attributeKey: resolveActivityAttribute('study'),
          attributeDelta: FIXED_REWARD_XP.learningMilestone.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const deleteLearningObjective = useCallback(
    (objectiveId: string) => {
      mutate((prev) => ({
        ...prev,
        learningObjectives: (prev.learningObjectives ?? []).filter((o) => o.id !== objectiveId),
      }));
    },
    [mutate]
  );

  const updateStudySession = useCallback(
    (
      id: string,
      patch: Partial<Pick<StudySession, 'subject' | 'topic' | 'durationMinutes' | 'notes' | 'date'>>
    ) => {
      mutate((prev) => ({
        ...prev,
        studySessions: prev.studySessions.map((s) =>
          s.id === id
            ? {
                ...s,
                ...patch,
                durationMinutes:
                  patch.durationMinutes !== undefined
                    ? Math.max(5, patch.durationMinutes)
                    : s.durationMinutes,
              }
            : s
        ),
      }));
    },
    [mutate]
  );

  const deleteStudySession = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        studySessions: prev.studySessions.filter((s) => s.id !== id),
      }));
    },
    [mutate]
  );

  const deleteReadingItem = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        readingItems: prev.readingItems.filter((r) => r.id !== id),
      }));
    },
    [mutate]
  );

  const updateKnowledgeNote = useCallback(
    (id: string, patch: Partial<Pick<KnowledgeNote, 'title' | 'tag' | 'content'>>) => {
      mutate((prev) => ({
        ...prev,
        knowledgeNotes: prev.knowledgeNotes.map((n) =>
          n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
        ),
      }));
    },
    [mutate]
  );

  const deleteKnowledgeNote = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        knowledgeNotes: prev.knowledgeNotes.filter((n) => n.id !== id),
      }));
    },
    [mutate]
  );

  // Fitness
  const addWorkout = useCallback(
    (input: Omit<WorkoutLog, 'id' | 'createdAt'>) => {
      if (!input.title.trim()) return;
      const item: WorkoutLog = { ...input, id: uid('wk'), createdAt: new Date().toISOString() };
      const reward = calculateWorkoutXp(input.intensity);
      applyAndNotify((prev) =>
        applyXpEvent(
          { ...prev, workouts: [item, ...prev.workouts] },
          {
            sourceId: `workout_${item.id}`,
            idempotencyKey: `workout:${item.id}`,
            sourceType: 'workout',
            amount: reward.xp,
            reason: `Workout: ${item.title}`,
            attributeKey: resolveActivityAttribute('workout'),
            attributeDelta: reward.attributeDelta,
            localDate: input.date,
          }
        )
      );
    },
    [applyAndNotify]
  );

  const deleteWorkout = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        workouts: prev.workouts.filter((w) => w.id !== id),
      }));
    },
    [mutate]
  );

  const savePhysicalDailyLog = useCallback(
    (input: Omit<PhysicalDailyLog, 'id'>) => {
      const log: PhysicalDailyLog = { ...input, id: input.date };
      mutate((prev) => ({
        ...prev,
        physicalLogs: [log, ...prev.physicalLogs.filter((l) => l.id !== log.id)],
      }));
    },
    [mutate]
  );

  // Skills
  const addSkill = useCallback(
    (input: Omit<SkillItem, 'id' | 'createdAt'>) => {
      if (!input.name.trim()) return;
      const skill: SkillItem = { ...input, id: uid('sk'), createdAt: new Date().toISOString() };
      mutate((prev) => ({ ...prev, skills: [skill, ...prev.skills] }));
    },
    [mutate]
  );

  const updateSkill = useCallback(
    (
      skillId: string,
      patch: Partial<Pick<SkillItem, 'name' | 'category' | 'proficiencyLevel' | 'learningGoal' | 'notes'>>
    ) => {
      mutate((prev) => ({
        ...prev,
        skills: prev.skills.map((s) =>
          s.id === skillId
            ? {
                ...s,
                ...patch,
                name: patch.name !== undefined ? patch.name.trim() || s.name : s.name,
              }
            : s
        ),
      }));
    },
    [mutate]
  );

  const deleteSkill = useCallback(
    (skillId: string) => {
      mutate((prev) => ({
        ...prev,
        skills: prev.skills.filter((s) => s.id !== skillId),
      }));
    },
    [mutate]
  );

  const logSkillPractice = useCallback(
    (skillId: string, minutes: number) => {
      const safe = Math.max(5, Math.round(minutes));
      // 5-second bucket prevents accidental double-tap spam while allowing intentional separate logs
      const bucket = Math.floor(Date.now() / 5000);
      const idempKey = `skill:${skillId}:${safe}:${bucket}`;
      applyAndNotify((prev) => {
        const skill = prev.skills.find((s) => s.id === skillId);
        if (!skill) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const alreadyLogged = prev.xpEvents.some((e) => e.idempotencyKey === idempKey);
        if (alreadyLogged) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const updated = {
          ...prev,
          skills: prev.skills.map((s) =>
            s.id === skillId ? { ...s, practiceMinutes: s.practiceMinutes + safe } : s
          ),
        };
        const reward = calculateSkillPracticeXp(safe);
        return applyXpEvent(updated, {
          sourceId: idempKey,
          idempotencyKey: idempKey,
          sourceType: 'skill',
          amount: reward.xp,
          reason: `Skill practice: ${skill.name} (${safe}m)`,
          attributeKey: resolveActivityAttribute('skill'),
          attributeDelta: reward.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const toggleSkillMilestone = useCallback(
    (skillId: string, milestoneId: string) => {
      applyAndNotify((prev) => {
        const skill = prev.skills.find((s) => s.id === skillId);
        if (!skill) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        let justCompleted = false;
        let msTitle = '';
        const roadmap = skill.roadmap.map((m) => {
          if (m.id !== milestoneId) return m;
          const nextCompleted = !m.completed;
          if (nextCompleted) {
            justCompleted = true;
            msTitle = m.title;
          }
          return { ...m, completed: nextCompleted };
        });
        const updated: EvolveDatabaseSnapshot = {
          ...prev,
          skills: prev.skills.map((s) => (s.id === skillId ? { ...s, roadmap } : s)),
        };
        if (!justCompleted) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `skill_ms_${milestoneId}`,
          idempotencyKey: `skill_ms:${skillId}:${milestoneId}`,
          sourceType: 'skill',
          amount: FIXED_REWARD_XP.skillMilestone.xp,
          reason: `Skill milestone: ${skill.name} — ${msTitle}`,
          attributeKey: resolveActivityAttribute('skill'),
          attributeDelta: FIXED_REWARD_XP.skillMilestone.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const addSkillProject = useCallback(
    (skillId: string, projectName: string) => {
      if (!projectName.trim()) return;
      mutate((prev) => ({
        ...prev,
        skills: prev.skills.map((s) =>
          s.id === skillId ? { ...s, projects: [...s.projects, projectName.trim()] } : s
        ),
      }));
    },
    [mutate]
  );

  // Finance
  const addFinanceEntry = useCallback(
    (input: Omit<FinanceEntry, 'id' | 'createdAt'>) => {
      const entry: FinanceEntry = { ...input, id: uid('fn'), createdAt: new Date().toISOString() };
      mutate((prev) => ({ ...prev, financeEntries: [entry, ...prev.financeEntries] }));
    },
    [mutate]
  );

  const updateFinanceEntry = useCallback(
    (
      id: string,
      patch: Partial<Pick<FinanceEntry, 'type' | 'amount' | 'category' | 'note' | 'date'>>
    ) => {
      mutate((prev) => ({
        ...prev,
        financeEntries: prev.financeEntries.map((f) =>
          f.id === id
            ? {
                ...f,
                ...patch,
                amount: patch.amount !== undefined ? Math.max(0.01, patch.amount) : f.amount,
              }
            : f
        ),
      }));
    },
    [mutate]
  );

  const deleteFinanceEntry = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        financeEntries: prev.financeEntries.filter((f) => f.id !== id),
      }));
    },
    [mutate]
  );

  const addSavingsGoal = useCallback(
    (input: Omit<SavingsGoal, 'id' | 'createdAt'>) => {
      if (!input.title.trim()) return;
      const goal: SavingsGoal = { ...input, id: uid('sg'), createdAt: new Date().toISOString() };
      mutate((prev) => ({ ...prev, savingsGoals: [goal, ...prev.savingsGoals] }));
    },
    [mutate]
  );

  const updateSavingsGoal = useCallback(
    (
      id: string,
      currentAmount: number,
      patch?: Partial<Pick<SavingsGoal, 'title' | 'targetAmount' | 'deadline'>>
    ) => {
      mutate((prev) => ({
        ...prev,
        savingsGoals: prev.savingsGoals.map((g) =>
          g.id === id
            ? { ...g, ...patch, currentAmount: Math.max(0, currentAmount) }
            : g
        ),
      }));
    },
    [mutate]
  );

  const deleteSavingsGoal = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        savingsGoals: prev.savingsGoals.filter((g) => g.id !== id),
      }));
    },
    [mutate]
  );

  const addBusinessIdea = useCallback(
    (input: Omit<BusinessIdea, 'id' | 'createdAt'>) => {
      if (!input.title.trim()) return;
      const idea: BusinessIdea = { ...input, id: uid('bi'), createdAt: new Date().toISOString() };
      mutate((prev) => ({ ...prev, businessIdeas: [idea, ...prev.businessIdeas] }));
    },
    [mutate]
  );

  const updateBusinessIdeaStatus = useCallback(
    (id: string, status: BusinessIdea['status']) => {
      mutate((prev) => ({
        ...prev,
        businessIdeas: prev.businessIdeas.map((b) => (b.id === id ? { ...b, status } : b)),
      }));
    },
    [mutate]
  );

  const deleteBusinessIdea = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        businessIdeas: prev.businessIdeas.filter((b) => b.id !== id),
      }));
    },
    [mutate]
  );

  // Mental & Social
  const addJournalEntry = useCallback(
    (input: Omit<JournalEntry, 'id' | 'createdAt'>) => {
      const entry: JournalEntry = { ...input, id: uid('jr'), createdAt: new Date().toISOString() };
      applyAndNotify((prev) =>
        applyXpEvent(
          { ...prev, journalEntries: [entry, ...prev.journalEntries] },
          {
            sourceId: `journal_${entry.id}`,
            idempotencyKey: `journal:${entry.id}`,
            sourceType: 'journal',
            amount: FIXED_REWARD_XP.journalEntry.xp,
            reason: `Reflection entry: ${entry.date}`,
            attributeKey: resolveActivityAttribute('journal'),
            attributeDelta: FIXED_REWARD_XP.journalEntry.attributeDelta,
            localDate: entry.date,
          }
        )
      );
    },
    [applyAndNotify]
  );

  const updateJournalEntry = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          JournalEntry,
          'mood' | 'reflection' | 'gratitude' | 'communicationPractice' | 'confidenceExercise'
        >
      >
    ) => {
      mutate((prev) => ({
        ...prev,
        journalEntries: prev.journalEntries.map((j) => (j.id === id ? { ...j, ...patch } : j)),
      }));
    },
    [mutate]
  );

  const deleteJournalEntry = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        journalEntries: prev.journalEntries.filter((j) => j.id !== id),
      }));
    },
    [mutate]
  );

  const addPersonalChallenge = useCallback(
    (input: Omit<PersonalChallenge, 'id' | 'createdAt' | 'completedDays' | 'completed'>) => {
      if (!input.title.trim()) return;
      const item: PersonalChallenge = {
        ...input,
        id: uid('ch'),
        completedDays: 0,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      mutate((prev) => ({ ...prev, personalChallenges: [item, ...prev.personalChallenges] }));
    },
    [mutate]
  );

  const advanceChallengeDay = useCallback(
    (id: string) => {
      applyAndNotify((prev) => {
        const ch = prev.personalChallenges.find((c) => c.id === id);
        if (!ch || ch.completed) {
          return { next: prev, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        const nextDays = Math.min(ch.durationDays, ch.completedDays + 1);
        const completed = nextDays >= ch.durationDays;
        const updated = {
          ...prev,
          personalChallenges: prev.personalChallenges.map((c) =>
            c.id === id ? { ...c, completedDays: nextDays, completed } : c
          ),
        };
        if (!completed) {
          return { next: updated, awarded: false, leveledUp: false, newlyUnlockedAchievements: [] };
        }
        return applyXpEvent(updated, {
          sourceId: `challenge_done_${id}`,
          idempotencyKey: `challenge:${id}`,
          sourceType: 'challenge',
          amount: FIXED_REWARD_XP.challengeCompleted.xp,
          reason: `Challenge completed: ${ch.title}`,
          attributeKey: resolveActivityAttribute('challenge', { challengeArea: ch.area }),
          attributeDelta: FIXED_REWARD_XP.challengeCompleted.attributeDelta,
        });
      });
    },
    [applyAndNotify]
  );

  const deletePersonalChallenge = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        personalChallenges: prev.personalChallenges.filter((c) => c.id !== id),
      }));
    },
    [mutate]
  );

  // Export / preview / atomic validated Restore / Reset
  const exportSnapshotJson = useCallback(() => {
    return JSON.stringify({ ...dataRef.current, exportedAt: new Date().toISOString() }, null, 2);
  }, []);

  const previewBackupJson = useCallback((jsonText: string): BackupPreview => {
    return parseAndValidateBackup(jsonText);
  }, []);

  const restoreValidatedSnapshot = useCallback(
    async (snapshot: EvolveDatabaseSnapshot) => {
      clearPendingSaveTimer();
      await writeQueueRef.current.waitForIdle();
      const committed = await restoreSnapshotAtomically(snapshot);
      saveRevisionRef.current += 1;
      autoWriteBlockedRef.current = false;
      hasLoadedRef.current = true;
      isDirtyRef.current = false;
      dataRef.current = committed;
      setData(committed);
      setStorageStatus('saved');
      setStorageError(null);
    },
    [clearPendingSaveTimer]
  );

  const importSnapshotJson = useCallback(
    async (jsonText: string) => {
      const { snapshot } = parseAndValidateBackup(jsonText);
      await restoreValidatedSnapshot(snapshot);
    },
    [restoreValidatedSnapshot]
  );

  const resetAllData = useCallback(async () => {
    clearPendingSaveTimer();
    await writeQueueRef.current.waitForIdle();
    const fresh = await resetIndexedDB();
    saveRevisionRef.current += 1;
    autoWriteBlockedRef.current = false;
    hasLoadedRef.current = true;
    isDirtyRef.current = false;
    dataRef.current = fresh;
    setData(fresh);
    setStorageStatus('saved');
    setStorageError(null);
  }, [clearPendingSaveTimer]);

  const useStreakFreeze = useCallback(
    (targetDate = getTodayDateString()): boolean => {
      const current = dataRef.current;
      const result = activateStreakFreeze(current.streakFreeze, targetDate);
      if (!result.activated) return false;
      triggerLightHaptic(18);
      const next: EvolveDatabaseSnapshot = {
        ...current,
        streakFreeze: result.nextState,
      };
      isDirtyRef.current = true;
      dataRef.current = next;
      setData(next);
      const updatedStreak = computeStreak(collectActiveDates(next), result.nextState.frozenDates);
      showNotice({
        id: `freeze_use_${targetDate}_${Date.now()}`,
        kind: 'streak_freeze',
        title: `Streak Freeze active for ${targetDate}`,
        subtitle: `${updatedStreak}-day streak protected · ${result.nextState.available} remaining`,
      });
      return true;
    },
    [showNotice]
  );

  const toggleStreakFreezeAutoProtect = useCallback(() => {
    mutate((prev) => ({
      ...prev,
      streakFreeze: toggleStreakFreezeAutoArm(prev.streakFreeze),
    }));
  }, [mutate]);

  const totalXp = useMemo(
    () => Math.max(0, data.xpEvents.reduce((sum, e) => sum + e.amount, 0)),
    [data.xpEvents]
  );

  const todayStr = getTodayDateString();
  const dailyProgress = useMemo(
    () => getDailyProgressionSummary(data.xpEvents, data.preferences.dailyXpTarget, todayStr),
    [data.xpEvents, data.preferences.dailyXpTarget, todayStr]
  );
  const todayXp = dailyProgress.earnedToday;

  const activeDates = useMemo(() => collectActiveDates(data), [data]);

  const habitLogsCount = useMemo(
    () => data.habitLogs.filter((l) => l.completed).length,
    [data.habitLogs]
  );

  const streakFreeze = useMemo(
    () => data.streakFreeze ?? getDefaultStreakFreezeState(),
    [data.streakFreeze]
  );

  const streakProtection = useMemo(
    () => getStreakProtectionStatus(activeDates, streakFreeze, { totalXp, habitLogsCount }),
    [activeDates, streakFreeze, totalXp, habitLogsCount]
  );

  const streak = streakProtection.currentStreak;

  const levelInfo = useMemo(() => getLevelInfo(totalXp), [totalXp]);

  const achievements = useMemo(
    () =>
      evaluateAchievements({
        totalXp,
        level: levelInfo.level,
        streak,
        completedMissions: data.missions.filter((m) => m.completed).length,
        completedGoals: data.goals.filter((g) => g.completed).length,
        habitLogsCount: data.habitLogs.filter((l) => l.completed).length,
        journalCount: data.journalEntries.length,
      }),
    [totalXp, levelInfo.level, streak, data.missions, data.goals, data.habitLogs, data.journalEntries]
  );

  const achievementCollection = useMemo(() => getAchievementCollection(data), [data]);
  const progressionHistory = useMemo(() => buildProgressionHistory(data), [data]);

  const value: EvolveContextValue = {
    data,
    isLoading,
    storageStatus,
    storageError,
    retryLoadFromStorage: performLoad,
    retrySaveToStorage,
    totalXp,
    todayXp,
    streak,
    streakFreeze,
    streakProtection,
    useStreakFreeze,
    toggleStreakFreezeAutoProtect,
    levelInfo,
    dailyProgress,
    achievements,
    achievementCollection,
    progressionHistory,
    progressionNotice,
    dismissProgressionNotice,
    undoNotice,
    dismissUndoNotice,
    triggerUndoNotice,
    habitCelebrationKey,
    lastCelebratedHabitId,
    awardXp,
    recordXpCorrection,
    adjustAttributeManually,
    updatePreferences,
    completeOnboarding,
    addHabit,
    updateHabit,
    toggleHabitToday,
    markHabitSkipped,
    logHabitProgress,
    reduceHabitTarget,
    archiveHabit,
    deleteHabit,
    addGoal,
    updateGoal,
    addGoalMilestone,
    toggleGoalMilestone,
    toggleGoalComplete,
    toggleGoalPause,
    setGoalStatus,
    archiveGoal,
    deleteGoal,
    addDailyTask,
    updateDailyTask,
    moveTaskToDate,
    toggleDailyTask,
    deleteDailyTask,
    addWeeklyReview,
    deleteWeeklyReview,
    addMission,
    updateMission,
    completeMission,
    skipMission,
    reopenMission,
    deleteMission,
    addLearningSubject,
    deleteLearningSubject,
    addLearningObjective,
    toggleLearningMilestone,
    deleteLearningObjective,
    addStudySession,
    updateStudySession,
    deleteStudySession,
    addReadingItem,
    updateReadingProgress,
    deleteReadingItem,
    addKnowledgeNote,
    updateKnowledgeNote,
    deleteKnowledgeNote,
    addWorkout,
    deleteWorkout,
    savePhysicalDailyLog,
    addSkill,
    updateSkill,
    deleteSkill,
    logSkillPractice,
    toggleSkillMilestone,
    addSkillProject,
    addFinanceEntry,
    updateFinanceEntry,
    deleteFinanceEntry,
    addSavingsGoal,
    updateSavingsGoal,
    deleteSavingsGoal,
    addBusinessIdea,
    updateBusinessIdeaStatus,
    deleteBusinessIdea,
    addJournalEntry,
    updateJournalEntry,
    deleteJournalEntry,
    addPersonalChallenge,
    advanceChallengeDay,
    deletePersonalChallenge,
    exportSnapshotJson,
    previewBackupJson,
    restoreValidatedSnapshot,
    importSnapshotJson,
    resetAllData,
  };

  return <EvolveContext.Provider value={value}>{children}</EvolveContext.Provider>;
};

export function useEvolve() {
  const ctx = useContext(EvolveContext);
  if (!ctx) throw new Error('useEvolve must be used inside EvolveProvider');
  return ctx;
}
