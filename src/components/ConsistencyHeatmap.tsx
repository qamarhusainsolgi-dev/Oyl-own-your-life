import React, { useMemo, useState } from 'react';
import { Flame, Snowflake } from 'lucide-react';
import { Surface } from './UI';
import type { ConsistencyInsights, HeatmapDay } from '../engine/consistencyEngine';

function formatSkillDuration(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  if (safe < 60) return `${safe}m`;
  const hrs = Math.floor(safe / 60);
  const rem = safe % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

function getCellClass(day: HeatmapDay): string {
  if (day.isFrozen) return 'oyl-heat-frozen';
  switch (day.level) {
    case 4:
      return 'oyl-heat-4';
    case 3:
      return 'oyl-heat-3';
    case 2:
      return 'oyl-heat-2';
    case 1:
      return 'oyl-heat-1';
    default:
      return 'oyl-heat-0';
  }
}

export interface ConsistencyHeatmapProps {
  insights: ConsistencyInsights;
}

export const ConsistencyHeatmap: React.FC<ConsistencyHeatmapProps> = ({ insights }) => {
  const defaultSelected = useMemo(() => {
    const today = insights.heatmap.find((d) => d.isToday);
    return today ?? insights.heatmap[insights.heatmap.length - 1] ?? null;
  }, [insights.heatmap]);

  const [selectedDate, setSelectedDate] = useState<string | null>(defaultSelected?.date ?? null);

  const selectedDay = useMemo(
    () => insights.heatmap.find((d) => d.date === selectedDate) ?? defaultSelected,
    [insights.heatmap, selectedDate, defaultSelected]
  );

  // Organize 84 chronological days into 12 weekly columns of 7 rows
  const weeks = useMemo(() => {
    const cols: HeatmapDay[][] = [];
    for (let i = 0; i < insights.heatmap.length; i += 7) {
      cols.push(insights.heatmap.slice(i, i + 7));
    }
    return cols;
  }, [insights.heatmap]);

  return (
    <Surface className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-0.5">
          <h2 className="text-base font-semibold text-[#111111]">12-Week Consistency</h2>
          <p className="text-xs text-[#6B7280]">
            Tap any day to inspect earned XP, activity count, or Streak Freeze protection.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-[#6B7280]">
          <Flame className="w-3.5 h-3.5 text-[#C92F3A]" />
          {insights.activeDaysLast84} / {insights.heatmap.length} active days
        </span>
      </div>

      {/* Compact Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="space-y-0.5">
          <p className="text-xs text-[#6B7280]">Best streak ever</p>
          <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
            {insights.bestStreakEver}{' '}
            <span className="text-xs font-sans font-normal text-[#6B7280]">
              {insights.bestStreakEver === 1 ? 'day' : 'days'}
            </span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-[#6B7280]">Active last 30d</p>
          <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
            {insights.activeDaysLast30}{' '}
            <span className="text-xs font-sans font-normal text-[#6B7280]">/ 30</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-[#6B7280]">Skill practice</p>
          <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
            {formatSkillDuration(insights.totalSkillMinutes)}
          </p>
        </div>
        <div className="space-y-0.5 min-w-0">
          <p className="text-xs text-[#6B7280]">Focus opportunity</p>
          <p className="text-sm font-semibold text-[#111111] truncate pt-0.5">
            {insights.focusOpportunity.name}
          </p>
          <p className="text-[11px] font-mono tabular-nums text-[#6B7280]">
            {insights.focusOpportunity.score} pts
          </p>
        </div>
      </div>

      {/* 12-Week x 7-Day Interactive Grid */}
      <div className="overflow-x-auto pb-1">
        <div
          className="inline-grid grid-flow-col gap-1.5 min-w-max"
          role="grid"
          aria-label="84-day consistency heatmap"
        >
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-1.5" role="row">
              {week.map((day) => {
                const isSelected = selectedDay?.date === day.date;
                const label = day.isFrozen
                  ? `${day.date}: Protected by Streak Freeze`
                  : day.count > 0
                    ? `${day.date}: ${day.xpEarned} XP from ${day.count} ${day.count === 1 ? 'action' : 'actions'}`
                    : `${day.date}: No activity recorded`;
                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => setSelectedDate(day.date)}
                    aria-label={label}
                    aria-pressed={isSelected}
                    title={label}
                    className={`h-5 w-5 sm:h-6 sm:w-6 rounded-[5px] transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${getCellClass(
                      day
                    )} ${
                      isSelected
                        ? 'ring-2 ring-[#111111] ring-offset-1 ring-offset-white'
                        : day.isToday
                          ? 'ring-1 ring-[#E5484D]'
                          : ''
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Day Inspector + Legend */}
      <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 min-w-0 text-[#374151]" aria-live="polite">
          {selectedDay ? (
            selectedDay.isFrozen ? (
              <>
                <Snowflake className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                <span>
                  <span className="font-mono tabular-nums font-medium text-[#111111]">
                    {selectedDay.date}
                  </span>{' '}
                  · Protected by Streak Freeze
                </span>
              </>
            ) : (
              <span>
                <span className="font-mono tabular-nums font-medium text-[#111111]">
                  {selectedDay.date}
                </span>
                {selectedDay.isToday ? ' (Today)' : ''} ·{' '}
                {selectedDay.count > 0 ? (
                  <>
                    <span className="font-mono tabular-nums font-medium text-[#C92F3A]">
                      +{selectedDay.xpEarned} XP
                    </span>{' '}
                    · {selectedDay.count} {selectedDay.count === 1 ? 'activity' : 'activities'}
                  </>
                ) : (
                  <span className="text-[#6B7280]">No activity recorded</span>
                )}
              </span>
            )
          ) : null}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280] shrink-0">
          <span>Less</span>
          <span className="h-3 w-3 rounded-[3px] oyl-heat-0" aria-hidden="true" />
          <span className="h-3 w-3 rounded-[3px] oyl-heat-1" aria-hidden="true" />
          <span className="h-3 w-3 rounded-[3px] oyl-heat-2" aria-hidden="true" />
          <span className="h-3 w-3 rounded-[3px] oyl-heat-3" aria-hidden="true" />
          <span className="h-3 w-3 rounded-[3px] oyl-heat-4" aria-hidden="true" />
          <span className="pl-1">More</span>
          <span className="ml-2 h-3 w-3 rounded-[3px] oyl-heat-frozen" aria-hidden="true" />
          <span>Freeze</span>
        </div>
      </div>
    </Surface>
  );
};
