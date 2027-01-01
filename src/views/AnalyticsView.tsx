import React, { useMemo, useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { OylBarChart, OylLineChart } from '../components/Charts';
import { ProgressRing } from '../components/DesignSystem';
import { Button, ProgressBar, SectionHeader, SegmentedTabs, Surface } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getEquippedCosmetics, loadAetheriaProgress } from '../engine/aetheriaEngine';
import {
  ATTRIBUTE_DEFINITIONS,
  getPastDateString,
  getTodayDateString,
} from '../engine/progression';
import { getXpEventLocalDate } from '../engine/xpEngine';
import { exportWeeklyChroniclePng } from '../utils/chronicleExport';

type AnalyticsRange = '7d' | '30d' | '90d' | '1y';

const RANGE_META: Record<AnalyticsRange, { days: number; label: string; shortLabel: string }> = {
  '7d': { days: 7, label: '7 days', shortLabel: '7D' },
  '30d': { days: 30, label: '30 days', shortLabel: '30D' },
  '90d': { days: 90, label: '90 days', shortLabel: '90D' },
  '1y': { days: 365, label: '1 year', shortLabel: '1Y' },
};

function bucketSeries(
  dates: string[],
  valueByDate: Map<string, number>,
  range: AnalyticsRange
): { label: string; value: number }[] {
  if (range === '7d') {
    return dates.map((d) => ({ label: d.slice(5), value: valueByDate.get(d) ?? 0 }));
  }
  if (range === '1y') {
    const monthTotals = new Map<string, number>();
    for (const d of dates) {
      const m = d.slice(0, 7);
      monthTotals.set(m, (monthTotals.get(m) ?? 0) + (valueByDate.get(d) ?? 0));
    }
    return Array.from(monthTotals.entries()).map(([m, value]) => ({
      label: m.slice(5),
      value,
    }));
  }
  const bucketCount = range === '30d' ? 10 : 12;
  const bucketSize = Math.ceil(dates.length / bucketCount);
  const buckets: { label: string; value: number }[] = [];
  for (let i = 0; i < dates.length; i += bucketSize) {
    const slice = dates.slice(i, i + bucketSize);
    const sum = slice.reduce((acc, d) => acc + (valueByDate.get(d) ?? 0), 0);
    buckets.push({ label: slice[0].slice(5), value: sum });
  }
  return buckets;
}

