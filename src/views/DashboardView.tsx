import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, Check, CheckSquare, Flame, Snowflake, Sparkles, Trophy, X } from 'lucide-react';
import {
  FloatingActionButton,
  LevelBadge,
  ProfileAvatar,
  ProgressRing,
  StatCard,
  XPProgressBar,
} from '../components/DesignSystem';
import { Button, EmptyState, Modal, ProgressBar, SectionHeader, Surface } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { MEDIA_ASSETS } from '../data/docsContent';
import { NAV_META } from '../data/navConfig';
import {
  AETHERIA_UPDATED_EVENT,
  computeAetherResonance,
  getEquippedCosmetics,
  loadAetheriaProgress,
} from '../engine/aetheriaEngine';
import {
  computeConsistencyInsights,
  computeDailyActionProgress,
  computeDailyTriadStatus,
} from '../engine/consistencyEngine';
import { computeWeeklyReviewSummary } from '../engine/engagementEngine';
import { getAttributeName, getPastDateString, getTodayDateString } from '../engine/progression';
import { getXpEventLocalDate } from '../engine/xpEngine';
import {
  dismissBackupReminder,
  getPinnedModules,
  shouldShowBackupReminder,
} from '../utils/localPreferences';
import { triggerLightHaptic } from '../platform/nativeBridge';
import { playHabitCompleteChime } from '../utils/soundEffects';
import type { NavSection } from '../types/evolve';

