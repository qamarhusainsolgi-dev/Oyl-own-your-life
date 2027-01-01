import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ConfirmationDialog } from '../components/DesignSystem';
import { OylBarChart } from '../components/Charts';
import {
  Button,
  EmptyState,
  IconButton,
  Input,
  ProgressBar,
  SectionHeader,
  Select,
  Surface,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getPastDateString, getTodayDateString } from '../engine/progression';
import type { WorkoutLog } from '../types/evolve';

export const FitnessView: React.FC = () => {
  const { data, addWorkout, deleteWorkout, savePhysicalDailyLog, addGoal } = useEvolve();
  const today = getTodayDateString();
  const existingToday = data.physicalLogs.find((l) => l.date === today);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<WorkoutLog['type']>('strength');
  const [durationMinutes, setDurationMinutes] = useState(40);
  const [intensity, setIntensity] = useState<WorkoutLog['intensity']>('moderate');
  const [workoutDate, setWorkoutDate] = useState(today);

  const [steps, setSteps] = useState(existingToday?.steps ?? 0);
  const [sleepHours, setSleepHours] = useState(existingToday?.sleepHours ?? 7);
  const [weightKg, setWeightKg] = useState(
    existingToday?.weightKg !== undefined ? String(existingToday.weightKg) : ''
  );
  const [energyLevel, setEnergyLevel] = useState(existingToday?.energyLevel ?? 3);
  const [savedNotice, setSavedNotice] = useState(false);

  const [goalTitle, setGoalTitle] = useState('');
  const [goalTargetDate, setGoalTargetDate] = useState('');
  const [pendingDelete, setPendingDelete] = useState<WorkoutLog | null>(null);

  const fitnessGoals = useMemo(
    () => data.goals.filter((g) => !g.archived && g.category.toLowerCase() === 'fitness'),
    [data.goals]
  );

  const weeklyStats = useMemo(() => {
    const last7Dates = Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i));
    const last7Set = new Set(last7Dates);
    const weeklyWorkouts = data.workouts.filter((w) => last7Set.has(w.date));
    const dailyBars = last7Dates.map((dateStr) => {
      const mins = data.workouts
        .filter((w) => w.date === dateStr)
        .reduce((sum, w) => sum + w.durationMinutes, 0);
      const parsed = new Date(`${dateStr}T00:00:00`);
      const label = Number.isNaN(parsed.getTime())
        ? dateStr.slice(8)
        : ['S', 'M', 'T', 'W', 'T', 'F', 'S'][parsed.getDay()];
      return { label, value: mins };
    });
    return {
      workouts: weeklyWorkouts.length,
      minutes: weeklyWorkouts.reduce((sum, w) => sum + w.durationMinutes, 0),
      dailyBars,
    };
  }, [data.workouts]);

  const totalWorkoutMinutes = useMemo(
    () => data.workouts.reduce((sum, w) => sum + w.durationMinutes, 0),
    [data.workouts]
  );

  const handleAddFitnessGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    addGoal({
      title: goalTitle.trim(),
      description: '',
      timeframe: 'monthly',
      category: 'Fitness',
      targetDate: goalTargetDate,
      milestones: [],
    });
    setGoalTitle('');
    setGoalTargetDate('');
  };

  const handleWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addWorkout({
      title: title.trim(),
      type,
      durationMinutes: Math.max(5, durationMinutes),
      intensity,
      notes: '',
      date: workoutDate || today,
    });
    setTitle('');
  };

  const handleDailyLog = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedWeight = weightKg.trim() !== '' ? Number(weightKg) : undefined;
    savePhysicalDailyLog({
      date: today,
      steps: Math.max(0, steps),
      sleepHours: Math.max(0, sleepHours),
      weightKg:
        parsedWeight !== undefined && Number.isFinite(parsedWeight) && parsedWeight > 0
          ? parsedWeight
          : undefined,
      energyLevel: Math.min(5, Math.max(1, energyLevel)),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        as="h1"
        title="Fitness & Energy"
        subtitle="Log workouts, movement, sleep, and energy baselines. For personal tracking only—not medical advice."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Last 7 days</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {weeklyStats.minutes}{' '}
            <span className="text-xs font-sans font-normal text-[#6B7280]">min</span>
          </p>
          <p className="text-xs text-[#6B7280] font-mono tabular-nums">
            {weeklyStats.workouts} {weeklyStats.workouts === 1 ? 'workout' : 'workouts'}
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Total workouts</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {data.workouts.length}
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Total active min</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {totalWorkoutMinutes}
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Daily check-ins</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {data.physicalLogs.length}
          </p>
        </Surface>
      </div>

      <Surface className="p-5 space-y-3">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <p className="text-xs text-[#6B7280]">This week</p>
            <p className="text-lg font-semibold text-[#111111] font-mono tabular-nums">
              {weeklyStats.workouts} {weeklyStats.workouts === 1 ? 'workout' : 'workouts'} ·{' '}
              {weeklyStats.minutes} min
            </p>
          </div>
          <span className="text-xs text-[#6B7280]">Minutes / day</span>
        </div>
        <OylBarChart data={weeklyStats.dailyBars} height={110} unit="m" />
      </Surface>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <Surface className="lg:col-span-5 p-5">
          <form onSubmit={handleWorkout} className="space-y-3.5">
            <p className="text-sm font-semibold text-[#111111]">Log workout</p>
            <Input
              required
              placeholder="e.g., Full-body strength or brisk walk"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Type</label>
                <Select
                  value={type}
                  onChange={(e) => setType(e.target.value as WorkoutLog['type'])}
                >
                  <option value="strength">Strength</option>
                  <option value="cardio">Cardio</option>
                  <option value="mobility">Mobility</option>
                  <option value="sport">Sport</option>
                  <option value="other">Other</option>
                </Select>
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Intensity</label>
                <Select
                  value={intensity}
                  onChange={(e) => setIntensity(e.target.value as WorkoutLog['intensity'])}
                >
                  <option value="low">Low (+25 XP)</option>
                  <option value="moderate">Moderate (+40 XP)</option>
                  <option value="high">High (+60 XP)</option>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Duration (minutes)</label>
                <Input
                  type="number"
                  min={5}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || 30)}
                  className="font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Date</label>
                <Input
                  type="date"
                  value={workoutDate}
                  onChange={(e) => setWorkoutDate(e.target.value)}
                  className="font-mono tabular-nums"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" size="sm">
              Log Workout
            </Button>
          </form>
        </Surface>

        <Surface className="lg:col-span-7 p-5">
          <form onSubmit={handleDailyLog} className="space-y-4">
            <p className="text-sm font-semibold text-[#111111]">Today’s baseline ({today})</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Steps</label>
                <Input
                  type="number"
                  min={0}
                  value={steps}
                  onChange={(e) => setSteps(Number(e.target.value) || 0)}
                  className="font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Sleep (hours)</label>
                <Input
                  type="number"
                  min={0}
                  max={24}
                  step={0.5}
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value) || 0)}
                  className="font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Weight (kg, optional)</label>
                <Input
                  type="number"
                  min={0}
                  step={0.1}
                  placeholder="—"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Energy (1–5)</label>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={energyLevel}
                  onChange={(e) => setEnergyLevel(Number(e.target.value) || 3)}
                  className="font-mono tabular-nums"
                />
              </div>
            </div>
            <Button type="submit" variant="outline" size="sm">
              {savedNotice ? 'Saved for Today' : 'Save Daily Baseline'}
            </Button>
          </form>
        </Surface>
      </div>

      {/* Fitness Goals connected to the shared Goals store */}
      <section className="space-y-3">
        <SectionHeader
          title="Physical goals"
          subtitle="Stored directly in your Goals module under the Fitness category."
        />
        <Surface className="p-4 space-y-3">
          <form onSubmit={handleAddFitnessGoal} className="grid sm:grid-cols-12 gap-2.5">
            <Input
              required
              placeholder="Add a custom physical goal (e.g., Walk 8,000 steps 5x/wk)"
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              className="sm:col-span-7 min-h-[40px] text-xs"
            />
            <Input
              type="date"
              value={goalTargetDate}
              onChange={(e) => setGoalTargetDate(e.target.value)}
              className="sm:col-span-3 min-h-[40px] text-xs font-mono tabular-nums"
              aria-label="Target date"
            />
            <Button type="submit" size="sm" variant="outline" className="sm:col-span-2 min-h-[40px]">
              <Plus className="w-3.5 h-3.5" />
              Add
            </Button>
          </form>
          {fitnessGoals.length === 0 ? (
            <p className="text-xs text-[#6B7280]">
              No active Fitness goals yet. Add one here or assign any goal to the Fitness category.
            </p>
          ) : (
            <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
              {fitnessGoals.map((goal) => {
                const statusLabel =
                  goal.status === 'completed' || goal.completed
                    ? 'Completed'
                    : goal.status === 'paused' || goal.paused
                      ? 'Paused'
                      : `${goal.progress}%`;
                return (
                  <div key={goal.id} className="py-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-[#111111] truncate">{goal.title}</p>
                      <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0">
                        {statusLabel}
                      </span>
                    </div>
                    <ProgressBar value={goal.progress} max={100} heightClass="h-1.5" />
                  </div>
                );
              })}
            </div>
          )}
        </Surface>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 min-w-0">
          <SectionHeader title="Recent workouts" />
          {data.workouts.length === 0 ? (
            <EmptyState
              title="No workouts logged yet"
              description="Record strength, cardio, mobility, or sport sessions to build Physical Fitness."
            />
          ) : (
            <Surface className="divide-y divide-[#E5E7EB]">
              {data.workouts.slice(0, 20).map((w) => (
                <div
                  key={w.id}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-4 py-3 text-sm"
                >
                  <div className="min-w-0 flex-1 basis-36">
                    <p className="font-medium text-[#111111] break-words leading-snug">{w.title}</p>
                    <p className="text-xs text-[#6B7280] capitalize">
                      {w.type} · {w.intensity} intensity
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-auto">
                    <span className="font-mono text-xs tabular-nums text-[#6B7280] whitespace-nowrap">
                      {w.durationMinutes} min · {w.date}
                    </span>
                    <IconButton
                      tone="danger"
                      onClick={() => setPendingDelete(w)}
                      aria-label={`Delete ${w.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </IconButton>
                  </div>
                </div>
              ))}
            </Surface>
          )}
        </section>

        <section className="lg:col-span-5 min-w-0">
          <SectionHeader title="Daily activity history" />
          {data.physicalLogs.length === 0 ? (
            <EmptyState
              title="No daily logs saved yet"
              description="Save today’s steps, sleep, weight, or energy above to begin building your personal baseline history."
            />
          ) : (
            <Surface className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E5E7EB] text-[#6B7280]">
                  <tr>
                    <th className="px-3 py-2.5 font-medium">Date</th>
                    <th className="px-3 py-2.5 font-medium text-right">Steps</th>
                    <th className="px-3 py-2.5 font-medium text-right">Sleep</th>
                    <th className="px-3 py-2.5 font-medium text-right">Wt</th>
                    <th className="px-3 py-2.5 font-medium text-right">Energy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] font-mono tabular-nums">
                  {data.physicalLogs.slice(0, 14).map((log) => (
                    <tr key={log.id} className="text-[#111111]">
                      <td className="px-3 py-2.5 whitespace-nowrap">{log.date}</td>
                      <td className="px-3 py-2.5 text-right">{log.steps.toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right">{log.sleepHours}h</td>
                      <td className="px-3 py-2.5 text-right text-[#6B7280]">
                        {log.weightKg !== undefined ? `${log.weightKg}kg` : '—'}
                      </td>
                      <td className="px-3 py-2.5 text-right">{log.energyLevel}/5</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Surface>
          )}
        </section>
      </div>

      <ConfirmationDialog
        open={Boolean(pendingDelete)}
        title="Delete workout?"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.title}" (${pendingDelete.date}) from your workout history? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteWorkout(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
