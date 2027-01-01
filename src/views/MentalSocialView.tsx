import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Sparkles, Target, Trash2 } from 'lucide-react';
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
import type { JournalEntry, PersonalChallenge } from '../types/evolve';

export const MentalSocialView: React.FC = () => {
  const {
    data,
    addGoal,
    addJournalEntry,
    updateJournalEntry,
    deleteJournalEntry,
    addPersonalChallenge,
    advanceChallengeDay,
    deletePersonalChallenge,
  } = useEvolve();
  const [tab, setTab] = useState<'journal' | 'challenges'>('journal');
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'journal' | 'challenge';
    id: string;
    label: string;
  } | null>(null);

  const [mood, setMood] = useState(3);
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [communicationPractice, setCommunicationPractice] = useState('');

  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [editMood, setEditMood] = useState(3);
  const [editReflection, setEditReflection] = useState('');
  const [editGratitude, setEditGratitude] = useState('');
  const [editComm, setEditComm] = useState('');

  const [chTitle, setChTitle] = useState('');
  const [chArea, setChArea] = useState<PersonalChallenge['area']>('confidence');
  const [chDays, setChDays] = useState(7);

  const [goalTitle, setGoalTitle] = useState('');
  const [goalCategory, setGoalCategory] = useState<'Mental' | 'Social'>('Mental');

  const mentalSocialGoals = useMemo(
    () =>
      data.goals.filter(
        (g) => !g.archived && ['mental', 'social'].includes(g.category.toLowerCase())
      ),
    [data.goals]
  );

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    addGoal({
      title: goalTitle.trim(),
      description: '',
      timeframe: 'monthly',
      category: goalCategory,
      targetDate: '',
      milestones: [],
    });
    setGoalTitle('');
  };

  const handleJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflection.trim()) return;
    addJournalEntry({
      date: getTodayDateString(),
      mood,
      reflection: reflection.trim(),
      gratitude: gratitude.trim(),
      communicationPractice: communicationPractice.trim(),
      confidenceExercise: '',
    });
    setReflection('');
    setGratitude('');
    setCommunicationPractice('');
  };

  const openEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setEditMood(entry.mood);
    setEditReflection(entry.reflection);
    setEditGratitude(entry.gratitude);
    setEditComm(entry.communicationPractice);
  };

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEntry || !editReflection.trim()) return;
    updateJournalEntry(editingEntry.id, {
      mood: Math.min(5, Math.max(1, editMood)),
      reflection: editReflection.trim(),
      gratitude: editGratitude.trim(),
      communicationPractice: editComm.trim(),
    });
    setEditingEntry(null);
  };

  const handleChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chTitle.trim()) return;
    addPersonalChallenge({
      title: chTitle.trim(),
      area: chArea,
      durationDays: Math.max(1, chDays),
    });
    setChTitle('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Mental & Social"
        subtitle="Private reflections, gratitude, and practical confidence challenges kept solely on your device."
      />

      {(() => {
        const todayStr = getTodayDateString();
        const todayEntry = data.journalEntries.find((e) => e.date === todayStr);
        return (
          <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_2px_10px_rgba(109,40,217,0.06)]">
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6D28D9] text-white shadow-sm">
                <Sparkles className="w-4 h-4" />
              </span>
              <div className="space-y-1 min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#6D28D9]">Today&apos;s Reflection</p>
                <p className="text-sm font-medium text-[#12131A] leading-snug line-clamp-2 break-words">
                  {todayEntry
                    ? todayEntry.reflection
                    : 'Pause for 60 seconds and capture one honest thought from today (+25 XP).'}
                </p>
                {todayEntry?.gratitude && (
                  <p className="text-xs text-[#373A47] line-clamp-2 break-words">
                    Gratitude: {todayEntry.gratitude}
                  </p>
                )}
              </div>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#6D28D9] shrink-0">
              {todayEntry ? `Check-in ${todayEntry.mood}/5` : todayStr}
            </span>
          </div>
        );
      })()}

      <SegmentedTabs
        ariaLabel="Mental and social sections"
        value={tab}
        onChange={setTab}
        items={[
          { id: 'journal', label: 'Reflection Journal' },
          { id: 'challenges', label: 'Challenges' },
        ]}
      />

      {tab === 'journal' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleJournal} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">New reflection (+25 XP)</p>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">
                  Personal check-in note (1–5)
                </label>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={mood}
                  onChange={(e) => setMood(Math.min(5, Math.max(1, Number(e.target.value) || 3)))}
                  className="font-mono tabular-nums"
                />
              </div>
              <Textarea
                required
                rows={4}
                placeholder="What went well today, and what deserves a calm adjustment tomorrow?"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
              />
              <Input
                placeholder="One thing I appreciate today (optional)"
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
              />
              <Input
                placeholder="Communication practice note (optional)"
                value={communicationPractice}
                onChange={(e) => setCommunicationPractice(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                Save Reflection
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.journalEntries.length === 0 ? (
              <EmptyState
                title="No journal entries yet"
                description="Everything written here stays strictly inside your device’s IndexedDB."
              />
            ) : (
              data.journalEntries.map((entry) => (
                <Surface key={entry.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-mono tabular-nums text-[#6B7280]">
                      {entry.date} · Check-in {entry.mood}/5
                    </p>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <IconButton onClick={() => openEditEntry(entry)} aria-label="Edit reflection">
                        <Pencil className="w-3.5 h-3.5" />
                      </IconButton>
                      <IconButton
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'journal',
                            id: entry.id,
                            label: `reflection from ${entry.date}`,
                          })
                        }
                        aria-label="Delete reflection"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  <p className="text-sm text-[#111111] whitespace-pre-wrap leading-relaxed">
                    {entry.reflection}
                  </p>
                  {entry.gratitude && (
                    <p className="text-xs text-[#4B5563]">Gratitude: {entry.gratitude}</p>
                  )}
                  {entry.communicationPractice && (
                    <p className="text-xs text-[#4B5563]">
                      Communication: {entry.communicationPractice}
                    </p>
                  )}
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'challenges' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleChallenge} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Create challenge</p>
              <Input
                required
                placeholder="e.g., Speak up once in every meeting"
                value={chTitle}
                onChange={(e) => setChTitle(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-3">
                <Select
                  value={chArea}
                  onChange={(e) => setChArea(e.target.value as PersonalChallenge['area'])}
                >
                  <option value="confidence">Confidence</option>
                  <option value="communication">Communication</option>
                  <option value="emotional">Emotional</option>
                  <option value="mindset">Mindset</option>
                </Select>
                <Input
                  type="number"
                  min={1}
                  max={90}
                  value={chDays}
                  onChange={(e) => setChDays(Number(e.target.value) || 7)}
                  className="font-mono tabular-nums"
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                Start Challenge
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.personalChallenges.length === 0 ? (
              <EmptyState
                title="No personal challenges yet"
                description="Finishing a multi-day challenge earns +100 XP."
              />
            ) : (
              data.personalChallenges.map((ch) => (
                <Surface key={ch.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280] capitalize">
                        {ch.area} · {ch.completed ? 'Completed' : 'In progress'}
                      </p>
                      <p className="text-sm font-semibold text-[#111111] truncate">{ch.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                        {ch.completedDays} / {ch.durationDays} days
                      </span>
                      <IconButton
                        aria-label={`Delete ${ch.title}`}
                        size="sm"
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'challenge',
                            id: ch.id,
                            label: ch.title,
                          })
                        }
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  <ProgressBar value={ch.completedDays} max={ch.durationDays} heightClass="h-1.5" />
                  {!ch.completed && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => advanceChallengeDay(ch.id)}
                    >
                      Log +1 Day
                    </Button>
                  )}
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      {/* Linked Mental & Social Goals (single source of truth in data.goals) */}
      <section className="space-y-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9]">
            <Target className="w-4 h-4" />
          </span>
          <SectionHeader
            title="Mental & social goals"
            subtitle="Stored directly in your Goals module under the Mental or Social category."
          />
        </div>
        <Surface className="p-4 space-y-3">
          <form onSubmit={handleAddGoal} className="grid sm:grid-cols-12 gap-2.5">
            <Input
              required
              placeholder="Add a personal mental or social goal..."
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              className="sm:col-span-7 min-h-[40px] text-xs"
            />
            <Select
              value={goalCategory}
              onChange={(e) => setGoalCategory(e.target.value as 'Mental' | 'Social')}
              className="sm:col-span-3 min-h-[40px] text-xs"
              aria-label="Goal category"
            >
              <option value="Mental">Mental</option>
              <option value="Social">Social</option>
            </Select>
            <Button type="submit" size="sm" variant="outline" className="sm:col-span-2 min-h-[40px]">
              <Plus className="w-3.5 h-3.5" />
              Add
            </Button>
          </form>
          {mentalSocialGoals.length === 0 ? (
            <p className="text-xs text-[#6B7280]">
              No active Mental or Social goals yet. Add one here or assign any goal to those
              categories.
            </p>
          ) : (
            <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
              {mentalSocialGoals.map((goal) => (
                <div key={goal.id} className="py-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">{goal.category}</p>
                      <p className="text-sm font-medium text-[#111111] truncate">{goal.title}</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0">
                      {goal.status === 'completed' || goal.completed
                        ? 'Completed'
                        : goal.status === 'paused' || goal.paused
                          ? 'Paused'
                          : `${goal.progress}%`}
                    </span>
                  </div>
                  <ProgressBar value={goal.progress} max={100} heightClass="h-1.5" />
                </div>
              ))}
            </div>
          )}
        </Surface>
      </section>

      <Modal
        open={Boolean(editingEntry)}
        onClose={() => setEditingEntry(null)}
        title="Edit reflection"
      >
        <form onSubmit={handleSaveEntry} className="space-y-3.5">
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">
              Personal check-in note (1–5)
            </label>
            <Input
              type="number"
              min={1}
              max={5}
              value={editMood}
              onChange={(e) => setEditMood(Number(e.target.value) || 3)}
              className="font-mono tabular-nums"
            />
          </div>
          <Textarea
            required
            rows={4}
            value={editReflection}
            onChange={(e) => setEditReflection(e.target.value)}
          />
          <Input
            placeholder="Gratitude (optional)"
            value={editGratitude}
            onChange={(e) => setEditGratitude(e.target.value)}
          />
          <Input
            placeholder="Communication practice note (optional)"
            value={editComm}
            onChange={(e) => setEditComm(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditingEntry(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(pendingDelete)}
        title="Delete entry?"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.label}"? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            if (pendingDelete.kind === 'journal') deleteJournalEntry(pendingDelete.id);
            else deletePersonalChallenge(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
