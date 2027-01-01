import React, { useMemo, useState } from 'react';
import { Check, Pencil, Plus, Trash2 } from 'lucide-react';
import { ConfirmationDialog } from '../components/DesignSystem';
import { FocusPracticeTimer } from '../components/FocusPracticeTimer';
import {
  Button,
  EmptyState,
  IconButton,
  Input,
  Modal,
  SectionHeader,
  Select,
  Surface,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { computeSkillMasteryTree } from '../engine/consistencyEngine';
import type { SkillItem, SkillProficiency } from '../types/evolve';

const PROFICIENCY_LABELS: Record<SkillProficiency, string> = {
  beginner: 'Beginner',
  developing: 'Intermediate',
  proficient: 'Proficient',
  advanced: 'Advanced',
};

export const SkillsView: React.FC = () => {
  const {
    data,
    addSkill,
    updateSkill,
    deleteSkill,
    logSkillPractice,
    toggleSkillMilestone,
    addSkillProject,
  } = useEvolve();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Technical');
  const [proficiencyLevel, setProficiencyLevel] = useState<SkillProficiency>('beginner');
  const [learningGoal, setLearningGoal] = useState('');
  const [skillNotes, setSkillNotes] = useState('');
  const [roadmapText, setRoadmapText] = useState('');

  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editProficiency, setEditProficiency] = useState<SkillProficiency>('beginner');
  const [editGoal, setEditGoal] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const [deletingSkill, setDeletingSkill] = useState<SkillItem | null>(null);

  const [projectDrafts, setProjectDrafts] = useState<Record<string, string>>({});
  const [customMinutes, setCustomMinutes] = useState<Record<string, string>>({});

  const skillPracticeHistory = useMemo(
    () => data.xpEvents.filter((e) => e.sourceType === 'skill').slice(0, 15),
    [data.xpEvents]
  );

  const totalPracticeMinutes = useMemo(
    () => data.skills.reduce((sum, s) => sum + s.practiceMinutes, 0),
    [data.skills]
  );

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const roadmap = roadmapText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((title, idx) => ({ id: `rm_${Date.now()}_${idx}`, title, completed: false }));
    addSkill({
      name: name.trim(),
      category: category.trim() || 'General',
      proficiencyLevel,
      learningGoal: learningGoal.trim() || undefined,
      notes: skillNotes.trim() || undefined,
      practiceMinutes: 0,
      roadmap,
      projects: [],
    });
    setName('');
    setLearningGoal('');
    setSkillNotes('');
    setRoadmapText('');
    setProficiencyLevel('beginner');
    setModalOpen(false);
  };

  const openEdit = (skill: SkillItem) => {
    setEditingSkill(skill);
    setEditName(skill.name);
    setEditCategory(skill.category);
    setEditProficiency(skill.proficiencyLevel ?? 'beginner');
    setEditGoal(skill.learningGoal ?? '');
    setEditNotes(skill.notes ?? '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill || !editName.trim()) return;
    updateSkill(editingSkill.id, {
      name: editName.trim(),
      category: editCategory.trim() || 'General',
      proficiencyLevel: editProficiency,
      learningGoal: editGoal.trim() || undefined,
      notes: editNotes.trim() || undefined,
    });
    setEditingSkill(null);
  };

  const handleCustomPractice = (skillId: string) => {
    const mins = Number(customMinutes[skillId]);
    if (!Number.isFinite(mins) || mins <= 0) return;
    logSkillPractice(skillId, Math.round(mins));
    setCustomMinutes((prev) => ({ ...prev, [skillId]: '' }));
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Skills Development"
        subtitle="Track deliberate practice, proficiency stages, learning goals, and completed projects."
        action={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="w-4 h-4" />
            New Skill
          </Button>
        }
      />

      <FocusPracticeTimer skills={data.skills} onLogPractice={logSkillPractice} />

      {data.skills.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280]">Skills tracked</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {data.skills.length}
            </p>
          </Surface>
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280]">Total practice</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {totalPracticeMinutes}{' '}
              <span className="text-xs font-sans font-normal text-[#6B7280]">min</span>
            </p>
          </Surface>
          <Surface className="p-4 space-y-1 col-span-2 sm:col-span-1">
            <p className="text-xs text-[#6B7280]">Logged sessions</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
              {skillPracticeHistory.length}
            </p>
          </Surface>
        </div>
      )}

      {data.skills.length === 0 ? (
        <EmptyState
          title="No skills tracked yet"
          description="Add a practical skill with a short roadmap and log focused practice blocks to earn XP."
          action={
            <Button size="sm" onClick={() => setModalOpen(true)}>
              Add First Skill
            </Button>
          }
        />
      ) : (
        <div className="grid lg:grid-cols-2 gap-4">
          {data.skills.map((skill) => (
            <Surface key={skill.id} className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-[#6B7280] mb-0.5 truncate">
                    {skill.category} · {PROFICIENCY_LABELS[skill.proficiencyLevel ?? 'beginner']} ·{' '}
                    <span className="font-mono tabular-nums">{skill.practiceMinutes}m</span>
                  </p>
                  <h3 className="text-base font-semibold text-[#111111] truncate">{skill.name}</h3>
                  {skill.learningGoal && (
                    <p className="text-xs text-[#4B5563] mt-0.5">{skill.learningGoal}</p>
                  )}
                  {skill.notes && (
                    <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{skill.notes}</p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="font-mono text-xs tabular-nums text-[#6B7280] mr-1">
                    {skill.practiceMinutes}m
                  </span>
                  <IconButton onClick={() => openEdit(skill)} aria-label={`Edit ${skill.name}`}>
                    <Pencil className="w-3.5 h-3.5" />
                  </IconButton>
                  <IconButton
                    tone="danger"
                    onClick={() => setDeletingSkill(skill)}
                    aria-label={`Delete ${skill.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </IconButton>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => logSkillPractice(skill.id, 15)}>
                  +15m
                </Button>
                <Button size="sm" variant="outline" onClick={() => logSkillPractice(skill.id, 30)}>
                  +30m
                </Button>
                <Button size="sm" variant="outline" onClick={() => logSkillPractice(skill.id, 60)}>
                  +60m
                </Button>
                <div className="flex items-center gap-1.5">
                  <Input
                    type="number"
                    min={1}
                    max={600}
                    placeholder="Min"
                    value={customMinutes[skill.id] ?? ''}
                    onChange={(e) =>
                      setCustomMinutes((prev) => ({ ...prev, [skill.id]: e.target.value }))
                    }
                    className="w-20 min-h-[40px] text-xs font-mono tabular-nums"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleCustomPractice(skill.id)}
                  >
                    Log
                  </Button>
                </div>
              </div>

              {/* 5-node RPG Skill Mastery Tree */}
              {(() => {
                const completedMilestones = skill.roadmap.filter((r) => r.completed).length;
                const tree = computeSkillMasteryTree({
                  practiceMinutes: skill.practiceMinutes,
                  completedMilestones,
                  projectCount: skill.projects.length,
                });
                return (
                  <div className="pt-3 border-t border-[#E8E6F0] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px]">
                      <span className="font-semibold text-[#12131A]">
                        Mastery: <span className="text-[#C92F3A]">{tree.currentRank}</span>
                      </span>
                      <span className="font-mono tabular-nums text-[#686B7B]">
                        {tree.nextNode
                          ? `${tree.effectiveMinutes}/${tree.nextNode.minMinutes} pts to ${tree.nextNode.label}`
                          : 'Max tier reached'}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
                      {tree.nodes.map((node, idx) => (
                        <div
                          key={node.id}
                          className="flex flex-col items-center gap-1 min-w-0"
                          title={node.label}
                        >
                          <div className="w-full flex items-center">
                            <span
                              className={`h-1.5 w-full rounded-full transition-colors ${
                                node.unlocked
                                  ? idx >= 3
                                    ? 'bg-[#F59E0B]'
                                    : 'bg-[#E53E4D]'
                                  : 'bg-[#EFEEF5]'
                              }`}
                            />
                          </div>
                          <span
                            className={`text-[9px] sm:text-[10px] font-medium truncate max-w-full ${
                              node.unlocked ? 'text-[#12131A]' : 'text-[#686B7B]'
                            }`}
                          >
                            {node.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {skill.roadmap.length > 0 && (
                <div className="pt-2 border-t border-[#E5E7EB] space-y-1">
                  <p className="text-xs font-medium text-[#6B7280]">Milestones (+20 XP each)</p>
                  <div className="divide-y divide-[#E5E7EB]">
                    {skill.roadmap.map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => toggleSkillMilestone(skill.id, step.id)}
                        className="w-full min-h-[40px] flex items-center gap-2.5 py-2 text-left text-xs"
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            step.completed
                              ? 'bg-[#E5484D] border-[#E5484D] text-white'
                              : 'border-[#D1D5DB] bg-white'
                          }`}
                        >
                          {step.completed && <Check className="w-3 h-3" />}
                        </span>
                        <span
                          className={step.completed ? 'line-through text-[#6B7280]' : 'text-[#111111]'}
                        >
                          {step.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[#E5E7EB] space-y-2">
                <p className="text-xs font-medium text-[#6B7280]">
                  Projects ({skill.projects.length})
                </p>
                {skill.projects.length > 0 && (
                  <ul className="text-xs text-[#111111] space-y-1">
                    {skill.projects.map((p, i) => (
                      <li key={i}>· {p}</li>
                    ))}
                  </ul>
                )}
                <div className="flex gap-2">
                  <Input
                    placeholder="Add completed or active project"
                    value={projectDrafts[skill.id] ?? ''}
                    onChange={(e) =>
                      setProjectDrafts((prev) => ({ ...prev, [skill.id]: e.target.value }))
                    }
                    className="min-h-[38px] text-xs"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      const val = (projectDrafts[skill.id] ?? '').trim();
                      if (!val) return;
                      addSkillProject(skill.id, val);
                      setProjectDrafts((prev) => ({ ...prev, [skill.id]: '' }));
                    }}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </Surface>
          ))}
        </div>
      )}

      {skillPracticeHistory.length > 0 && (
        <section>
          <SectionHeader
            title="Recent practice history"
            subtitle="Verified practice blocks logged in your XP ledger."
          />
          <Surface className="divide-y divide-[#E5E7EB]">
            {skillPracticeHistory.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="text-[#111111] truncate">{ev.reason}</p>
                  <p className="text-xs font-mono tabular-nums text-[#6B7280]">
                    {ev.timestamp.slice(0, 10)}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#C92F3A] shrink-0">
                  +{ev.amount} XP
                </span>
              </div>
            ))}
          </Surface>
        </section>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add new skill">
        <form onSubmit={handleAddSkill} className="space-y-4">
          <Input
            required
            placeholder="Skill name (e.g., TypeScript, Writing, Speaking)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <Select
              value={proficiencyLevel}
              onChange={(e) => setProficiencyLevel(e.target.value as SkillProficiency)}
            >
              <option value="beginner">Beginner</option>
              <option value="developing">Intermediate</option>
              <option value="proficient">Proficient</option>
              <option value="advanced">Advanced</option>
            </Select>
          </div>
          <Input
            placeholder="Learning goal (optional)"
            value={learningGoal}
            onChange={(e) => setLearningGoal(e.target.value)}
          />
          <Textarea
            rows={2}
            placeholder="Practice notes or resources (optional)"
            value={skillNotes}
            onChange={(e) => setSkillNotes(e.target.value)}
          />
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">
              Roadmap milestones (one per line, +20 XP each)
            </label>
            <Textarea
              rows={3}
              placeholder={
                'Learn core fundamentals\nBuild one guided exercise\nShip an independent project'
              }
              value={roadmapText}
              onChange={(e) => setRoadmapText(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Save Skill
          </Button>
        </form>
      </Modal>

      <Modal
        open={Boolean(editingSkill)}
        onClose={() => setEditingSkill(null)}
        title="Edit skill"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <Input
            required
            placeholder="Skill name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="Category"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
            />
            <Select
              value={editProficiency}
              onChange={(e) => setEditProficiency(e.target.value as SkillProficiency)}
            >
              <option value="beginner">Beginner</option>
              <option value="developing">Intermediate</option>
              <option value="proficient">Proficient</option>
              <option value="advanced">Advanced</option>
            </Select>
          </div>
          <Input
            placeholder="Learning goal (optional)"
            value={editGoal}
            onChange={(e) => setEditGoal(e.target.value)}
          />
          <Textarea
            rows={2}
            placeholder="Practice notes or resources (optional)"
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditingSkill(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(deletingSkill)}
        title="Delete skill"
        message={`Delete "${deletingSkill?.name ?? ''}" and its roadmap from your device? Past XP ledger events stay intact.`}
        confirmLabel="Delete"
        onCancel={() => setDeletingSkill(null)}
        onConfirm={() => {
          if (deletingSkill) deleteSkill(deletingSkill.id);
          setDeletingSkill(null);
        }}
      />
    </div>
  );
};
