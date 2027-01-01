import type { EvolveDatabaseSnapshot } from '../types/evolve';
import { getPastDateString } from './progression';
import { getXpEventLocalDate } from './xpEngine';

export interface WeeklyReviewSummary {
  weekDates: string[];
  habitsCompleted: number;
  habitsTarget: number;
  consistencyPercent: number;
  goalsCompletedThisWeek: number;
  studyMinutes: number;
  workoutMinutes: number;
  skillSessionsXp: number;
  xpEarned: number;
  activeDays: number;
  attentionAreas: string[];
  suggestions: string[];
}

export function computeWeeklyReviewSummary(
  data: EvolveDatabaseSnapshot,
  nowDateStr?: string
): WeeklyReviewSummary {
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    if (!nowDateStr) return getPastDateString(6 - i);
    const dt = new Date(`${nowDateStr}T00:00:00`);
    dt.setDate(dt.getDate() - (6 - i));
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });
  const dateSet = new Set(weekDates);

  const activeHabits = data.habits.filter((h) => !h.archived);
  const habitsTarget = activeHabits.reduce((sum, h) => sum + Math.max(1, h.targetDaysPerWeek), 0);
  const habitsCompleted = data.habitLogs.filter(
    (l) => l.completed && dateSet.has(l.date)
  ).length;

  const consistencyPercent =
    habitsTarget > 0
      ? Math.min(100, Math.round((habitsCompleted / habitsTarget) * 100))
      : 0;

  const goalsCompletedThisWeek = data.goals.filter(
    (g) => g.completed && g.completedAt && dateSet.has(g.completedAt.slice(0, 10))
  ).length;

  const studyMinutes = data.studySessions
    .filter((s) => dateSet.has(s.date))
    .reduce((sum, s) => sum + Math.max(0, s.durationMinutes), 0);

  const workoutMinutes = data.workouts
    .filter((w) => dateSet.has(w.date))
    .reduce((sum, w) => sum + Math.max(0, w.durationMinutes), 0);

  let xpEarned = 0;
  let skillSessionsXp = 0;
  const activeDaySet = new Set<string>();

  for (const log of data.habitLogs) {
    if (log.completed && dateSet.has(log.date)) activeDaySet.add(log.date);
  }
  for (const ev of data.xpEvents) {
    const d = getXpEventLocalDate(ev);
    if (!dateSet.has(d)) continue;
    xpEarned += ev.amount;
    if (ev.amount > 0) activeDaySet.add(d);
    if (ev.sourceType === 'skill') skillSessionsXp += ev.amount;
  }

  const attentionAreas: string[] = [];
  const suggestions: string[] = [];

  if (activeHabits.length === 0) {
    attentionAreas.push('No active habits scheduled yet');
    suggestions.push('Add one small 2-minute daily habit to anchor your routine.');
  } else if (consistencyPercent < 50) {
    attentionAreas.push(`Habit consistency is ${consistencyPercent}% (${habitsCompleted}/${habitsTarget})`);
    suggestions.push('Trim weekly targets or rely on the 2-Min version on busy days.');
  }

  if (studyMinutes === 0) {
    attentionAreas.push('No learning sessions logged this week');
    suggestions.push('Schedule one 20-minute study block in your Daily Planner.');
  }

  if (workoutMinutes === 0) {
    attentionAreas.push('No movement or workout logs this week');
    suggestions.push('Start with a 10-minute walk or mobility session.');
  }

  if (data.journalEntries.filter((j) => dateSet.has(j.date)).length === 0) {
    suggestions.push('Write a short one-line daily reflection to capture what moved forward.');
  }

  if (suggestions.length === 0) {
    suggestions.push('Steady rhythm across habits, learning, and movement—keep your targets sustainable.');
  }

  return {
    weekDates,
    habitsCompleted,
    habitsTarget,
    consistencyPercent,
    goalsCompletedThisWeek,
    studyMinutes,
    workoutMinutes,
    skillSessionsXp,
    xpEarned,
    activeDays: activeDaySet.size,
    attentionAreas,
    suggestions,
  };
}
