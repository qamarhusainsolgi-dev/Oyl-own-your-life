import React, { useState } from 'react';
import { Archive, Check, Pause, Pencil, Play, Plus, Trash2 } from 'lucide-react';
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
import { getTodayDateString } from '../engine/progression';
import type { Goal, GoalStatus, GoalTimeframe } from '../types/evolve';

const GOAL_CATEGORIES = ['Personal', 'Learning', 'Fitness', 'Finance', 'Career', 'Social', 'Creative', 'Mental'];

const GOAL_STATUS_LABELS: Record<GoalStatus, string> = {
  not_started: 'Not Started',
  active: 'Active',
  paused: 'Paused',
  completed: 'Completed',
};

function resolveGoalStatus(goal: Goal): GoalStatus {
  if (goal.completed) return 'completed';
  if (goal.paused) return 'paused';
  if (goal.status) return goal.status;
  const hasMilestoneDone = goal.milestones.some((m) => m.completed);
  return goal.progress === 0 && !hasMilestoneDone ? 'not_started' : 'active';
}

export const GoalsView: React.FC = () => {
  const {
    data,
    addGoal,
    updateGoal,
    addGoalMilestone,
    toggleGoalMilestone,
    toggleGoalComplete,
    toggleGoalPause,
    setGoalStatus,
    archiveGoal,
    deleteGoal,
  } = useEvolve();
  const [statusFilter, setStatusFilter] = useState<'active' | 'completed' | 'archived' | 'all'>('active');
  const [timeframeFilter, setTimeframeFilter] = useState<'all' | GoalTimeframe>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [confirmDeleteGoal, setConfirmDeleteGoal] = useState<Goal | null>(null);
  const [newMilestoneMap, setNewMilestoneMap] = useState<Record<string, string>>({});

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timeframe, setTimeframe] = useState<GoalTimeframe>('monthly');
  const [category, setCategory] = useState('Personal');
  const [targetDate, setTargetDate] = useState('');
  const [progress, setProgress] = useState(0);
  const [milestonesText, setMilestonesText] = useState('');

  const filtered = data.goals.filter((g) => {
    const isArchived = Boolean(g.archived);
    const matchesStatus =
      statusFilter === 'archived'
        ? isArchived
        : statusFilter === 'all'
          ? !isArchived
          : statusFilter === 'completed'
            ? !isArchived && g.completed
            : !isArchived && !g.completed;
    const matchesTime = timeframeFilter === 'all' || g.timeframe === timeframeFilter;
    return matchesStatus && matchesTime;
  });

  const openCreate = () => {
    setEditingGoal(null);
    setTitle('');
    setDescription('');
    setTimeframe('monthly');
    setCategory('Personal');
    setTargetDate('');
    setProgress(0);
    setMilestonesText('');
    setModalOpen(true);
  };

  const openEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setTitle(goal.title);
    setDescription(goal.description);
    setTimeframe(goal.timeframe);
    setCategory(goal.category);
    setTargetDate(goal.targetDate);
    setProgress(goal.progress);
    setMilestonesText('');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingGoal) {
      updateGoal(editingGoal.id, {
        title,
        description,
        timeframe,
        category,
        targetDate,
        progress: editingGoal.milestones.length === 0 ? progress : editingGoal.progress,
      });
    } else {
      addGoal({
        title,
        description,
        timeframe,
        category,
        targetDate,
        milestones: milestonesText.split('\n'),
      });
    }
    setModalOpen(false);
    setEditingGoal(null);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Goals & Milestones"
        subtitle="Set clear outcomes, break them into checkable steps, and move forward steadily."
        action={
          <Button size="sm" onClick={openCreate}>
            <Plus className="w-4 h-4" />
            New Goal
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SegmentedTabs
          ariaLabel="Goal status filter"
          value={statusFilter}
          onChange={setStatusFilter}
          items={[
            {
              id: 'active',
              label: `Active (${data.goals.filter((g) => !g.archived && !g.completed).length})`,
            },
            {
              id: 'completed',
              label: `Completed (${data.goals.filter((g) => !g.archived && g.completed).length})`,
            },
            {
              id: 'archived',
              label: `Archived (${data.goals.filter((g) => g.archived).length})`,
            },
            { id: 'all', label: 'All' },
          ]}
        />

        <Select
          value={timeframeFilter}
          onChange={(e) => setTimeframeFilter(e.target.value as 'all' | GoalTimeframe)}
          className="w-full sm:w-44 min-h-[40px] text-xs"
          aria-label="Filter by timeframe"
        >
          <option value="all">All horizons</option>
          <option value="daily">Daily</option>
          <option value="weekly">Short-term (Weekly)</option>
          <option value="monthly">Medium-term (Monthly)</option>
          <option value="long_term">Long-term</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No goals match this filter"
          description="Set a realistic goal and break it down into checkable milestones. Each milestone earns +30 XP."
          action={
            <Button size="sm" onClick={openCreate}>
              Create First Goal
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((goal) => {
            const currentStatus = resolveGoalStatus(goal);
            const horizonLabel =
              goal.timeframe === 'weekly'
                ? 'Short-term'
                : goal.timeframe === 'monthly'
                  ? 'Medium-term'
                  : goal.timeframe === 'long_term'
                    ? 'Long-term'
                    : 'Daily';
            return (
            <Surface key={goal.id} className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="text-xs text-[#6B7280] leading-relaxed break-words">
                    {horizonLabel} · {goal.category} · {GOAL_STATUS_LABELS[currentStatus]}
                    {goal.targetDate ? (
                      <>
                        {' · '}
                        <span
                          className={
                            !goal.completed && goal.targetDate < getTodayDateString()
                              ? 'font-medium text-[#C92F3A]'
                              : 'font-mono tabular-nums'
                          }
                        >
                          {!goal.completed && goal.targetDate < getTodayDateString()
                            ? `Overdue (${goal.targetDate})`
                            : `Due ${goal.targetDate}`}
                        </span>
                      </>
                    ) : null}
                    {goal.archived ? ' · Archived' : ''}
                  </p>
                  <h3 className="text-base font-semibold text-[#111111] break-words">{goal.title}</h3>
                  {goal.description && (
                    <p className="text-sm text-[#4B5563] leading-relaxed break-words">{goal.description}</p>
                  )}
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  <Select
                    value={currentStatus}
                    onChange={(e) => setGoalStatus(goal.id, e.target.value as GoalStatus)}
                    aria-label={`Status for ${goal.title}`}
                    className="flex-1 sm:flex-initial sm:w-32 min-h-[40px] text-xs"
                  >
                    <option value="not_started">Not Started</option>
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                    <option value="completed">Completed</option>
                  </Select>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#111111] w-11 text-right shrink-0">
                    {goal.progress}%
                  </span>
                </div>
              </div>

              <ProgressBar value={goal.progress} max={100} heightClass="h-2" />

              {goal.milestones.length > 0 && (
                <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
                  {goal.milestones.map((ms) => (
                    <button
                      key={ms.id}
                      type="button"
                      onClick={() => toggleGoalMilestone(goal.id, ms.id)}
                      className="w-full flex items-center gap-3 py-3 min-h-[44px] text-left hover:bg-[#FAFAFA] transition-colors"
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          ms.completed
                            ? 'bg-[#E5484D] border-[#E5484D] text-white'
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {ms.completed && <Check className="w-3 h-3" />}
                      </span>
                      <span
                        className={`text-sm ${
                          ms.completed ? 'line-through text-[#6B7280]' : 'text-[#111111]'
                        }`}
                      >
                        {ms.title}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {!goal.completed && (
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a milestone..."
                    value={newMilestoneMap[goal.id] ?? ''}
                    onChange={(e) =>
                      setNewMilestoneMap((prev) => ({ ...prev, [goal.id]: e.target.value }))
                    }
                    className="min-h-[40px] text-xs"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const val = (newMilestoneMap[goal.id] ?? '').trim();
                      if (!val) return;
                      addGoalMilestone(goal.id, val);
                      setNewMilestoneMap((prev) => ({ ...prev, [goal.id]: '' }));
                    }}
                  >
                    Add
                  </Button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5E7EB]">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant={goal.completed ? 'outline' : 'secondary'}
                    onClick={() => toggleGoalComplete(goal.id)}
                  >
                    {goal.completed ? 'Reopen' : 'Complete'}
                  </Button>
                  {!goal.completed && (
                    <Button size="sm" variant="ghost" onClick={() => toggleGoalPause(goal.id)}>
                      {goal.paused ? (
                        <Play className="w-3.5 h-3.5" />
                      ) : (
                        <Pause className="w-3.5 h-3.5" />
                      )}
                      {goal.paused ? 'Resume' : 'Pause'}
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => openEdit(goal)}>
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => archiveGoal(goal.id, !goal.archived)}
                  >
                    <Archive className="w-3.5 h-3.5" />
                    {goal.archived ? 'Restore' : 'Archive'}
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteGoal(goal)}
                  className="inline-flex items-center gap-1 min-h-[38px] px-2 text-xs text-[#C92F3A] hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </Surface>
            );
          })}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingGoal ? 'Edit goal' : 'Create new goal'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">Goal title</label>
            <Input
              required
              placeholder="e.g., Ship my first portfolio project"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">Description</label>
            <Textarea
              rows={2}
              placeholder="Optional context or definition of done"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Horizon</label>
              <Select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as GoalTimeframe)}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Short-term (Weekly)</option>
                <option value="monthly">Medium-term (Monthly)</option>
                <option value="long_term">Long-term</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Category</label>
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                {GOAL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Target date</label>
              <Input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
              />
            </div>
          </div>
          {editingGoal && editingGoal.milestones.length === 0 ? (
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">
                Progress ({progress}%)
              </label>
              <Input
                type="number"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                className="font-mono tabular-nums"
              />
            </div>
          ) : !editingGoal ? (
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">
                Milestones (one per line)
              </label>
              <Textarea
                rows={3}
                placeholder={'Define scope\nBuild core version\nTest and publish'}
                value={milestonesText}
                onChange={(e) => setMilestonesText(e.target.value)}
              />
            </div>
          ) : null}
          <Button type="submit" className="w-full">
            {editingGoal ? 'Save Changes' : 'Save Goal'}
          </Button>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(confirmDeleteGoal)}
        title="Delete goal?"
        message={`Permanently remove "${confirmDeleteGoal?.title ?? ''}" and its milestones? Past XP ledger history remains safely preserved.`}
        confirmLabel="Confirm Delete"
        onCancel={() => setConfirmDeleteGoal(null)}
        onConfirm={() => {
          if (confirmDeleteGoal) deleteGoal(confirmDeleteGoal.id);
          setConfirmDeleteGoal(null);
        }}
      />
    </div>
  );
};
