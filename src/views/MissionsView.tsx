import React, { useState } from 'react';
import { Check, Flame, Pencil, Plus, RotateCcw, Sparkles, Trash2, Trophy } from 'lucide-react';
import { ConfirmationDialog, QuestCard } from '../components/DesignSystem';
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
import { computeDailyActionProgress } from '../engine/consistencyEngine';
import {
  ATTRIBUTE_DEFINITIONS,
  DIFFICULTY_XP,
  getAttributeName,
  getPastDateString,
  getSuggestedQuests,
  getTodayDateString,
} from '../engine/progression';
import type { AttributeKey, Mission, MissionDifficulty, MissionType } from '../types/evolve';

export const MissionsView: React.FC = () => {
  const {
    data,
    addMission,
    updateMission,
    completeMission,
    skipMission,
    reopenMission,
    deleteMission,
    awardXp,
  } = useEvolve();
  const [statusFilter, setStatusFilter] = useState<'open' | 'completed' | 'skipped'>('open');
  const [typeFilter, setTypeFilter] = useState<'all' | MissionType>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState<Mission | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Mission | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<MissionType>('daily');
  const [difficulty, setDifficulty] = useState<MissionDifficulty>('medium');
  const [attributeKey, setAttributeKey] = useState<AttributeKey>('discipline');
  const [deadline, setDeadline] = useState('');

  const suggested = getSuggestedQuests(data.preferences.selectedLifeAreas);

  const today = getTodayDateString();
  const dailyActions = computeDailyActionProgress(data, today);
  const todayActionsDone = dailyActions.totalActionsDone;
  const dailyBonusKey = dailyActions.dailyBonusKey;
  const dailyBonusClaimed = dailyActions.dailyBonusClaimed;
  const dailyBonusReady = dailyActions.dailyBonusReady;

  const weekStartDate = getPastDateString(6);
  const last7Set = new Set(Array.from({ length: 7 }, (_, i) => getPastDateString(i)));
  const weekHabitsDone = data.habitLogs.filter((l) => l.completed && last7Set.has(l.date)).length;
  const weekTasksDone = data.dailyPlanTasks.filter((t) => t.completed && last7Set.has(t.date)).length;
  const weekStudyDone = data.studySessions.filter((s) => last7Set.has(s.date)).length;
  const weekWorkoutsDone = data.workouts.filter((w) => last7Set.has(w.date)).length;
  const weeklyActionsDone = weekHabitsDone + weekTasksDone + weekStudyDone + weekWorkoutsDone;
  const currentWeekBucket = (() => {
    const dt = new Date(`${today}T00:00:00`);
    const day = dt.getDay();
    const diff = (day + 6) % 7;
    dt.setDate(dt.getDate() - diff);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;
  })();
  const weeklyBonusKey = `weekly_12_actions_${currentWeekBucket}`;
  const weeklyBonusClaimed = data.xpEvents.some((ev) => ev.idempotencyKey === weeklyBonusKey);
  const weeklyBonusReady = weeklyActionsDone >= 12 && !weeklyBonusClaimed;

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

  const handleClaimWeeklyBonus = () => {
    if (!weeklyBonusReady) return;
    awardXp({
      sourceId: weeklyBonusKey,
      sourceType: 'challenge',
      sourceModule: 'missions',
      idempotencyKey: weeklyBonusKey,
      amount: 250,
      reason: `Weekly Momentum Bonus: 12+ actions completed since ${weekStartDate}`,
      attributeKey: 'productivity',
    });
  };

  const filtered = data.missions.filter((m) => {
    const matchesStatus =
      statusFilter === 'completed'
        ? m.completed
        : statusFilter === 'skipped'
          ? !m.completed && Boolean(m.skipped)
          : !m.completed && !m.skipped;
    const matchesType = typeFilter === 'all' || m.type === typeFilter;
    return matchesStatus && matchesType;
  });

  const openCreate = () => {
    setEditingMission(null);
    setTitle('');
    setDescription('');
    setType('daily');
    setDifficulty('medium');
    setAttributeKey('discipline');
    setDeadline('');
    setModalOpen(true);
  };

  const openEdit = (mission: Mission) => {
    setEditingMission(mission);
    setTitle(mission.title);
    setDescription(mission.description);
    setType(mission.type);
    setDifficulty(mission.difficulty);
    setAttributeKey(mission.attributeKey);
    setDeadline(mission.deadline);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingMission) {
      updateMission(editingMission.id, {
        title,
        description,
        type,
        category: getAttributeName(attributeKey),
        difficulty,
        attributeKey,
        deadline,
      });
    } else {
      addMission({
        title,
        description,
        type,
        category: getAttributeName(attributeKey),
        difficulty,
        attributeKey,
        deadline,
      });
    }
    setEditingMission(null);
    setModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        as="h1"
        title="Quests & Missions"
        subtitle="Turn meaningful effort into clear quests with duplicate-safe XP rewards."
        action={
          <Button size="sm" onClick={openCreate}>
            <Plus className="w-4 h-4" />
            New Mission
          </Button>
        }
      />

      {/* Featured Claimable Retention Missions (Screen #7) */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-gradient-to-br from-[#E5484D] via-[#C92F3A] to-[#991B1B] text-white p-5 space-y-4 shadow-[0_8px_24px_rgba(201,47,58,0.22)]">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] uppercase tracking-[0.12em] text-white/80 font-medium">
                Daily Mission
              </p>
              <h2 className="text-base font-semibold">Complete 3 Actions Today</h2>
              <p className="text-xs text-white/85">
                Habits, tasks, quests, focus logs, workouts, or reflections count. One bonus per day.
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FDE68A]">
              <Sparkles className="w-5 h-5" />
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span>{Math.min(3, todayActionsDone)} / 3 completed</span>
              <span className="font-semibold">+100 XP</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((todayActionsDone / 3) * 100))}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            disabled={!dailyBonusReady}
            onClick={handleClaimDailyBonus}
            className={`w-full min-h-[42px] rounded-lg px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              dailyBonusReady
                ? 'bg-white text-[#C92F3A] hover:bg-white/95'
                : dailyBonusClaimed
                  ? 'bg-white/20 text-white cursor-default'
                  : 'bg-white/15 text-white/80 cursor-not-allowed'
            }`}
          >
            {dailyBonusClaimed
              ? 'Claimed Today ✓'
              : dailyBonusReady
                ? 'Claim +100 XP Bonus'
                : `${Math.max(0, 3 - todayActionsDone)} more action${3 - todayActionsDone === 1 ? '' : 's'} to unlock`}
          </button>
        </div>

        <Surface className="p-5 flex flex-col justify-between gap-4 border-[#DDD6FE] bg-[#F5F3FF]/50">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D28D9] font-medium">
                Weekly Momentum
              </p>
              <h2 className="text-base font-semibold text-[#111111]">
                Complete 12 Actions This Week
              </h2>
              <p className="text-xs text-[#4B5563]">
                Consistent habits, tasks, study logs, and workouts in the last 7 days.
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#DDD6FE] text-[#6D28D9]">
              <Trophy className="w-5 h-5" />
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#4B5563]">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#E5484D]" />
                {Math.min(12, weeklyActionsDone)} / 12 completed
              </span>
              <span className="font-semibold text-[#6D28D9]">+250 XP</span>
            </div>
            <ProgressBar value={Math.min(12, weeklyActionsDone)} max={12} heightClass="h-2" />
          </div>
          <Button
            type="button"
            variant={weeklyBonusReady ? 'primary' : 'outline'}
            size="sm"
            disabled={!weeklyBonusReady}
            onClick={handleClaimWeeklyBonus}
            className="w-full"
          >
            {weeklyBonusClaimed
              ? 'Claimed This Week ✓'
              : weeklyBonusReady
                ? 'Claim +250 XP Bonus'
                : `${Math.max(0, 12 - weeklyActionsDone)} more this week`}
          </Button>
        </Surface>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SegmentedTabs
          ariaLabel="Mission status filter"
          value={statusFilter}
          onChange={setStatusFilter}
          items={[
            { id: 'open', label: 'Active' },
            { id: 'completed', label: 'Completed' },
            { id: 'skipped', label: 'Cancelled' },
          ]}
        />

        <Select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'all' | MissionType)}
          className="w-36 min-h-[38px] text-xs"
          aria-label="Filter by mission type"
        >
          <option value="all">All types</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="personal">Personal</option>
          <option value="learning">Learning</option>
          <option value="fitness">Fitness</option>
          <option value="discipline">Discipline</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={`No ${statusFilter === 'skipped' ? 'cancelled' : statusFilter} missions`}
          description="Create your own mission or add one of the deterministic recommendations aligned to your chosen life areas below."
          action={
            <Button size="sm" onClick={openCreate}>
              Create Mission
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((mission, idx) => (
            <QuestCard
              key={mission.id}
              title={mission.title}
              description={mission.description}
              meta={`${mission.type} · ${mission.difficulty} · ${getAttributeName(mission.attributeKey)}${
                mission.deadline ? ` · Due ${mission.deadline}` : ''
              }`}
              xpReward={mission.xpReward}
              completed={mission.completed}
              featured={statusFilter === 'open' && idx === 0 && mission.type === 'daily'}
              primaryAction={
                <div className="flex flex-wrap items-center gap-2">
                  {!mission.completed && !mission.skipped && (
                    <>
                      <Button size="sm" onClick={() => completeMission(mission.id)}>
                        <Check className="w-3.5 h-3.5" />
                        Complete
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openEdit(mission)}>
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => skipMission(mission.id)}>
                        Cancel
                      </Button>
                    </>
                  )}
                  {!mission.completed && mission.skipped && (
                    <Button variant="outline" size="sm" onClick={() => reopenMission(mission.id)}>
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reopen
                    </Button>
                  )}
                </div>
              }
              secondaryActions={
                <button
                  type="button"
                  onClick={() => setPendingDelete(mission)}
                  className="inline-flex items-center gap-1 min-h-[40px] px-2.5 rounded-lg text-xs text-[#C92F3A] hover:bg-[#FCEEEF] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              }
            />
          ))}
        </div>
      )}

      <section>
        <SectionHeader
          title="Suggested missions for your focus areas"
          subtitle="Rule-based suggestions matched locally—no AI required."
        />
        <div className="grid sm:grid-cols-2 gap-4">
          {suggested.map((tpl) => {
            const exists = data.missions.some((m) => m.title === tpl.title && !m.completed);
            return (
              <Surface key={tpl.key} subtle className="p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs text-[#6B7280] capitalize">
                    {tpl.difficulty} · {getAttributeName(tpl.attributeKey)} ·{' '}
                    <span className="font-mono tabular-nums">
                      +{DIFFICULTY_XP[tpl.difficulty]} XP
                    </span>
                  </p>
                  <p className="text-sm font-semibold text-[#111111]">{tpl.title}</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">{tpl.description}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={exists}
                  onClick={() =>
                    addMission({
                      title: tpl.title,
                      description: tpl.description,
                      type: tpl.type,
                      category: tpl.category,
                      difficulty: tpl.difficulty,
                      attributeKey: tpl.attributeKey,
                      deadline: '',
                    })
                  }
                >
                  {exists ? 'Already Active' : 'Add to Missions'}
                </Button>
              </Surface>
            );
          })}
        </div>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingMission ? 'Edit mission' : 'Create new mission'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">Mission title</label>
            <Input
              required
              placeholder="e.g., Write summary notes on chapter 2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">Description</label>
            <Textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Type</label>
              <Select value={type} onChange={(e) => setType(e.target.value as MissionType)}>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="personal">Personal</option>
                <option value="learning">Learning</option>
                <option value="fitness">Fitness</option>
                <option value="discipline">Discipline</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B7280] mb-1">Difficulty</label>
              <Select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as MissionDifficulty)}
              >
                <option value="easy">Easy (+25 XP)</option>
                <option value="medium">Medium (+50 XP)</option>
                <option value="hard">Hard (+100 XP)</option>
                <option value="elite">Elite (+200 XP)</option>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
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
              <label className="block text-xs font-medium text-[#6B7280] mb-1">
                Deadline (optional)
              </label>
              <Input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" className="w-full">
            {editingMission ? 'Save Changes' : 'Save Mission'}
          </Button>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(pendingDelete)}
        title="Delete quest?"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.title}" from your quests? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteMission(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
