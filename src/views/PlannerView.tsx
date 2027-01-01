import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Pencil, Plus, Trash2 } from 'lucide-react';
import { ConfirmationDialog } from '../components/DesignSystem';
import {
  Button,
  EmptyState,
  IconButton,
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
import { getTodayDateString } from '../engine/progression';
import { toLocalDateString } from '../engine/xpEngine';
import type { DailyPlanTask, TaskPriority } from '../types/evolve';

const TASK_CATEGORIES = ['General', 'Deep Work', 'Learning', 'Fitness', 'Finance', 'Personal'];

function getTomorrowDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return toLocalDateString(d);
}

export const PlannerView: React.FC = () => {
  const {
    data,
    addDailyTask,
    updateDailyTask,
    moveTaskToDate,
    toggleDailyTask,
    deleteDailyTask,
    addWeeklyReview,
    deleteWeeklyReview,
  } = useEvolve();
  const today = getTodayDateString();
  const tomorrow = getTomorrowDateString();
  const [tab, setTab] = useState<'today' | 'upcoming' | 'review'>('today');
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'task' | 'review';
    id: string;
    label: string;
  } | null>(null);

  const [title, setTitle] = useState('');
  const [timeBlock, setTimeBlock] = useState('Morning');
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState('Deep Work');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [deadline, setDeadline] = useState('');
  const [goalId, setGoalId] = useState('');

  const [editingTask, setEditingTask] = useState<DailyPlanTask | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTimeBlock, setEditTimeBlock] = useState('');
  const [editDate, setEditDate] = useState(today);
  const [editCategory, setEditCategory] = useState('General');
  const [editPriority, setEditPriority] = useState<TaskPriority>('medium');
  const [editDeadline, setEditDeadline] = useState('');
  const [editGoalId, setEditGoalId] = useState('');

  const [weekStart, setWeekStart] = useState(today);
  const [wins, setWins] = useState('');
  const [challenges, setChallenges] = useState('');
  const [nextWeekFocus, setNextWeekFocus] = useState('');
  const [rating, setRating] = useState(7);

  const todayTasks = useMemo(
    () => data.dailyPlanTasks.filter((t) => t.date === today),
    [data.dailyPlanTasks, today]
  );
  const todayDone = todayTasks.filter((t) => t.completed).length;
  const todayPct = todayTasks.length > 0 ? Math.round((todayDone / todayTasks.length) * 100) : 0;

  const upcomingTasks = useMemo(
    () =>
      data.dailyPlanTasks
        .filter((t) => t.date !== today)
        .sort((a, b) => a.date.localeCompare(b.date)),
    [data.dailyPlanTasks, today]
  );

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addDailyTask(
      title.trim(),
      timeBlock.trim(),
      date,
      goalId || undefined,
      category,
      priority,
      deadline || undefined
    );
    setTitle('');
    setDeadline('');
    setGoalId('');
  };

  const openEdit = (task: DailyPlanTask) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditTimeBlock(task.timeBlock);
    setEditDate(task.date);
    setEditCategory(task.category ?? 'General');
    setEditPriority(task.priority ?? 'medium');
    setEditDeadline(task.deadline ?? '');
    setEditGoalId(task.goalId ?? '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask || !editTitle.trim()) return;
    updateDailyTask(editingTask.id, {
      title: editTitle.trim(),
      timeBlock: editTimeBlock.trim() || 'Focus Block',
      date: editDate,
      category: editCategory,
      priority: editPriority,
      deadline: editDeadline || undefined,
      goalId: editGoalId || undefined,
    });
    setEditingTask(null);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wins.trim() && !nextWeekFocus.trim()) return;
    addWeeklyReview({
      weekStartDate: weekStart,
      wins: wins.trim(),
      challenges: challenges.trim(),
      nextWeekFocus: nextWeekFocus.trim(),
      rating: Math.min(10, Math.max(1, rating)),
    });
    setWins('');
    setChallenges('');
    setNextWeekFocus('');
  };

  const renderTaskRow = (task: DailyPlanTask) => {
    const moveTarget = task.date === today ? tomorrow : today;
    const moveLabel = task.date === today ? 'Move to tomorrow' : 'Move to today';
    const linkedGoal = task.goalId ? data.goals.find((g) => g.id === task.goalId) : undefined;
    return (
      <div
        key={task.id}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5"
      >
        <button
          type="button"
          onClick={() => toggleDailyTask(task.id)}
          className="flex items-start sm:items-center gap-3 min-w-0 flex-1 text-left min-h-[44px]"
        >
          <span
            className={`mt-0.5 sm:mt-0 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
              task.completed
                ? 'bg-[#E5484D] border-[#E5484D] text-white'
                : 'border-[#D1D5DB] bg-white'
            }`}
          >
            {task.completed && <Check className="w-3.5 h-3.5" />}
          </span>
          <div className="min-w-0 flex-1 space-y-0.5">
            <p
              className={`text-sm font-medium leading-snug break-words ${
                task.completed ? 'line-through text-[#6B7280]' : 'text-[#111111]'
              }`}
            >
              {task.title}
            </p>
            <p className="text-xs text-[#6B7280] leading-relaxed break-words">
              {task.timeBlock} · {task.category ?? 'General'}
              {task.priority ? ` · ${task.priority} priority` : ''}
              {task.deadline ? ` · Due ${task.deadline}` : ''}
              {task.date !== today ? ` · ${task.date}` : ''}
              {linkedGoal ? ` · ${linkedGoal.title}` : ''}
            </p>
          </div>
        </button>
        <div className="flex items-center justify-end gap-1 shrink-0 pl-8 sm:pl-0">
          {!task.completed && (
            <button
              type="button"
              onClick={() => moveTaskToDate(task.id, moveTarget)}
              title={moveLabel}
              className="inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-lg text-[11px] font-medium text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111111] whitespace-nowrap"
            >
              <ArrowRight className="w-3 h-3 shrink-0" />
              <span>{task.date === today ? 'Tomorrow' : 'Today'}</span>
            </button>
          )}
          <IconButton onClick={() => openEdit(task)} aria-label={`Edit ${task.title}`}>
            <Pencil className="w-3.5 h-3.5" />
          </IconButton>
          <IconButton
            tone="danger"
            onClick={() =>
              setPendingDelete({
                kind: 'task',
                id: task.id,
                label: task.title,
              })
            }
            aria-label={`Delete ${task.title}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </IconButton>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Daily Planner & Review"
        subtitle="Organize your priorities, plan ahead, and reflect each week (+15 XP per completed task)."
      />

      <Surface className="p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-[#6B7280]">Today’s task progress ({today})</p>
          <p className="text-xl font-semibold tabular-nums text-[#111111]">
            {todayDone} / {todayTasks.length}{' '}
            <span className="text-sm font-normal text-[#6B7280]">({todayPct}%)</span>
          </p>
        </div>
        <div className="w-full sm:w-56">
          <ProgressBar value={todayPct} max={100} heightClass="h-2" />
        </div>
      </Surface>

      <SegmentedTabs
        ariaLabel="Planner sections"
        value={tab}
        onChange={setTab}
        items={[
          { id: 'today', label: `Today (${todayTasks.length})` },
          { id: 'upcoming', label: `Upcoming & Past (${upcomingTasks.length})` },
          { id: 'review', label: `Weekly Review (${data.weeklyReviews.length})` },
        ]}
      />

      {(tab === 'today' || tab === 'upcoming') && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleAddTask} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Add task</p>
              <Input
                required
                placeholder="e.g., Draft quarterly goal outline"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Scheduled date</label>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Time block</label>
                  <Input
                    placeholder="09:00, Morning"
                    value={timeBlock}
                    onChange={(e) => setTimeBlock(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Priority</label>
                  <Select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </Select>
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Deadline (optional)</label>
                  <Input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Category</label>
                  <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {TASK_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Link goal</label>
                  <Select value={goalId} onChange={(e) => setGoalId(e.target.value)}>
                    <option value="">None</option>
                    {data.goals
                      .filter((g) => !g.completed && !g.archived)
                      .map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.title}
                        </option>
                      ))}
                  </Select>
                </div>
              </div>
              <Button type="submit" size="sm" className="w-full min-h-[44px]">
                <Plus className="w-4 h-4" />
                Add to Planner
              </Button>
            </form>
          </Surface>

          <div className="lg:col-span-7 min-w-0">
            {(tab === 'today' ? todayTasks : upcomingTasks).length === 0 ? (
              <EmptyState
                title={tab === 'today' ? 'No tasks scheduled today' : 'No upcoming or past tasks'}
                description="Use the form to add a time-blocked task connected to your daily priorities or active goals."
              />
            ) : (
              <Surface className="divide-y divide-[#E5E7EB]">
                {(tab === 'today' ? todayTasks : upcomingTasks).map(renderTaskRow)}
              </Surface>
            )}
          </div>
        </div>
      )}

      {tab === 'review' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleSaveReview} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Weekly review (+45 XP)</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Week start</label>
                  <Input
                    type="date"
                    value={weekStart}
                    onChange={(e) => setWeekStart(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Week rating (1–10)</label>
                  <Input
                    type="number"
                    min={1}
                    max={10}
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value) || 7)}
                    className="font-mono tabular-nums"
                  />
                </div>
              </div>
              <Textarea
                rows={2}
                placeholder="Key wins this week"
                value={wins}
                onChange={(e) => setWins(e.target.value)}
              />
              <Textarea
                rows={2}
                placeholder="Obstacles or friction points"
                value={challenges}
                onChange={(e) => setChallenges(e.target.value)}
              />
              <Textarea
                rows={2}
                placeholder="Main focus for next week"
                value={nextWeekFocus}
                onChange={(e) => setNextWeekFocus(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                Save Weekly Review
              </Button>
            </form>
          </Surface>

          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.weeklyReviews.length === 0 ? (
              <EmptyState
                title="No weekly reviews yet"
                description="Reflect once per week to spot patterns and keep next week realistic."
              />
            ) : (
              data.weeklyReviews.map((review) => (
                <Surface key={review.id} className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-mono tabular-nums text-[#6B7280]">
                      Week of {review.weekStartDate} · Rating {review.rating}/10
                    </p>
                    <IconButton
                      aria-label="Delete review"
                      size="sm"
                      tone="danger"
                      onClick={() =>
                        setPendingDelete({
                          kind: 'review',
                          id: review.id,
                          label: `review for week of ${review.weekStartDate}`,
                        })
                      }
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </IconButton>
                  </div>
                  {review.wins && (
                    <p className="text-sm text-[#111111]">
                      <span className="font-medium">Wins:</span> {review.wins}
                    </p>
                  )}
                  {review.challenges && (
                    <p className="text-sm text-[#4B5563]">
                      <span className="font-medium text-[#111111]">Challenges:</span>{' '}
                      {review.challenges}
                    </p>
                  )}
                  {review.nextWeekFocus && (
                    <p className="text-sm text-[#4B5563]">
                      <span className="font-medium text-[#111111]">Next week:</span>{' '}
                      {review.nextWeekFocus}
                    </p>
                  )}
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      <Modal open={Boolean(editingTask)} onClose={() => setEditingTask(null)} title="Edit task">
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <Input
            required
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} />
            <Input
              value={editTimeBlock}
              onChange={(e) => setEditTimeBlock(e.target.value)}
              placeholder="Time block"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as TaskPriority)}
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </Select>
            <Input
              type="date"
              value={editDeadline}
              onChange={(e) => setEditDeadline(e.target.value)}
              aria-label="Deadline"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Select>
            <Select value={editGoalId} onChange={(e) => setEditGoalId(e.target.value)}>
              <option value="">No linked goal</option>
              {data.goals
                .filter((g) => !g.archived)
                .map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title}
                  </option>
                ))}
            </Select>
          </div>
          <Button type="submit" className="w-full">
            Save Changes
          </Button>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(pendingDelete)}
        title={pendingDelete?.kind === 'review' ? 'Delete weekly review?' : 'Delete task?'}
        message={
          pendingDelete
            ? `Remove "${pendingDelete.label}"? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            if (pendingDelete.kind === 'review') deleteWeeklyReview(pendingDelete.id);
            else deleteDailyTask(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