export const DashboardView: React.FC<{ onNavigate: (section: NavSection) => void }> = ({
  onNavigate,
}) => {
  const {
    data,
    levelInfo,
    totalXp,
    todayXp,
    dailyProgress,
    streak,
    streakProtection,
    useStreakFreeze,
    achievementCollection,
    habitCelebrationKey,
    toggleHabitToday,
    toggleDailyTask,
    completeMission,
    awardXp,
    addJournalEntry,
  } = useEvolve();

  const xpBadgePulseClass =
    habitCelebrationKey > 0
      ? habitCelebrationKey % 2 === 0
        ? 'oyl-celebrate-badge-a'
        : 'oyl-celebrate-badge-b'
      : '';

  const streakCardPulseClass =
    habitCelebrationKey > 0
      ? habitCelebrationKey % 2 === 0
        ? 'oyl-celebrate-card-a'
        : 'oyl-celebrate-card-b'
      : '';

  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [backupReminderDismissed, setBackupReminderDismissed] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);
  const [aetheriaProgress, setAetheriaProgress] = useState(() => loadAetheriaProgress());

  useEffect(() => {
    const sync = () => setAetheriaProgress(loadAetheriaProgress());
    window.addEventListener(AETHERIA_UPDATED_EVENT, sync);
    return () => window.removeEventListener(AETHERIA_UPDATED_EVENT, sync);
  }, []);

  const cosmetics = useMemo(() => getEquippedCosmetics(aetheriaProgress), [aetheriaProgress]);

  const activeDaysCount = useMemo(() => {
    const dates = new Set<string>();
    for (const l of data.habitLogs) if (l.completed) dates.add(l.date);
    for (const e of data.xpEvents) if (e.amount > 0) dates.add(getXpEventLocalDate(e));
    return dates.size;
  }, [data.habitLogs, data.xpEvents]);
  const hasMeaningfulProgress = totalXp >= 150 || activeDaysCount >= 2;
  const showBackupReminder =
    !backupReminderDismissed && shouldShowBackupReminder(hasMeaningfulProgress);

  const today = getTodayDateString();
  const activeHabits = data.habits.filter((h) => !h.archived);
  const completedTodayIds = new Set(
    data.habitLogs.filter((l) => l.date === today && l.completed).map((l) => l.habitId)
  );
  const completedActiveHabitsToday = activeHabits.filter((h) => completedTodayIds.has(h.id)).length;

  const frozenDateSet = new Set(streakProtection.frozenDates);
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const dateStr = getPastDateString(6 - i);
    const parsed = new Date(`${dateStr}T00:00:00`);
    const dayLabel = Number.isNaN(parsed.getTime())
      ? dateStr.slice(8)
      : ['S', 'M', 'T', 'W', 'T', 'F', 'S'][parsed.getDay()];
    const hasCompletion =
      data.habitLogs.some((l) => l.date === dateStr && l.completed) ||
      data.xpEvents.some((e) => getXpEventLocalDate(e) === dateStr);
    const isFrozen = !hasCompletion && frozenDateSet.has(dateStr);
    return { dateStr, dayLabel, hasCompletion, isFrozen, isToday: dateStr === today };
  });

  const sortedHabits = [...activeHabits].sort(
    (a, b) => Number(completedTodayIds.has(a.id)) - Number(completedTodayIds.has(b.id))
  );

  const todayTasks = data.dailyPlanTasks.filter((t) => t.date === today);
  const completedTodayTasks = todayTasks.filter((t) => t.completed).length;

  const scheduledTodayCount = activeHabits.length + todayTasks.length;
  const completedTodayCount = completedActiveHabitsToday + completedTodayTasks;

  const heroPercent =
    scheduledTodayCount > 0
      ? Math.min(100, Math.round((completedTodayCount / scheduledTodayCount) * 100))
      : dailyProgress.progressPercent;

  const heroSubtitle =
    scheduledTodayCount > 0
      ? `${completedTodayCount} of ${scheduledTodayCount} daily habits & tasks done`
      : dailyProgress.remainingXp > 0
        ? `${dailyProgress.remainingXp} XP to today’s optional target`
        : 'Today’s XP target reached';

  const openMissions = data.missions.filter((m) => !m.completed && !m.skipped);
  const activeGoals = data.goals.filter((g) => !g.archived && !g.completed && !g.paused);
  const unlockedAchievements = achievementCollection.filter((a) => a.unlocked);

  const consistencyInsights = useMemo(() => computeConsistencyInsights(data), [data]);
  const weeklySummary = useMemo(() => computeWeeklyReviewSummary(data, today), [data, today]);
  const reflectedToday = data.journalEntries.some((j) => j.date === today);
  const aetheriaResonance = useMemo(
    () =>
      computeAetherResonance({
        totalXp,
        streak,
        totalSkillMinutes: consistencyInsights.totalSkillMinutes,
        activeDaysLast30: consistencyInsights.activeDaysLast30,
      }),
    [totalXp, streak, consistencyInsights.totalSkillMinutes, consistencyInsights.activeDaysLast30]
  );

  const selectedAreas = data.preferences.selectedLifeAreas ?? [];
  const focusAttributes =
    selectedAreas.length > 0
      ? data.attributes.filter((a) => selectedAreas.includes(a.key)).slice(0, 4)
      : data.attributes.slice(0, 4);

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12 ? 'Good morning' : greetingHour < 18 ? 'Good afternoon' : 'Good evening';
  const friendlyToday = (() => {
    const dt = new Date(`${today}T00:00:00`);
    if (Number.isNaN(dt.getTime())) return today;
    return dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  })();

  const dailyActions = useMemo(() => computeDailyActionProgress(data, today), [data, today]);
  const todayActionsDone = dailyActions.totalActionsDone;
  const dailyBonusKey = dailyActions.dailyBonusKey;
  const dailyBonusClaimed = dailyActions.dailyBonusClaimed;
  const dailyBonusReady = dailyActions.dailyBonusReady;

  const handleClaimDailyBonus = () => {
    if (!dailyBonusReady) return;
    awardXp({
      sourceId: dailyBonusKey,
      sourceType: 'challenge',
      sourceModule: 'missions',
      idempotencyKey: dailyBonusKey,
      amount: 100,
      reason: 'Daily Mission Bonus: 3+ real actions completed today',
      attributeKey: 'discipline',
    });
  };

  const dailyTriad = useMemo(() => computeDailyTriadStatus(data, today), [data, today]);
  const handleClaimTriad = () => {
    if (!dailyTriad.ready) return;
    awardXp({
      sourceId: dailyTriad.triadKey,
      sourceType: 'challenge',
      sourceModule: 'dashboard',
      idempotencyKey: dailyTriad.triadKey,
      amount: dailyTriad.rewardXp,
      reason: 'Daily Triad Combo: Habit + Focus + Reflection sealed',
      attributeKey: 'discipline',
    });
    playHabitCompleteChime();
    triggerLightHaptic(24);
  };

  const moduleMetaById = useMemo<Record<string, { count: string; tint: string }>>(
    () => ({
      planner: { count: `${todayTasks.length} today`, tint: 'bg-[#EFF6FF] text-[#1D4ED8]' },
      goals: { count: `${activeGoals.length} active`, tint: 'bg-[#EFF6FF] text-[#1D4ED8]' },
      habits: {
        count: `${completedActiveHabitsToday}/${activeHabits.length}`,
        tint: 'bg-[#FDECEF] text-[#C92F3A]',
      },
      missions: { count: `${openMissions.length} open`, tint: 'bg-[#F5F3FF] text-[#6D28D9]' },
      learning: { count: `${data.studySessions.length} logs`, tint: 'bg-[#EEF2FF] text-[#4338CA]' },
      fitness: { count: `${data.workouts.length} logs`, tint: 'bg-[#FDECEF] text-[#C92F3A]' },
      skills: { count: `${data.skills.length} tracked`, tint: 'bg-[#FFFBEB] text-[#B45309]' },
      finance: { count: `${data.financeEntries.length} entries`, tint: 'bg-[#ECFDF5] text-[#047857]' },
      mental: { count: `${data.journalEntries.length} notes`, tint: 'bg-[#F5F3FF] text-[#6D28D9]' },
      analytics: { count: `${data.xpEvents.length} events`, tint: 'bg-[#FDECEF] text-[#C92F3A]' },
      attributes: {
        count: `${unlockedAchievements.length}/${achievementCollection.length}`,
        tint: 'bg-[#FFFBEB] text-[#B45309]',
      },
      mentor: { count: 'Templates', tint: 'bg-[#EFEEF5] text-[#12131A]' },
      guide: { count: 'Help', tint: 'bg-[#EFEEF5] text-[#12131A]' },
      profile: { count: 'Backup', tint: 'bg-[#EFEEF5] text-[#12131A]' },
      aetheria: { count: `Tier ${aetheriaResonance.tier}`, tint: 'bg-[#12131A] text-[#FCD34D]' },
    }),
    [
      todayTasks.length,
      activeGoals.length,
      completedActiveHabitsToday,
      activeHabits.length,
      openMissions.length,
      data.studySessions.length,
      data.workouts.length,
      data.skills.length,
      data.financeEntries.length,
      data.journalEntries.length,
      data.xpEvents.length,
      unlockedAchievements.length,
      achievementCollection.length,
      aetheriaResonance.tier,
    ]
  );

  const pinnedIds = getPinnedModules()
    .filter((id): id is NavSection => id in NAV_META && id !== 'dashboard')
    .slice(0, 6);

  const quickAddActions: Array<{
    id: NavSection;
    label: string;
    detail: string;
  }> = [
    { id: 'habits', label: 'Habits', detail: 'Track or add a daily habit' },
    { id: 'goals', label: 'Goals', detail: 'Create a goal or milestone' },
    { id: 'missions', label: 'Quests', detail: 'Add or complete a mission' },
    { id: 'planner', label: 'Daily Planner', detail: 'Time-block today’s tasks' },
    { id: 'learning', label: 'Learning', detail: 'Log a study session' },
    { id: 'fitness', label: 'Fitness', detail: 'Record a workout' },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Greeting Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            aria-label="Open profile and settings"
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
          >
            <ProfileAvatar
              name={data.preferences.displayName}
              avatarDataUrl={data.preferences.avatarDataUrl}
              avatarPreset={data.preferences.avatarPreset}
              size="lg"
              accentRing
              frameClass={cosmetics.frame.ringClass}
            />
          </button>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs text-[#6B7280]">
              {greeting} · {friendlyToday}
            </p>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] truncate">
              {data.preferences.displayName}
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <LevelBadge
                level={levelInfo.level}
                rankTitle={cosmetics.title?.titleLabel ?? levelInfo.rankTitle}
                pulseKey={habitCelebrationKey}
              />
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <Button size="sm" onClick={() => onNavigate('habits')}>
            Add Habit
          </Button>
        </div>
      </div>

      {showBackupReminder && (
        <Surface subtle className="relative px-4 py-3 pr-12 sm:pr-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <p className="text-xs text-[#374151] leading-relaxed">
            Save a fresh local backup so your progress stays protected on this device.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="outline" size="sm" onClick={() => onNavigate('profile')} className="whitespace-nowrap">
              Backup
            </Button>
            <button
              type="button"
              aria-label="Dismiss backup reminder"
              onClick={() => {
                dismissBackupReminder();
                setBackupReminderDismissed(true);
              }}
              className="absolute top-1.5 right-1.5 sm:static inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#E5E7EB]/60 hover:text-[#111111] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </Surface>
      )}

      {/* Hero: Today's Progress + Level Progress */}
      <Surface className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-medium text-[#6B7280]">Today’s Progress</p>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-3xl sm:text-4xl font-semibold font-mono tabular-nums text-[#111111]">
                {heroPercent}%
              </span>
              <span
                className={`inline-block font-mono text-sm font-semibold tabular-nums text-[#047857] px-1.5 py-0.5 -mx-1.5 ${xpBadgePulseClass}`}
              >
                +{todayXp} XP
              </span>
              <span className="text-xs font-mono tabular-nums text-[#6B7280]">
                / {dailyProgress.dailyTarget} goal
              </span>
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed">{heroSubtitle}</p>
          </div>
          <ProgressRing
            percent={heroPercent}
            size={88}
            strokeWidth={8}
            label={`${heroPercent}%`}
            sublabel="today"
          />
        </div>
        <div className="pt-3 border-t border-[#E5E7EB]">
          <XPProgressBar
            current={levelInfo.xpIntoLevel}
            max={levelInfo.xpForNextLevel}
            label={`Level ${levelInfo.level} → Level ${levelInfo.level + 1}`}
            sublabel={`${levelInfo.xpIntoLevel} / ${levelInfo.xpForNextLevel} XP`}
            heightClass="h-1.5"
          />
        </div>
      </Surface>

      {/* Unified Streak + Today's Habits Card (single source of truth, zero duplication) */}
      <Surface className={`p-5 space-y-4 ${streakCardPulseClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]">
              <Flame className="w-5 h-5" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs text-[#6B7280]">Daily streak</p>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl font-mono font-semibold tabular-nums text-[#111111]">
                  {streak} {streak === 1 ? 'day' : 'days'}
                </span>
                {activeHabits.length > 0 && (
                  <span className="text-xs font-mono tabular-nums text-[#6B7280]">
                    · {completedActiveHabitsToday}/{activeHabits.length} habits
                  </span>
                )}
                {(streakProtection.available > 0 || streakProtection.isTodayFrozen) && (
                  <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-[#1D4ED8]">
                    · <Snowflake className="w-3 h-3 shrink-0" />
                    {streakProtection.isTodayFrozen
                      ? 'Frozen today'
                      : `${streakProtection.available} ${streakProtection.available === 1 ? 'freeze' : 'freezes'}`}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5"
            role="list"
            aria-label="Last 7 days activity"
          >
            {last7Days.map((day) => (
              <div key={day.dateStr} role="listitem" className="flex flex-col items-center">
                <span
                  title={`${day.dateStr}${
                    day.hasCompletion
                      ? ' (Active)'
                      : day.isFrozen
                        ? ' (Protected by Streak Freeze)'
                        : ' (No activity yet)'
                  }`}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-mono font-medium transition-colors ${
                    day.hasCompletion
                      ? 'bg-[#E5484D] text-white'
                      : day.isFrozen
                        ? 'border border-[#93C5FD] bg-[#EFF6FF] text-[#1D4ED8]'
                        : day.isToday
                          ? 'border border-[#E5484D] bg-[#FCEEEF]/50 text-[#C92F3A]'
                          : 'border border-[#E5E7EB] bg-[#FAFAFA] text-[#6B7280]'
                  }`}
                >
                  {day.dayLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {(streakProtection.canRescueYesterday ||
          streakProtection.canProtectToday ||
          streakProtection.isTodayFrozen) && (
          <div className="rounded-lg border border-[#DBEAFE] bg-[#EFF6FF]/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0 text-xs text-[#1E3A8A]">
              <Snowflake className="w-4 h-4 shrink-0 text-[#1D4ED8]" />
              <span>
                {streakProtection.canRescueYesterday
                  ? `Missed yesterday? Use 1 Streak Freeze to rescue your ${streakProtection.rescuableStreak}-day streak.`
                  : streakProtection.isTodayFrozen
                    ? 'Today is protected by a Streak Freeze — enjoy a calm rest day.'
                    : `Need a rest day? Protect today with 1 Streak Freeze (${streakProtection.available} ready).`}
              </span>
            </div>
            {streakProtection.canRescueYesterday && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => useStreakFreeze(streakProtection.yesterdayDate)}
                className="shrink-0 border-[#93C5FD] bg-white text-[#1D4ED8]"
              >
                Rescue Yesterday
              </Button>
            )}
            {!streakProtection.canRescueYesterday && streakProtection.canProtectToday && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => useStreakFreeze(streakProtection.todayDate)}
                className="shrink-0 border-[#93C5FD] bg-white text-[#1D4ED8]"
              >
                Freeze Today
              </Button>
            )}
          </div>
        )}

        <div className="pt-3.5 border-t border-[#E5E7EB] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-semibold text-[#111111]">Today’s habits</h2>
            <button
              type="button"
              onClick={() => onNavigate('habits')}
              className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
            >
              Manage all
            </button>
          </div>

          {sortedHabits.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 py-1">
              <p className="text-xs text-[#6B7280]">
                Start with one repeatable daily habit to check off right from Home.
              </p>
              <Button variant="outline" size="sm" onClick={() => onNavigate('habits')}>
                Create First Habit
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E7EB] rounded-lg border border-[#E5E7EB] overflow-hidden">
              {sortedHabits.slice(0, 6).map((habit) => {
                const done = completedTodayIds.has(habit.id);
                return (
                  <button
                    key={habit.id}
                    type="button"
                    onClick={() => toggleHabitToday(habit.id)}
                    aria-pressed={done}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5484D] ${
                      done ? 'bg-[#FAFAFA]' : 'bg-white hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          done
                            ? 'bg-[#E5484D] border-[#E5484D] text-white'
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-medium truncate ${
                            done ? 'text-[#6B7280] line-through' : 'text-[#111111]'
                          }`}
                        >
                          {habit.title}
                        </p>
                        <p className="text-xs text-[#6B7280] truncate">
                          {getAttributeName(habit.attributeKey)}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C92F3A] shrink-0">
                      +{habit.xpReward} XP
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Surface>

      {/* Daily Mission Bonus Strip (synced with Quests daily_3_actions key) */}
      <div
        className={`rounded-2xl p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3 border transition-colors ${
          dailyBonusClaimed
            ? 'border-[#A7F3D0] bg-[#ECFDF5]'
            : 'border-transparent bg-gradient-to-r from-[#C92F3A] via-[#E53E4D] to-[#F2645A] text-white shadow-[0_8px_22px_rgba(229,62,77,0.22)]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              dailyBonusClaimed ? 'bg-[#047857]/15 text-[#047857]' : 'bg-white/18 text-[#FCD34D]'
            }`}
          >
            {dailyBonusClaimed ? <Check className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
          </span>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-baseline gap-2 flex-wrap">
              <p
                className={`text-sm font-semibold ${
                  dailyBonusClaimed ? 'text-[#047857]' : 'text-white'
                }`}
              >
                Daily Mission · Complete 3 Actions
              </p>
              <span
                className={`font-mono text-xs font-semibold tabular-nums ${
                  dailyBonusClaimed ? 'text-[#047857]' : 'text-[#FDE68A]'
                }`}
              >
                +100 XP
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <div
                className={`h-1.5 flex-1 max-w-[180px] rounded-full overflow-hidden ${
                  dailyBonusClaimed ? 'bg-[#047857]/15' : 'bg-white/25'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    dailyBonusClaimed ? 'bg-[#047857]' : 'bg-[#FCD34D]'
                  }`}
                  style={{ width: `${Math.min(100, Math.round((todayActionsDone / 3) * 100))}%` }}
                />
              </div>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  dailyBonusClaimed ? 'text-[#047857]' : 'text-white/90'
                }`}
              >
                {dailyBonusClaimed ? 'Claimed today' : `${Math.min(todayActionsDone, 3)}/3 today`}
              </span>
            </div>
          </div>
        </div>
        {dailyBonusReady ? (
          <button
            type="button"
            onClick={handleClaimDailyBonus}
            className="shrink-0 min-h-[42px] inline-flex items-center justify-center rounded-full bg-white px-4 text-xs font-semibold text-[#C92F3A] shadow-sm hover:bg-[#FDECEF] active:scale-[0.97] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#C92F3A]"
          >
            Claim +100 XP
          </button>
        ) : !dailyBonusClaimed ? (
          <button
            type="button"
            onClick={() => onNavigate('missions')}
            className="shrink-0 min-h-[38px] px-3.5 rounded-full bg-white/16 hover:bg-white/25 text-xs font-medium text-white transition-colors whitespace-nowrap"
          >
            View Quests
          </button>
        ) : null}
      </div>

      {/* Daily Triad Combo (Habit + Focus + Reflection -> +150 XP Seal) */}
      <div
        className={`rounded-2xl p-4 sm:px-5 border flex flex-wrap items-center justify-between gap-3 transition-colors ${
          dailyTriad.claimed
            ? 'border-[#FDE68A] bg-[#FFFBEB]'
            : 'border-[#2C2C34] bg-gradient-to-br from-[#101426] via-[#15152A] to-[#231220] text-white shadow-[0_8px_22px_rgba(16,20,38,0.16)]'
        }`}
      >
        <div className="space-y-2 min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Sparkles
              className={`w-4 h-4 shrink-0 ${
                dailyTriad.claimed ? 'text-[#B45309]' : 'text-[#FCD34D]'
              }`}
            />
            <span
              className={`text-xs font-semibold uppercase tracking-[0.08em] ${
                dailyTriad.claimed ? 'text-[#B45309]' : 'text-[#FCD34D]'
              }`}
            >
              Daily Triad Combo
            </span>
            <span
              className={`font-mono text-xs tabular-nums ${
                dailyTriad.claimed ? 'text-[#92400E]' : 'text-white/75'
              }`}
            >
              {dailyTriad.claimed
                ? 'Golden Seal earned'
                : `${dailyTriad.completedCount}/3 · +${dailyTriad.rewardXp} XP`}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { label: 'Habit', done: dailyTriad.habitDone, target: 'habits' as NavSection },
                { label: 'Focus', done: dailyTriad.focusDone, target: 'skills' as NavSection },
                { label: 'Reflect', done: dailyTriad.reflectionDone, target: 'mental' as NavSection },
              ] as const
            ).map((step) => (
              <button
                key={step.label}
                type="button"
                onClick={() => onNavigate(step.target)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-colors min-h-[34px] ${
                  step.done
                    ? dailyTriad.claimed
                      ? 'border-[#F59E0B]/40 bg-white/80 text-[#B45309]'
                      : 'border-[#6EE7B7]/45 bg-[#047857]/30 text-[#A7F3D0]'
                    : 'border-white/20 bg-white/8 text-white/85 hover:bg-white/15'
                }`}
              >
                {step.done && <Check className="w-3.5 h-3.5" />}
                {step.label}
              </button>
            ))}
          </div>
        </div>
        {dailyTriad.ready && (
          <Button
            size="sm"
            onClick={handleClaimTriad}
            className="shrink-0 rounded-full px-4 bg-[#F59E0B] text-[#12131A] hover:bg-[#FBBF24] border-transparent shadow-sm"
          >
            Seal +{dailyTriad.rewardXp} XP
          </Button>
        )}
      </div>

      {/* Next Best Move Coaching Strip */}
      <Surface className="px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <p className="text-[11px] font-medium text-[#C92F3A]">Next best move</p>
          <p className="text-sm font-semibold text-[#111111] truncate">
            {consistencyInsights.nextBestMove.title}
          </p>
          <p className="text-xs text-[#6B7280] leading-snug">
            {consistencyInsights.nextBestMove.detail}
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onNavigate(consistencyInsights.nextBestMove.target)}
          className="shrink-0 min-h-[40px] whitespace-nowrap"
        >
          {consistencyInsights.nextBestMove.actionLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </Button>
      </Surface>

      {/* Pinned Quick Access Row */}
      <section className="space-y-3">
        <SectionHeader
          title="Quick access"
          action={
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
            >
              Customize
            </button>
          }
        />
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {pinnedIds.map((id) => {
            const Icon = NAV_META[id].Icon;
            const meta = moduleMetaById[id] ?? { count: '', tint: 'bg-[#F3F4F6] text-[#111111]' };
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E8E6F0] bg-white px-2 py-3.5 min-h-[88px] text-center shadow-[0_2px_10px_rgba(18,19,26,0.04)] hover:border-[#D5D2E0] hover:bg-[#FAFAFA] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]"
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${meta.tint}`}>
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span className="text-xs font-medium text-[#111111] truncate max-w-full">
                  {NAV_META[id].shortLabel}
                </span>
                <span className="text-[11px] font-mono tabular-nums text-[#6B7280] truncate max-w-full">
                  {meta.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact 2-Stat Row (Streak lives cleanly above) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <StatCard
          label="Total XP"
          value={totalXp.toLocaleString()}
          detail={`Lv. ${levelInfo.level} · ${levelInfo.rankTitle}`}
          pulseKey={habitCelebrationKey}
          onClick={() => onNavigate('attributes')}
        />
        <StatCard
          label="Achievements"
          value={`${unlockedAchievements.length}/${achievementCollection.length}`}
          detail="Unlocked badges"
          onClick={() => onNavigate('attributes')}
        />
      </div>

      {/* Secondary Daily Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <section>
            <SectionHeader
              title="Today’s planner tasks"
              subtitle={
                todayTasks.length > 0
                  ? `${completedTodayTasks} of ${todayTasks.length} scheduled tasks completed`
                  : 'Time-blocked priorities from your Daily Planner'
              }
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('planner')}
                  className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                >
                  Open planner
                </button>
              }
            />
            {todayTasks.length === 0 ? (
              <EmptyState
                title="No tasks scheduled for today"
                description="Add a focused priority in the Daily Planner (+15 XP per task)."
                action={
                  <Button variant="outline" size="sm" onClick={() => onNavigate('planner')}>
                    Plan Today
                  </Button>
                }
              />
            ) : (
              <Surface className="divide-y divide-[#E5E7EB]">
                {todayTasks.slice(0, 5).map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleDailyTask(task.id)}
                    className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[#FAFAFA] transition-colors min-h-[52px]"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          task.completed
                            ? 'bg-[#E5484D] border-[#E5484D] text-white'
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {task.completed ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <CheckSquare className="w-3.5 h-3.5 text-transparent" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-medium truncate ${
                            task.completed ? 'text-[#6B7280] line-through' : 'text-[#111111]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-[#6B7280] truncate">
                          {task.timeBlock}
                          {task.category ? ` · ${task.category}` : ''}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0">
                      +15 XP
                    </span>
                  </button>
                ))}
              </Surface>
            )}
          </section>

          <section>
            <SectionHeader
              title="Open quests"
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('missions')}
                  className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                >
                  View all
                </button>
              }
            />
            {openMissions.length === 0 ? (
              <EmptyState
                title="No active quests"
                description="Create a focused quest or pick one from your focus areas."
                action={
                  <Button variant="outline" size="sm" onClick={() => onNavigate('missions')}>
                    Browse Quests
                  </Button>
                }
              />
            ) : (
              <Surface className="divide-y divide-[#E5E7EB]">
                {openMissions.slice(0, 4).map((mission) => (
                  <div
                    key={mission.id}
                    className="flex items-center justify-between gap-4 px-4 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#111111] truncate">
                        {mission.title}
                      </p>
                      <p className="text-xs text-[#6B7280] capitalize truncate">
                        {mission.difficulty} · {getAttributeName(mission.attributeKey)}
                        {mission.deadline ? ` · Due ${mission.deadline}` : ''}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => completeMission(mission.id)}
                      className="shrink-0"
                    >
                      +{mission.xpReward} XP
                    </Button>
                  </div>
                ))}
              </Surface>
            )}
          </section>
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-6">
          <section>
            <SectionHeader
              title="Active goals"
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('goals')}
                  className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                >
                  Manage
                </button>
              }
            />
            {activeGoals.length === 0 ? (
              <Surface className="p-5 space-y-3">
                <p className="text-sm font-medium text-[#111111]">No active goals yet</p>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  Add a realistic goal with optional milestones.
                </p>
                <Button variant="outline" size="sm" onClick={() => onNavigate('goals')}>
                  Create Goal
                </Button>
              </Surface>
            ) : (
              <Surface className="divide-y divide-[#E5E7EB]">
                {activeGoals.slice(0, 3).map((goal) => (
                  <div key={goal.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-[#111111] truncate">{goal.title}</p>
                      <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0">
                        {goal.progress}%
                      </span>
                    </div>
                    <ProgressBar value={goal.progress} max={100} heightClass="h-1.5" />
                  </div>
                ))}
              </Surface>
            )}
          </section>

          <section>
            <SectionHeader
              title="Focus life areas"
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('attributes')}
                  className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                >
                  All 10
                </button>
              }
            />
            <Surface className="divide-y divide-[#E5E7EB]">
              {focusAttributes.map((attr) => (
                <div
                  key={attr.key}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                >
                  <span className="text-[#111111] font-medium truncate">
                    {getAttributeName(attr.key)}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0">
                    {attr.score} pts
                  </span>
                </div>
              ))}
            </Surface>
          </section>

          <section>
            <SectionHeader
              title="Recent achievements"
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('attributes')}
                  className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                >
                  View all
                </button>
              }
            />
            {unlockedAchievements.length === 0 ? (
              <Surface subtle className="p-4 flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E5E7EB] text-[#9CA3AF]">
                  <Award className="w-4 h-4" />
                </div>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  Complete your first habit, quest, study session, or workout to earn a badge.
                </p>
              </Surface>
            ) : (
              <Surface className="divide-y divide-[#E5E7EB]">
                {unlockedAchievements.slice(0, 3).map((ach) => (
                  <div key={ach.id} className="flex items-center gap-3 px-4 py-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]">
                      <Award className="w-4 h-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#111111] truncate">{ach.title}</p>
                      <p className="text-xs text-[#6B7280] truncate">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </Surface>
            )}
          </section>
        </div>
      </div>

      {/* Weekly Review & Optional Daily Reflection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Surface className="lg:col-span-7 min-w-0 p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[#111111]">Weekly review</p>
              <p className="text-xs text-[#6B7280]">Last 7 days across your OYL workspace</p>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#C92F3A]">
              +{weeklySummary.xpEarned.toLocaleString()} XP
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] p-2.5">
              <p className="font-mono text-base font-semibold tabular-nums text-[#111111]">
                {weeklySummary.habitsCompleted}
              </p>
              <p className="text-[11px] text-[#6B7280]">Habits</p>
            </div>
            <div className="rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] p-2.5">
              <p className="font-mono text-base font-semibold tabular-nums text-[#111111]">
                {weeklySummary.consistencyPercent}%
              </p>
              <p className="text-[11px] text-[#6B7280]">Consistency</p>
            </div>
            <div className="rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] p-2.5">
              <p className="font-mono text-base font-semibold tabular-nums text-[#111111]">
                {weeklySummary.studyMinutes}m
              </p>
              <p className="text-[11px] text-[#6B7280]">Learning</p>
            </div>
            <div className="rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] p-2.5">
              <p className="font-mono text-base font-semibold tabular-nums text-[#111111]">
                {weeklySummary.workoutMinutes}m
              </p>
              <p className="text-[11px] text-[#6B7280]">Fitness</p>
            </div>
          </div>
          <p className="text-xs text-[#4B5563] leading-relaxed">
            {weeklySummary.suggestions[0]}
          </p>
        </Surface>

        <Surface className="lg:col-span-5 min-w-0 p-5 space-y-3">
          <div>
            <p className="text-sm font-semibold text-[#111111]">Daily reflection</p>
            <p className="text-xs text-[#6B7280]">
              Optional: What did you accomplish today that moved your life forward?
            </p>
          </div>
          {reflectedToday || reflectionSaved ? (
            <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs text-[#065F46] flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5 shrink-0" />
                Reflection recorded for today.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('mental')}
                className="font-semibold underline whitespace-nowrap"
              >
                Open
              </button>
            </div>
          ) : (
            <form
              className="space-y-2.5"
              onSubmit={(e) => {
                e.preventDefault();
                const clean = reflectionText.trim();
                if (!clean) return;
                addJournalEntry({
                  date: today,
                  mood: 4,
                  reflection: clean,
                  gratitude: '',
                  communicationPractice: '',
                  confidenceExercise: '',
                });
                setReflectionText('');
                setReflectionSaved(true);
              }}
            >
              <textarea
                rows={2}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Write a quick note..."
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-2 text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#E5484D]"
              />
              <Button type="submit" size="sm" variant="outline" disabled={!reflectionText.trim()}>
                Save Reflection
              </Button>
            </form>
          )}
        </Surface>
      </div>

      {/* Optional World Gateway & Compact Ledger at bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <button
          type="button"
          onClick={() => onNavigate('aetheria')}
          className="lg:col-span-5 group relative w-full rounded-2xl overflow-hidden border border-[#2C2C34] bg-[#0E0E14] text-left min-h-[164px] flex items-end shadow-[0_10px_28px_rgba(14,14,20,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]"
        >
          <img
            src={MEDIA_ASSETS.greywatchBanner}
            alt="Greywatch March landscape gateway to Aetheria"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />
          <div className="relative z-10 p-5 w-full text-white space-y-1">
            <p className="text-[11px] uppercase tracking-[0.14em] text-white/80">
              Playable MVP · Greywatch March
            </p>
            <div className="flex items-center justify-between gap-2">
              <p className="font-fantasy text-xl font-semibold">Aetheria</p>
              <ArrowRight className="w-4 h-4 text-white/90 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs font-mono tabular-nums text-white/85">
              Tier {aetheriaResonance.tier} · {aetheriaResonance.tierName} ·{' '}
              {aetheriaResonance.resonance} Resonance
            </p>
          </div>
        </button>

        <section className="lg:col-span-7 min-w-0">
          <SectionHeader
            title="Recent progress ledger"
            action={
              <button
                type="button"
                onClick={() => onNavigate('attributes')}
                className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
              >
                Full history
              </button>
            }
          />
          {data.xpEvents.length === 0 ? (
            <Surface subtle className="p-4 text-xs text-[#6B7280]">
              Complete a habit, quest, study session, workout, or reflection to record your first
              XP entry.
            </Surface>
          ) : (
            <Surface className="divide-y divide-[#E5E7EB]">
              {data.xpEvents.slice(0, 4).map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[#111111] truncate">{ev.reason}</p>
                    <p className="text-[#6B7280] font-mono tabular-nums">
                      {getXpEventLocalDate(ev)} · {ev.sourceType}
                    </p>
                  </div>
                  <span className="font-mono font-semibold tabular-nums text-[#047857] shrink-0">
                    {ev.amount >= 0 ? `+${ev.amount}` : ev.amount} XP
                  </span>
                </div>
              ))}
            </Surface>
          )}
        </section>
      </div>

      {/* Floating Quick-Add Action Button (mobile only; desktop uses top-right header action) */}
      <FloatingActionButton
        label="Quick add action"
        onClick={() => setQuickAddOpen(true)}
        className="lg:hidden"
      />

      <Modal open={quickAddOpen} onClose={() => setQuickAddOpen(false)} title="Quick add">
        <div className="grid grid-cols-2 gap-2.5">
          {quickAddActions.map((act) => {
            const Icon = NAV_META[act.id].Icon;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => {
                  setQuickAddOpen(false);
                  onNavigate(act.id);
                }}
                className="flex flex-col items-start gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-left hover:border-[#D1D5DB] hover:bg-[#FAFAFA] transition-colors min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FCEEEF] text-[#C92F3A]">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-semibold text-[#111111] truncate">{act.label}</p>
                  <p className="text-[11px] text-[#6B7280] leading-snug">{act.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </Modal>
    </div>
  );
};