export const AnalyticsView: React.FC = () => {
  const { data, totalXp, streak, levelInfo } = useEvolve();
  const [range, setRange] = useState<AnalyticsRange>('7d');
  const currency = data.preferences.currencySymbol || '$';
  const currentMonth = getTodayDateString().slice(0, 7);
  const rangeMeta = RANGE_META[range];

  const { rangeDates, prevRangeDates } = useMemo(() => {
    const total = rangeMeta.days;
    const current = Array.from({ length: total }, (_, i) => getPastDateString(total - 1 - i));
    const prev = Array.from({ length: total }, (_, i) => getPastDateString(total * 2 - 1 - i));
    return { rangeDates: current, prevRangeDates: prev };
  }, [rangeMeta.days]);

  const xpByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const ev of data.xpEvents) {
      const d = getXpEventLocalDate(ev);
      map.set(d, (map.get(d) ?? 0) + ev.amount);
    }
    return map;
  }, [data.xpEvents]);

  const activityByDate = useMemo(() => {
    const map = new Map<string, number>();
    const bump = (d: string) => map.set(d, (map.get(d) ?? 0) + 1);
    for (const l of data.habitLogs) if (l.completed) bump(l.date);
    for (const t of data.dailyPlanTasks) if (t.completed) bump(t.date);
    for (const s of data.studySessions) bump(s.date);
    for (const w of data.workouts) bump(w.date);
    for (const j of data.journalEntries) bump(j.date);
    return map;
  }, [data.habitLogs, data.dailyPlanTasks, data.studySessions, data.workouts, data.journalEntries]);

  const rangeXpSeries = useMemo(
    () => bucketSeries(rangeDates, xpByDate, range),
    [rangeDates, xpByDate, range]
  );

  const rangeActivitySeries = useMemo(
    () => bucketSeries(rangeDates, activityByDate, range),
    [rangeDates, activityByDate, range]
  );

  const rangeXpTotals = useMemo(() => {
    const currentSum = rangeDates.reduce((sum, d) => sum + (xpByDate.get(d) ?? 0), 0);
    const prevSum = prevRangeDates.reduce((sum, d) => sum + (xpByDate.get(d) ?? 0), 0);
    const growthPercent =
      prevSum > 0 ? Math.round(((currentSum - prevSum) / prevSum) * 100) : null;
    return { currentSum, prevSum, growthPercent };
  }, [rangeDates, prevRangeDates, xpByDate]);

  const attrBars = useMemo(() => {
    return ATTRIBUTE_DEFINITIONS.map((def) => {
      const found = data.attributes.find((a) => a.key === def.key);
      return { label: def.shortName, value: found?.score ?? 0 };
    });
  }, [data.attributes]);

  const metrics = useMemo(() => {
    const activeHabits = data.habits.filter((h) => !h.archived);
    const dateSet = new Set(rangeDates);
    const weeksInRange = Math.max(1, rangeMeta.days / 7);
    const periodTargetTotal = Math.round(
      activeHabits.reduce((sum, h) => sum + h.targetDaysPerWeek, 0) * weeksInRange
    );
    const periodHabitCompletions = data.habitLogs.filter(
      (l) => l.completed && dateSet.has(l.date) && activeHabits.some((h) => h.id === l.habitId)
    ).length;
    const habitRate =
      periodTargetTotal > 0
        ? Math.min(100, Math.round((periodHabitCompletions / periodTargetTotal) * 100))
        : null;

    const avgGoalProgress =
      data.goals.length > 0
        ? Math.round(data.goals.reduce((sum, g) => sum + g.progress, 0) / data.goals.length)
        : null;

    const completedMissions = data.missions.filter((m) => m.completed).length;
    const missionRate =
      data.missions.length > 0
        ? Math.round((completedMissions / data.missions.length) * 100)
        : null;

    const completedTasks = data.dailyPlanTasks.filter((t) => t.completed).length;
    const plannerRate =
      data.dailyPlanTasks.length > 0
        ? Math.round((completedTasks / data.dailyPlanTasks.length) * 100)
        : null;

    const periodStudy = data.studySessions.filter((s) => dateSet.has(s.date));
    const periodLearningMinutes = periodStudy.reduce((sum, s) => sum + s.durationMinutes, 0);
    const periodWorkouts = data.workouts.filter((w) => dateSet.has(w.date));
    const periodWorkoutMinutes = periodWorkouts.reduce((sum, w) => sum + w.durationMinutes, 0);
    const periodTasksCompleted = data.dailyPlanTasks.filter(
      (t) => t.completed && dateSet.has(t.date)
    ).length;
    const periodReflections = data.journalEntries.filter((j) => dateSet.has(j.date)).length;

    const learningObjectives = data.learningObjectives ?? [];
    const learningRate =
      learningObjectives.length > 0
        ? Math.round(
            (learningObjectives.filter((o) => o.completed).length / learningObjectives.length) * 100
          )
        : periodStudy.length > 0
          ? Math.min(100, Math.round((periodLearningMinutes / Math.max(60, rangeMeta.days * 15)) * 100))
          : null;

    const fitnessRate =
      periodWorkouts.length > 0
        ? Math.min(100, Math.round((periodWorkouts.length / Math.max(3, Math.round(weeksInRange * 3))) * 100))
        : null;

    const totalLearningMinutes = data.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0);
    const totalSkillMinutes = data.skills.reduce((sum, s) => sum + s.practiceMinutes, 0);
    const totalWorkoutMinutes = data.workouts.reduce((sum, w) => sum + w.durationMinutes, 0);

    const monthEntries = data.financeEntries.filter((e) => e.date.startsWith(currentMonth));
    const monthIncome = monthEntries
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const monthExpense = monthEntries
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      weeklyHabitCompletions: periodHabitCompletions,
      weeklyTargetTotal: periodTargetTotal,
      habitRate,
      avgGoalProgress,
      completedMissions,
      missionRate,
      completedTasks,
      plannerRate,
      learningRate,
      fitnessRate,
      weeklyLearningMinutes: periodLearningMinutes,
      weeklyStudySessions: periodStudy.length,
      weeklyWorkoutMinutes: periodWorkoutMinutes,
      weeklyWorkoutCount: periodWorkouts.length,
      weeklyTasksCompleted: periodTasksCompleted,
      weeklyReflections: periodReflections,
      totalLearningMinutes,
      totalSkillMinutes,
      totalWorkoutMinutes,
      monthIncome,
      monthExpense,
      monthNet: monthIncome - monthExpense,
      monthEntryCount: monthEntries.length,
    };
  }, [data, rangeDates, rangeMeta.days, currentMonth]);

  const completedGoals = data.goals.filter((g) => g.completed).length;
  const completedHabits = data.habitLogs.filter((l) => l.completed).length;

  const activeCategoryRates = [
    { label: 'Goals', value: metrics.avgGoalProgress, color: 'text-[#4338CA]' },
    { label: 'Habits', value: metrics.habitRate, color: 'text-[#C92F3A]' },
    { label: 'Learning', value: metrics.learningRate, color: 'text-[#6D28D9]' },
    { label: 'Fitness', value: metrics.fitnessRate, color: 'text-[#059669]' },
  ];
  const validRates = activeCategoryRates
    .map((item) => item.value)
    .filter((v): v is number => v !== null);
  const overallPercent =
    validRates.length > 0
      ? Math.round(validRates.reduce((sum, n) => sum + n, 0) / validRates.length)
      : null;

  const aetheriaProgress = useMemo(() => loadAetheriaProgress(), []);
  const cosmetics = useMemo(() => getEquippedCosmetics(aetheriaProgress), [aetheriaProgress]);
  const weekDates = useMemo(() => Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i)), []);
  const weekDateSet = useMemo(() => new Set(weekDates), [weekDates]);
  const weeklyChronicle = useMemo(() => {
    const weeklyXp = weekDates.reduce((sum, d) => sum + (xpByDate.get(d) ?? 0), 0);
    const activeDays = weekDates.filter(
      (d) => (activityByDate.get(d) ?? 0) > 0 || (xpByDate.get(d) ?? 0) > 0
    ).length;
    const habitsCompleted = data.habitLogs.filter(
      (l) => l.completed && weekDateSet.has(l.date)
    ).length;
    const skillMinutes = data.skills.reduce((sum, s) => sum + s.practiceMinutes, 0);
    return {
      displayName: data.preferences.displayName,
      titleLabel: cosmetics.title?.titleLabel ?? levelInfo.rankTitle,
      level: levelInfo.level,
      weekLabel: `${weekDates[0]} → ${weekDates[6]}`,
      weeklyXp,
      activeDays,
      habitsCompleted,
      skillMinutes,
      streak,
      aetheriaStanding: aetheriaProgress.standing,
      aetheriaMarks: aetheriaProgress.marks,
    };
  }, [
    weekDates,
    weekDateSet,
    xpByDate,
    activityByDate,
    data.habitLogs,
    data.skills,
    data.preferences.displayName,
    cosmetics.title?.titleLabel,
    levelInfo.rankTitle,
    levelInfo.level,
    streak,
    aetheriaProgress.standing,
    aetheriaProgress.marks,
  ]);

  return (
    <div className="space-y-8">
      <SectionHeader
        as="h1"
        title="Analytics & Charts"
        subtitle="Derived strictly from your saved activity ledger and module records."
      />

      {/* Weekly Chronicle Card (Shareable offline PNG recap) */}
      <div className="rounded-2xl border border-[#FCD34D]/25 bg-gradient-to-br from-[#0E1224] via-[#151428] to-[#28111E] text-white p-5 sm:p-6 shadow-[0_12px_32px_rgba(14,18,36,0.22)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FCD34D]">
              <Sparkles className="w-3.5 h-3.5" />
              Weekly Chronicle
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              {weeklyChronicle.displayName}{' '}
              <span className="text-sm font-normal text-white/65">
                · Lv. {weeklyChronicle.level} {weeklyChronicle.titleLabel}
              </span>
            </h2>
            <p className="font-mono text-xs tabular-nums text-white/65">
              {weeklyChronicle.weekLabel}
            </p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => exportWeeklyChroniclePng(weeklyChronicle)}
            className="shrink-0 bg-white/12 border-white/25 text-white hover:bg-white/22 rounded-full px-4"
          >
            <Download className="w-4 h-4" />
            Save Card (PNG)
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5">
            <p className="text-[11px] text-white/65">Weekly XP</p>
            <p className="font-mono text-xl font-semibold tabular-nums text-[#FCD34D]">
              +{weeklyChronicle.weeklyXp}
            </p>
          </div>
          <div className="rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5">
            <p className="text-[11px] text-white/65">Active days</p>
            <p className="font-mono text-xl font-semibold tabular-nums">
              {weeklyChronicle.activeDays}/7
            </p>
          </div>
          <div className="rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5">
            <p className="text-[11px] text-white/65">Habits done</p>
            <p className="font-mono text-xl font-semibold tabular-nums">
              {weeklyChronicle.habitsCompleted}
            </p>
          </div>
          <div className="rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5">
            <p className="text-[11px] text-white/65">Standing · Purse</p>
            <p className="font-mono text-lg font-semibold tabular-nums">
              {weeklyChronicle.aetheriaStanding}{' '}
              <span className="text-xs text-[#FDE68A]">· {weeklyChronicle.aetheriaMarks} M</span>
            </p>
          </div>
        </div>
      </div>

      {/* Screen #13 Timeframe Selector */}
      <SegmentedTabs
        ariaLabel="Analytics timeframe"
        value={range}
        onChange={setRange}
        items={[
          { id: '7d', label: '7D' },
          { id: '30d', label: '30D' },
          { id: '90d', label: '90D' },
          { id: '1y', label: '1Y' },
        ]}
      />

      {/* Screen #13 Overall Execution Ring + Category Breakdown */}
      {overallPercent !== null && (
        <Surface className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing
              percent={overallPercent}
              size={104}
              strokeWidth={10}
              label={`${overallPercent}%`}
              sublabel="Overall"
            />
          </div>
          <div className="flex-1 grid grid-cols-2 gap-x-6 gap-y-3 min-w-0">
            {activeCategoryRates.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#4B5563]">{item.label}</span>
                  <span className={`font-mono font-semibold tabular-nums ${item.value !== null ? 'text-[#111111]' : 'text-[#9CA3AF]'}`}>
                    {item.value !== null ? `${item.value}%` : '—'}
                  </span>
                </div>
                <ProgressBar value={item.value ?? 0} max={100} heightClass="h-1.5" />
              </div>
            ))}
          </div>
        </Surface>
      )}

      {/* Primary KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">XP ({rangeMeta.shortLabel})</p>
          <p className="text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {rangeXpTotals.currentSum.toLocaleString()}
          </p>
          <p className="text-xs text-[#6B7280]">
            {rangeXpTotals.growthPercent !== null ? (
              <span
                className={
                  rangeXpTotals.growthPercent >= 0
                    ? 'font-mono font-medium text-[#059669]'
                    : 'font-mono font-medium text-[#C92F3A]'
                }
              >
                {rangeXpTotals.growthPercent >= 0 ? '+' : ''}
                {rangeXpTotals.growthPercent}% vs prev
              </span>
            ) : (
              `Total ${totalXp.toLocaleString()} XP`
            )}
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Habit check-ins</p>
          <p className="text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {completedHabits}
          </p>
          <p className="text-xs text-[#6B7280]">Streak: {streak} days</p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Quests completed</p>
          <p className="text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {metrics.completedMissions}
          </p>
          <p className="text-xs text-[#6B7280]">{data.missions.length} total · Lv. {levelInfo.level}</p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Goals completed</p>
          <p className="text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {completedGoals}
          </p>
          <p className="text-xs text-[#6B7280]">{data.journalEntries.length} reflections</p>
        </Surface>
      </div>

      {/* Completion Rates (from real data only) */}
      <section className="space-y-3">
        <SectionHeader
          title="Execution rates"
          subtitle="Real completion percentages calculated from your saved records."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Surface className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-[#6B7280]">Habits ({rangeMeta.shortLabel})</p>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#111111]">
                {metrics.habitRate !== null ? `${metrics.habitRate}%` : '—'}
              </span>
            </div>
            <ProgressBar value={metrics.habitRate ?? 0} max={100} heightClass="h-1.5" />
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {metrics.weeklyTargetTotal > 0
                ? `${metrics.weeklyHabitCompletions} / ${metrics.weeklyTargetTotal} targets`
                : 'No active habits'}
            </p>
          </Surface>

          <Surface className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-[#6B7280]">Avg goal progress</p>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#111111]">
                {metrics.avgGoalProgress !== null ? `${metrics.avgGoalProgress}%` : '—'}
              </span>
            </div>
            <ProgressBar value={metrics.avgGoalProgress ?? 0} max={100} heightClass="h-1.5" />
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {data.goals.length > 0 ? `${data.goals.length} total goals` : 'No goals added'}
            </p>
          </Surface>

          <Surface className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-[#6B7280]">Quest completion</p>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#111111]">
                {metrics.missionRate !== null ? `${metrics.missionRate}%` : '—'}
              </span>
            </div>
            <ProgressBar value={metrics.missionRate ?? 0} max={100} heightClass="h-1.5" />
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {data.missions.length > 0
                ? `${metrics.completedMissions} / ${data.missions.length} quests`
                : 'No quests created'}
            </p>
          </Surface>

          <Surface className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-[#6B7280]">Planner tasks</p>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#111111]">
                {metrics.plannerRate !== null ? `${metrics.plannerRate}%` : '—'}
              </span>
            </div>
            <ProgressBar value={metrics.plannerRate ?? 0} max={100} heightClass="h-1.5" />
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {data.dailyPlanTasks.length > 0
                ? `${metrics.completedTasks} / ${data.dailyPlanTasks.length} tasks`
                : 'No tasks scheduled'}
            </p>
          </Surface>
        </div>
      </section>

      {/* Personal Development Activity */}
      <section className="space-y-3">
        <SectionHeader
          title="Personal development activity"
          subtitle={`Real records logged during the past ${rangeMeta.label}.`}
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280]">Learning ({rangeMeta.shortLabel})</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {metrics.weeklyLearningMinutes}{' '}
              <span className="text-xs font-sans font-normal text-[#6B7280]">min</span>
            </p>
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {metrics.weeklyStudySessions}{' '}
              {metrics.weeklyStudySessions === 1 ? 'session' : 'sessions'}
            </p>
          </Surface>
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280]">Physical activity ({rangeMeta.shortLabel})</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {metrics.weeklyWorkoutMinutes}{' '}
              <span className="text-xs font-sans font-normal text-[#6B7280]">min</span>
            </p>
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {metrics.weeklyWorkoutCount}{' '}
              {metrics.weeklyWorkoutCount === 1 ? 'workout' : 'workouts'}
            </p>
          </Surface>
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280]">Tasks completed ({rangeMeta.shortLabel})</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {metrics.weeklyTasksCompleted}
            </p>
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {data.skills.length} {data.skills.length === 1 ? 'skill' : 'skills'} tracked
            </p>
          </Surface>
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280]">Reflections ({rangeMeta.shortLabel})</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {metrics.weeklyReflections}
            </p>
            <p className="text-xs font-mono tabular-nums text-[#6B7280]">
              {data.learningObjectives?.length ?? 0} learning objectives
            </p>
          </Surface>
        </div>
      </section>

      {/* Time Invested & Monthly Financial Snapshot */}
      <div className="grid lg:grid-cols-12 gap-6">
        <Surface className="lg:col-span-6 p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#111111]">Recorded focus time</h3>
            <p className="text-xs text-[#6B7280]">
              Cumulative minutes logged across Learning, Skills, and Fitness.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-1">
            <div className="min-w-0">
              <p className="text-xs text-[#6B7280] truncate">Learning</p>
              <p className="text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#111111]">
                {metrics.totalLearningMinutes}
              </p>
              <p className="text-xs text-[#6B7280]">min</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#6B7280] truncate">Skills</p>
              <p className="text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#111111]">
                {metrics.totalSkillMinutes}
              </p>
              <p className="text-xs text-[#6B7280]">min</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#6B7280] truncate">Workouts</p>
              <p className="text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#111111]">
                {metrics.totalWorkoutMinutes}
              </p>
              <p className="text-xs text-[#6B7280]">min</p>
            </div>
          </div>
        </Surface>

        <Surface className="lg:col-span-6 p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#111111]">
              Monthly cashflow ({currentMonth})
            </h3>
            <p className="text-xs text-[#6B7280]">
              {metrics.monthEntryCount > 0
                ? `${metrics.monthEntryCount} recorded ledger entries this month.`
                : 'No financial entries recorded for this month yet.'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
            <div>
              <p className="text-xs text-[#6B7280]">Income</p>
              <p className="text-lg font-mono font-semibold tabular-nums text-[#111111]">
                {currency}
                {metrics.monthIncome.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280]">Expenses</p>
              <p className="text-lg font-mono font-semibold tabular-nums text-[#111111]">
                {currency}
                {metrics.monthExpense.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280]">Net</p>
              <p
                className={`text-lg font-mono font-semibold tabular-nums ${
                  metrics.monthNet < 0 ? 'text-[#C92F3A]' : 'text-[#111111]'
                }`}
              >
                {metrics.monthNet < 0 ? '-' : ''}
                {currency}
                {Math.abs(metrics.monthNet).toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </Surface>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Surface className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#111111]">
                XP Growth ({rangeMeta.shortLabel})
              </h3>
              <p className="text-xs text-[#6B7280]">
                Ledger totals across the past {rangeMeta.label}.
              </p>
            </div>
            {rangeXpTotals.growthPercent !== null && (
              <span
                className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                  rangeXpTotals.growthPercent >= 0 ? 'text-[#059669]' : 'text-[#C92F3A]'
                }`}
              >
                {rangeXpTotals.growthPercent >= 0 ? '+' : ''}
                {rangeXpTotals.growthPercent}%
              </span>
            )}
          </div>
          <OylLineChart points={rangeXpSeries} />
        </Surface>

        <Surface className="p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#111111]">
              Activity volume ({rangeMeta.shortLabel})
            </h3>
            <p className="text-xs text-[#6B7280]">
              Completed habits, tasks, study sessions, workouts, and reflections.
            </p>
          </div>
          <OylBarChart data={rangeActivitySeries} />
        </Surface>
      </div>

      <Surface className="p-6 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-[#111111]">Attribute distribution</h3>
          <p className="text-xs text-[#6B7280]">Points earned across all ten life dimensions.</p>
        </div>
        <OylBarChart data={attrBars} />
      </Surface>
    </div>
  );
};
