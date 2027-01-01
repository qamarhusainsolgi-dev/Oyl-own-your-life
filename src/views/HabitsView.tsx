import React, { useEffect, useState } from 'react';
import {
  Archive,
  Check,
  Flame,
  MoreHorizontal,
  Pencil,
  Plus,
  Snowflake,
  Trash2,
  TrendingDown,
} from 'lucide-react';
import { ConfirmationDialog } from '../components/DesignSystem';
import {
  Button,
  EmptyState,
  Input,
  Modal,
  ProgressBar,
  SectionHeader,
  SegmentedTabs,
  Select,
  Surface,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import {
  ATTRIBUTE_DEFINITIONS,
  computeHabitStreak,
  getAttributeName,
  getPastDateString,
  getTodayDateString,
} from '../engine/progression';
import type { AttributeKey, Habit, HabitTrackingMode } from '../types/evolve';

export const HabitsView: React.FC = () => {
  const {
    data,
    addHabit,
    updateHabit,
    toggleHabitToday,
    markHabitSkipped,
    logHabitProgress,
    reduceHabitTarget,
    archiveHabit,
    deleteHabit,
    habitCelebrationKey,
    lastCelebratedHabitId,
    streak,
    streakFreeze,
    streakProtection,
    useStreakFreeze,
    toggleStreakFreezeAutoProtect,
    awardXp,
  } = useEvolve();

  const summaryPulseClass =
    habitCelebrationKey > 0
      ? habitCelebrationKey % 2 === 0
        ? 'oyl-celebrate-card-dark-a'
        : 'oyl-celebrate-card-dark-b'
      : '';

  const [showArchived, setShowArchived] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Habit | null>(null);
  const [openMenuHabitId, setOpenMenuHabitId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Discipline');
  const [attributeKey, setAttributeKey] = useState<AttributeKey>('discipline');
  const [xpReward, setXpReward] = useState(20);
  const [targetDaysPerWeek, setTargetDaysPerWeek] = useState(5);
  const [trackingMode, setTrackingMode] = useState<HabitTrackingMode>('completion');
  const [targetValue, setTargetValue] = useState(20);
  const [unit, setUnit] = useState('pages');

  useEffect(() => {
    if (!openMenuHabitId) return;
    const onDocClick = () => setOpenMenuHabitId(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuHabitId(null);
    };
    window.addEventListener('click', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [openMenuHabitId]);

  const today = getTodayDateString();
  const last7 = Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i));
  const activeHabits = data.habits.filter((h) => !h.archived);
  const filtered = data.habits.filter((h) => Boolean(h.archived) === showArchived);

  const dailyCompletions = last7.map(
    (dateStr) =>
      activeHabits.filter((h) =>
        data.habitLogs.some((l) => l.habitId === h.id && l.date === dateStr && l.completed)
      ).length
  );
  const weeklyCompletedTotal = dailyCompletions.reduce((sum, n) => sum + n, 0);
  const weeklyTargetTotal = activeHabits.reduce(
    (sum, h) => sum + Math.max(1, h.targetDaysPerWeek),
    0
  );
  const overallConsistencyPct =
    weeklyTargetTotal > 0
      ? Math.min(100, Math.round((weeklyCompletedTotal / weeklyTargetTotal) * 100))
      : 0;
  const maxDaily = Math.max(1, ...dailyCompletions);
  const sparklinePoints = dailyCompletions
    .map((val, idx) => {
      const x = Math.round((idx / Math.max(1, dailyCompletions.length - 1)) * 112) + 4;
      const y = Math.round(32 - (val / maxDaily) * 24);
      return `${x},${y}`;
    })
    .join(' ');

  const openCreate = () => {
    setEditingHabit(null);
    setTitle('');
    setDescription('');
    setCategory('Discipline');
    setAttributeKey('discipline');
    setXpReward(20);
    setTargetDaysPerWeek(5);
    setTrackingMode('completion');
    setTargetValue(20);
    setUnit('pages');
    setModalOpen(true);
  };

  const openEdit = (habit: Habit) => {
    setOpenMenuHabitId(null);
    setEditingHabit(habit);
    setTitle(habit.title);
    setDescription(habit.description ?? '');
    setCategory(habit.category);
    setAttributeKey(habit.attributeKey);
    setXpReward(habit.xpReward);
    setTargetDaysPerWeek(habit.targetDaysPerWeek);
    setTrackingMode(habit.trackingMode ?? 'completion');
    setTargetValue(habit.targetValue ?? 20);
    setUnit(habit.unit ?? 'pages');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingHabit) {
      updateHabit(editingHabit.id, {
        title,
        description,
        category,
        attributeKey,
        xpReward,
        targetDaysPerWeek,
        trackingMode,
        targetValue: trackingMode === 'completion' ? undefined : targetValue,
        unit: trackingMode === 'quantity' ? unit : undefined,
      });
    } else {
      addHabit({
        title,
        description,
        category,
        attributeKey,
        xpReward,
        targetDaysPerWeek,
        trackingMode,
        targetValue: trackingMode === 'completion' ? undefined : targetValue,
        unit: trackingMode === 'quantity' ? unit : undefined,
      });
    }
    setEditingHabit(null);
    setModalOpen(false);
  };

  const renderMoreMenu = (
    habit: Habit,
    menuOpen: boolean,
    openMenuUpward: boolean,
    wrapperClassName = 'relative shrink-0'
  ) => (
    <div className={wrapperClassName}>
      <button
        type="button"
        aria-label={`More actions for ${habit.title}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={(e) => {
          e.stopPropagation();
          setOpenMenuHabitId(menuOpen ? null : habit.id);
        }}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
      >
        <MoreHorizontal className="w-4 h-4" />
      </button>
      {menuOpen && (
        <div
          role="menu"
          onClick={(e) => e.stopPropagation()}
          className={`absolute right-0 z-40 w-48 rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-[0_12px_32px_rgba(17,17,17,0.14)] ${
            openMenuUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          }`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => openEdit(habit)}
            className="w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] text-left"
          >
            <Pencil className="w-3.5 h-3.5 text-[#6B7280]" />
            Edit habit
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpenMenuHabitId(null);
              reduceHabitTarget(habit.id);
            }}
            className="w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] text-left"
          >
            <TrendingDown className="w-3.5 h-3.5 text-[#6B7280]" />
            Ease target gently
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpenMenuHabitId(null);
              archiveHabit(habit.id, !habit.archived);
            }}
            className="w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] text-left"
          >
            <Archive className="w-3.5 h-3.5 text-[#6B7280]" />
            {habit.archived ? 'Restore habit' : 'Archive habit'}
          </button>
          <div className="my-1 border-t border-[#E5E7EB]" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpenMenuHabitId(null);
              setConfirmDelete(habit);
            }}
            className="w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#C92F3A] hover:bg-[#FCEEEF] text-left"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete habit
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Habits & Discipline"
        subtitle="Build steady routines at your own pace. Your next opportunity always starts today."
        action={
          <Button size="sm" onClick={openCreate}>
            <Plus className="w-4 h-4" />
            New Habit
          </Button>
        }
      />

      <SegmentedTabs
        ariaLabel="Habit filter"
        value={showArchived ? 'archived' : 'active'}
        onChange={(v) => setShowArchived(v === 'archived')}
        items={[
          { id: 'active', label: `Active (${data.habits.filter((h) => !h.archived).length})` },
          { id: 'archived', label: `Archived (${data.habits.filter((h) => h.archived).length})` },
        ]}
      />

      {!showArchived && (
        <Surface className="p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                <Snowflake className="w-5 h-5" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <h2 className="text-sm font-semibold text-[#111111]">Streak Freeze</h2>
                  <span className="text-xs font-mono tabular-nums text-[#1D4ED8]">
                    {streakFreeze.available}/{streakFreeze.maxCapacity} ready
                  </span>
                </div>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  Protect your {streak}-day streak when life interrupts. {streakProtection.nextMilestoneHint}.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {streakProtection.canRescueYesterday && (
                <Button size="sm" onClick={() => useStreakFreeze(streakProtection.yesterdayDate)}>
                  <Snowflake className="w-3.5 h-3.5" />
                  Rescue Yesterday ({streakProtection.rescuableStreak}d)
                </Button>
              )}
              {!streakProtection.canRescueYesterday && streakProtection.isTodayFrozen && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]">
                  <Snowflake className="w-3.5 h-3.5" />
                  Today protected
                </span>
              )}
              {!streakProtection.canRescueYesterday &&
                !streakProtection.isTodayFrozen &&
                streakProtection.canProtectToday && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => useStreakFreeze(streakProtection.todayDate)}
                  >
                    <Snowflake className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    Protect Today
                  </Button>
                )}
            </div>
          </div>

          {streakProtection.nextMilestoneProgressLabel && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[11px] text-[#6B7280]">
                <span>Next freeze progress</span>
                <span className="font-mono tabular-nums text-[#111111]">
                  {streakProtection.nextMilestoneProgressLabel}
                </span>
              </div>
              <ProgressBar
                value={streakProtection.nextMilestonePercent}
                max={100}
                heightClass="h-1.5"
                accent={false}
              />
            </div>
          )}

          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0 flex-1">
              <p id="streak-auto-freeze-label" className="text-xs font-medium text-[#111111]">
                Auto-use on missed day
              </p>
              <p className="text-[11px] text-[#6B7280]">
                Automatically protects yesterday if you open OYL after missing a day while holding a freeze.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={streakProtection.armedForMissedDay}
              aria-labelledby="streak-auto-freeze-label"
              onClick={toggleStreakFreezeAutoProtect}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors before:content-[''] before:absolute before:-inset-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                streakProtection.armedForMissedDay ? 'bg-[#1D4ED8]' : 'bg-[#D1D5DB]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  streakProtection.armedForMissedDay ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </Surface>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={showArchived ? 'No archived habits' : 'No active habits yet'}
          description="Keep habits small and repeatable. You can lower targets gently anytime without losing progress."
          action={
            !showArchived ? (
              <Button size="sm" onClick={openCreate}>
                Create First Habit
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((habit, index) => {
            const todayLog = data.habitLogs.find(
              (l) => l.habitId === habit.id && l.date === today
            );
            const doneToday = Boolean(todayLog?.completed);
            const skippedToday = Boolean(todayLog?.skipped);
            const weeklyDone = last7.filter((d) =>
              data.habitLogs.some((l) => l.habitId === habit.id && l.date === d && l.completed)
            ).length;
            const weeklySkipped = last7.filter((d) =>
              data.habitLogs.some((l) => l.habitId === habit.id && l.date === d && l.skipped)
            ).length;
            const habitStreak = computeHabitStreak(
              data.habitLogs,
              habit.id,
              streakProtection.frozenDates
            );
            const consistencyPct = Math.min(
              100,
              Math.round((weeklyDone / Math.max(1, habit.targetDaysPerWeek)) * 100)
            );
            const freqLabel =
              habit.targetDaysPerWeek === 7
                ? 'Daily (7/wk)'
                : `${habit.targetDaysPerWeek} days/wk`;
            const mode = habit.trackingMode ?? 'completion';
            const menuOpen = openMenuHabitId === habit.id;
            const rescueKey = `habit_rescue_${habit.id}_${today}`;
            const rescued = data.xpEvents.some((ev) => ev.idempotencyKey === rescueKey);
            const openMenuUpward = filtered.length > 1 && index === filtered.length - 1;

            return (
              <Surface
                key={habit.id}
                className={`p-4 sm:p-5 space-y-4 relative ${menuOpen ? 'z-30' : ''}`}
              >
                {/* Top section: full-width title, optional description, and metadata */}
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-base font-semibold leading-snug text-[#111111] break-words min-w-0">
                      {habit.title}
                    </h3>
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold tabular-nums px-1.5 py-0.5 -mx-1.5 rounded-md ${
                        habitCelebrationKey > 0 && lastCelebratedHabitId === habit.id
                          ? habitCelebrationKey % 2 === 0
                            ? 'text-[#C92F3A] bg-[#FCEEEF] oyl-celebrate-badge-a'
                            : 'text-[#C92F3A] bg-[#FCEEEF] oyl-celebrate-badge-b'
                          : 'text-[#C92F3A]'
                      }`}
                    >
                      +{habit.xpReward} XP
                    </span>
                  </div>
                  {habit.description && (
                    <p className="text-xs text-[#6B7280] leading-relaxed break-words">
                      {habit.description}
                    </p>
                  )}
                  <p className="text-xs text-[#6B7280] leading-relaxed break-words">
                    {(() => {
                      const attrName = getAttributeName(habit.attributeKey);
                      const showCategory =
                        habit.category.trim().toLowerCase() !== attrName.trim().toLowerCase();
                      return (
                        <>
                          {showCategory && (
                            <>
                              <span>{habit.category}</span>
                              <span aria-hidden="true"> · </span>
                            </>
                          )}
                          <span>{attrName}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{freqLabel}</span>
                          {mode !== 'completion' && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span>
                                Target {habit.targetValue} {habit.unit ?? ''}
                              </span>
                            </>
                          )}
                        </>
                      );
                    })()}
                  </p>
                </div>

                {/* Progress section: percentage, completed vs target, streak, 7-day strip */}
                <div className="space-y-2.5 pt-3 border-t border-[#E8E6F0]">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono font-semibold tabular-nums text-[#111111]">
                        {consistencyPct}%
                      </span>
                      <span className="text-[#6B7280] font-mono tabular-nums">
                        {weeklyDone}/{habit.targetDaysPerWeek} this wk
                        {weeklySkipped > 0 ? ` · ${weeklySkipped} skipped` : ''}
                      </span>
                    </div>
                    {habitStreak > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#FCEEEF] px-1.5 py-0.5 text-[11px] font-mono font-semibold tabular-nums text-[#C92F3A] shrink-0">
                        <Flame className="w-3 h-3 shrink-0" aria-hidden="true" />
                        {habitStreak}d streak
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                    {last7.map((dateStr) => {
                      const log = data.habitLogs.find(
                        (l) => l.habitId === habit.id && l.date === dateStr
                      );
                      const active = Boolean(log?.completed);
                      const skipped = Boolean(log?.skipped);
                      const frozen = !active && streakProtection.frozenDates.includes(dateStr);
                      const parsed = new Date(`${dateStr}T00:00:00`);
                      const dayInitial = Number.isNaN(parsed.getTime())
                        ? dateStr.slice(8)
                        : ['S', 'M', 'T', 'W', 'T', 'F', 'S'][parsed.getDay()];
                      return (
                        <button
                          key={dateStr}
                          type="button"
                          onClick={() => toggleHabitToday(habit.id, dateStr)}
                          aria-label={`${habit.title} on ${dateStr}${
                            active
                              ? ' (completed)'
                              : frozen
                                ? ' (protected by Streak Freeze)'
                                : skipped
                                  ? ' (skipped)'
                                  : ''
                          }`}
                          title={`${dateStr}${
                            active
                              ? ' (Completed)'
                              : frozen
                                ? ' (Protected by Streak Freeze)'
                                : skipped
                                  ? ' (Skipped — no penalty)'
                                  : ' (Open)'
                          }`}
                          className="flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-lg hover:bg-[#FAFAFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
                        >
                          <span
                            className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[11px] font-mono tabular-nums transition-colors border ${
                              active
                                ? 'bg-[#E5484D] border-[#E5484D] text-white'
                                : frozen
                                  ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#1D4ED8]'
                                  : skipped
                                    ? 'bg-[#F3F4F6] border-[#D1D5DB] text-[#4B5563] border-dashed'
                                    : dateStr === today
                                      ? 'bg-[#FCEEEF]/50 border-[#E5484D] text-[#C92F3A]'
                                      : 'bg-[#FAFAFA] border-[#E5E7EB] text-[#6B7280]'
                            }`}
                          >
                            {active ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : frozen ? (
                              <Snowflake className="w-3.5 h-3.5" />
                            ) : skipped ? (
                              '—'
                            ) : (
                              dateStr.slice(8)
                            )}
                          </span>
                          <span
                            className={`text-[10px] font-medium leading-none ${
                              dateStr === today ? 'text-[#C92F3A]' : 'text-[#6B7280]'
                            }`}
                          >
                            {dayInitial}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action section: stacked cleanly below info on mobile, horizontal row on sm+ */}
                <div className="pt-3 border-t border-[#E8E6F0]">
                  {mode === 'completion' ? (
                    doneToday ? (
                      <div className="flex items-center justify-between gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => toggleHabitToday(habit.id)}
                          className="min-h-[44px] flex-1 sm:flex-initial sm:min-w-[140px]"
                        >
                          <Check className="w-4 h-4" />
                          Completed
                        </Button>
                        {renderMoreMenu(habit, menuOpen, openMenuUpward)}
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0 sm:contents">
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => toggleHabitToday(habit.id)}
                            className="min-h-[44px] flex-1 sm:flex-initial sm:min-w-[132px] whitespace-nowrap"
                          >
                            Mark Done
                          </Button>
                          {renderMoreMenu(
                            habit,
                            menuOpen,
                            openMenuUpward,
                            'relative shrink-0 sm:order-last sm:ml-auto'
                          )}
                        </div>
                        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
                          <Button
                            size="sm"
                            variant={rescued ? 'secondary' : 'outline'}
                            disabled={rescued}
                            onClick={() =>
                              awardXp({
                                sourceId: rescueKey,
                                sourceType: 'habit',
                                sourceModule: 'habits',
                                idempotencyKey: rescueKey,
                                amount: 5,
                                reason: `2-min rescue rep: ${habit.title}`,
                                attributeKey: habit.attributeKey,
                              })
                            }
                            className="min-h-[44px] whitespace-nowrap"
                          >
                            {rescued ? '2m Saved' : '2-Min'}
                          </Button>
                          <Button
                            size="sm"
                            variant={skippedToday ? 'secondary' : 'outline'}
                            onClick={() => markHabitSkipped(habit.id)}
                            className="min-h-[44px] whitespace-nowrap"
                          >
                            {skippedToday ? 'Skipped' : 'Skip'}
                          </Button>
                        </div>
                      </div>
                    )
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                        <div className="w-24 shrink-0">
                          <Input
                            type="number"
                            min={0}
                            value={todayLog?.value ?? 0}
                            onChange={(e) =>
                              logHabitProgress(habit.id, Math.max(0, Number(e.target.value) || 0))
                            }
                            className="min-h-[44px] text-xs font-mono tabular-nums"
                            aria-label={`Today's ${habit.unit ?? 'value'} for ${habit.title}`}
                          />
                        </div>
                        <span className="text-xs font-medium text-[#6B7280]">{habit.unit}</span>
                        {doneToday && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C92F3A]">
                            <Check className="w-3.5 h-3.5" />
                            Done
                          </span>
                        )}
                      </div>
                      {renderMoreMenu(habit, menuOpen, openMenuUpward)}
                    </div>
                  )}
                </div>
              </Surface>
            );
          })}
          <p className="text-[11px] text-[#6B7280] px-1">
            Tap any day to toggle · Check = completed · Snowflake = Streak Freeze · Dashed — = skipped
          </p>
        </div>
      )}

      {!showArchived && activeHabits.length > 0 && (
        <div
          className={`rounded-2xl border border-[#2C2C34] bg-gradient-to-br from-[#101426] via-[#15152A] to-[#231220] text-white p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_10px_28px_rgba(16,20,38,0.22)] ${summaryPulseClass}`}
        >
          <div className="space-y-1 min-w-0">
            <p className="text-xs text-white/65">Weekly consistency</p>
            <p className="text-3xl font-mono font-semibold tabular-nums">
              {overallConsistencyPct}%
            </p>
            <p className="text-xs text-white/70 font-mono tabular-nums">
              {weeklyCompletedTotal} / {weeklyTargetTotal} completions (last 7 days)
            </p>
          </div>
          <svg
            width="120"
            height="40"
            viewBox="0 0 120 40"
            className="shrink-0"
            role="img"
            aria-label="7-day habit completion trend"
          >
            <polyline
              fill="none"
              stroke="#E5484D"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={sparklinePoints}
            />
            {dailyCompletions.map((val, idx) => {
              const cx = Math.round((idx / Math.max(1, dailyCompletions.length - 1)) * 112) + 4;
              const cy = Math.round(32 - (val / maxDaily) * 24);
              return (
                <circle
                  key={last7[idx]}
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill={val > 0 ? '#E5484D' : '#3F3F46'}
                />
              );
            })}
          </svg>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingHabit ? 'Edit habit' : 'Create new habit'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">Habit title</label>
            <Input
              required
              placeholder="e.g., Read 15 pages before sleep"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">
              Description (optional)
            </label>
            <Textarea
              rows={2}
              placeholder="Short cue or reminder, e.g., Keep book on pillow"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Attribute</label>
              <Select
                value={attributeKey}
                onChange={(e) => setAttributeKey(e.target.value as AttributeKey)}
              >
                {ATTRIBUTE_DEFINITIONS.map((def) => (
                  <option key={def.key} value={def.key}>
                    {def.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Tracking mode</label>
              <Select
                value={trackingMode}
                onChange={(e) => setTrackingMode(e.target.value as HabitTrackingMode)}
              >
                <option value="completion">Done / not done</option>
                <option value="duration">Duration (minutes)</option>
                <option value="quantity">Quantity (custom unit)</option>
              </Select>
            </div>
          </div>
          {trackingMode !== 'completion' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">Daily target</label>
                <Input
                  type="number"
                  min={1}
                  value={targetValue}
                  onChange={(e) => setTargetValue(Number(e.target.value) || 1)}
                />
              </div>
              {trackingMode === 'quantity' && (
                <div>
                  <label className="block text-xs font-medium text-[#6B7280] mb-1">Unit</label>
                  <Input
                    placeholder="pages, steps, reps"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                  />
                </div>
              )}
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Days / wk</label>
              <Input
                type="number"
                min={1}
                max={7}
                value={targetDaysPerWeek}
                onChange={(e) => setTargetDaysPerWeek(Number(e.target.value) || 5)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">XP reward</label>
              <Input
                type="number"
                min={5}
                max={200}
                value={xpReward}
                onChange={(e) => setXpReward(Number(e.target.value) || 20)}
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Category</label>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>
          </div>
          <Button type="submit" className="w-full">
            {editingHabit ? 'Save Changes' : 'Save Habit'}
          </Button>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(confirmDelete)}
        title="Delete habit?"
        message={`Delete "${confirmDelete?.title ?? ''}"? Consider archiving instead to keep your list clean while preserving visibility. Past XP events will not be removed.`}
        confirmLabel="Confirm Delete"
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => {
          if (confirmDelete) deleteHabit(confirmDelete.id);
          setConfirmDelete(null);
        }}
      />
    </div>
  );
};
