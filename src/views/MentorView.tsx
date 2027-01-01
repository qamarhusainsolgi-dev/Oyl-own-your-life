import React, { useState } from 'react';
import { ArrowRight, Check, Plus, Sparkles } from 'lucide-react';
import { Button, PageContainer, SectionHeader, Surface, Textarea } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { useOnline } from '../context/OnlineContext';
import { getPastDateString } from '../engine/progression';
import { triggerLightHaptic } from '../platform/nativeBridge';
import { playHabitCompleteChime } from '../utils/soundEffects';
import type { AttributeKey, GoalTimeframe, NavSection } from '../types/evolve';

const REFLECTION_PROMPTS = [
  'What was the most important action I took today, and what distracted me from it?',
  'Where did I choose comfort over steady discipline today?',
  'What is one concept or skill I understand better today than yesterday?',
  'If I repeated today for 90 days, where would my life realistically move?',
];

const HABIT_PACKS: Array<{
  id: string;
  area: string;
  title: string;
  tip: string;
  attributeKey: AttributeKey;
  category: string;
  xpReward: number;
  targetDaysPerWeek: number;
}> = [
  {
    id: 'habit_morning_anchor',
    area: 'Discipline',
    title: 'Morning anchor before phone',
    tip: 'Drink water, plan one priority, and avoid feeds for the first 20 minutes.',
    attributeKey: 'discipline',
    category: 'Routine',
    xpReward: 20,
    targetDaysPerWeek: 7,
  },
  {
    id: 'habit_active_notes',
    area: 'Intelligence',
    title: '30m active study notes',
    tip: 'Replace passive scrolling with concise notes on one concept you want to retain.',
    attributeKey: 'intelligence',
    category: 'Learning',
    xpReward: 25,
    targetDaysPerWeek: 5,
  },
  {
    id: 'habit_daily_walk',
    area: 'Physical Fitness',
    title: '20m daily walk or mobility',
    tip: 'Protect baseline movement and sleep rhythm alongside harder workouts.',
    attributeKey: 'physical_fitness',
    category: 'Health',
    xpReward: 20,
    targetDaysPerWeek: 6,
  },
  {
    id: 'habit_expense_check',
    area: 'Financial Intelligence',
    title: 'Log daily expenses',
    tip: 'Capture spending in under two minutes to keep savings goals realistic.',
    attributeKey: 'financial_intelligence',
    category: 'Finance',
    xpReward: 15,
    targetDaysPerWeek: 7,
  },
];

const SKILL_TRACK_STARTERS: Array<{
  id: string;
  name: string;
  category: string;
  goal: string;
  roadmap: string[];
}> = [
  {
    id: 'skill_deep_writing',
    name: 'Clear Writing',
    category: 'Communication',
    goal: 'Write sharp, structured notes and essays without fluff.',
    roadmap: [
      'Draft 5 short daily notes (150 words each)',
      'Edit one essay strictly for clarity and cuts',
      'Publish or share one polished guide',
    ],
  },
  {
    id: 'skill_coding_practice',
    name: 'Software Craft',
    category: 'Technical',
    goal: 'Build real tools through deliberate problem-solving.',
    roadmap: [
      'Complete 3 focused 25-minute coding blocks',
      'Ship one small end-to-end utility',
      'Refactor and add automated unit tests',
    ],
  },
  {
    id: 'skill_public_speaking',
    name: 'Confident Speaking',
    category: 'Social',
    goal: 'Explain ideas clearly and calmly under pressure.',
    roadmap: [
      'Record a 2-minute summary of what you learned',
      'Practice pacing and pauses without filler words',
      'Present an idea to a friend or group',
    ],
  },
];

const GOAL_TEMPLATES: Array<{
  id: string;
  title: string;
  structure: string;
  timeframe: GoalTimeframe;
  category: string;
  daysOut: number;
  milestones: string[];
}> = [
  {
    id: 'goal_skill_90',
    title: '90-Day Deep Skill Mastery',
    structure: 'Outcome: Build 3 real projects · Daily: focused practice · Weekly: 1 review',
    timeframe: 'long_term',
    category: 'Skills',
    daysOut: 90,
    milestones: [
      'Define core curriculum & first mini-project',
      'Log 20 hours of timed deliberate practice',
      'Ship project #1 and gather feedback',
      'Ship final capstone project',
    ],
  },
  {
    id: 'goal_physical_30',
    title: 'Physical Baseline Routine',
    structure: 'Outcome: 4x/week training + daily steps + steady sleep for 30 days',
    timeframe: 'monthly',
    category: 'Fitness',
    daysOut: 30,
    milestones: [
      'Complete Week 1 without missing baseline walk',
      'Record 8 strength or cardio workouts',
      'Hit consistent sleep window 20+ nights',
    ],
  },
  {
    id: 'goal_finance_60',
    title: 'Financial Runway Sprint',
    structure: 'Outcome: Log every income & expense for 60 days and grow emergency reserve',
    timeframe: 'monthly',
    category: 'Finance',
    daysOut: 60,
    milestones: [
      'Audit all recurring subscriptions',
      'Log every expense for 30 consecutive days',
      'Transfer starter reserve into savings',
    ],
  },
];

export const MentorView: React.FC<{ onNavigate?: (section: NavSection) => void }> = ({
  onNavigate,
}) => {
  const { addHabit, addGoal, addSkill, data, totalXp, levelInfo, streak } = useEvolve();
  const { checkFeature } = useOnline();
  const aiFlag = checkFeature('ai_mentor');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [shareContext, setShareContext] = useState(true);
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  const handleAskMentor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (aiPrompt.trim().length < 4 || aiBusy) return;
    setAiBusy(true);
    setAiReply(null);
    setAiError(null);
    try {
      const contextSummary = shareContext
        ? `Level ${levelInfo.level}, ${totalXp} XP, ${streak}-day streak, ${data.habits.filter((h) => !h.archived).length} active habits, ${data.goals.filter((g) => !g.archived && !g.completed).length} active goals.`
        : '';
      const res = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt.trim(), contextSummary }),
      });
      const json = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!res.ok) {
        setAiError(
          json.error ||
            'AI Mentor backend is unavailable right now. Core OYL templates and tools still work offline.'
        );
        return;
      }
      setAiReply(json.reply ?? 'No reply returned.');
    } catch {
      setAiError(
        'AI Mentor requires the server API route (/api/mentor) with GEMINI_API_KEY configured. All offline OYL modules remain available.'
      );
    } finally {
      setAiBusy(false);
    }
  };

  const markAdded = (id: string, label: string) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    setStatusMessage(label);
    playHabitCompleteChime();
    triggerLightHaptic(14);
  };

  const handleAddHabit = (pack: (typeof HABIT_PACKS)[number]) => {
    if (addedIds[pack.id] || data.habits.some((h) => h.title === pack.title && !h.archived)) {
      return;
    }
    addHabit({
      title: pack.title,
      category: pack.category,
      attributeKey: pack.attributeKey,
      xpReward: pack.xpReward,
      targetDaysPerWeek: pack.targetDaysPerWeek,
    });
    markAdded(pack.id, `Added “${pack.title}” to Habits.`);
  };

  const handleAddSkill = (track: (typeof SKILL_TRACK_STARTERS)[number]) => {
    if (addedIds[track.id] || data.skills.some((s) => s.name === track.name)) {
      return;
    }
    addSkill({
      name: track.name,
      category: track.category,
      proficiencyLevel: 'beginner',
      learningGoal: track.goal,
      practiceMinutes: 0,
      roadmap: track.roadmap.map((title, idx) => ({
        id: `rm_${Date.now()}_${idx}`,
        title,
        completed: false,
      })),
      projects: [],
    });
    markAdded(track.id, `Added “${track.name}” to Skills.`);
  };

  const handleAddGoal = (tpl: (typeof GOAL_TEMPLATES)[number]) => {
    if (addedIds[tpl.id] || data.goals.some((g) => g.title === tpl.title && !g.archived)) {
      return;
    }
    const targetDate = getPastDateString(-tpl.daysOut);
    addGoal({
      title: tpl.title,
      description: tpl.structure,
      timeframe: tpl.timeframe,
      category: tpl.category,
      targetDate,
      milestones: tpl.milestones,
    });
    markAdded(tpl.id, `Created goal “${tpl.title}” with ${tpl.milestones.length} milestones.`);
  };

  return (
    <PageContainer className="space-y-8">
      <SectionHeader
        as="h1"
        title="Templates & Starters"
        subtitle="Add proven habits, skill roadmaps, and goal blueprints straight into your workspace with one tap."
      />

      {statusMessage && (
        <Surface subtle className="px-4 py-2.5">
          <p className="text-xs font-medium text-[#047857]" role="status">
            {statusMessage}
          </p>
        </Surface>
      )}

      {/* Optional AI Mentor (server-side proxy; zero keys exposed in frontend) */}
      <Surface className="p-5 space-y-3">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]">
            <Sparkles className="w-4 h-4" />
          </span>
          <div className="space-y-0.5 min-w-0">
            <p className="text-sm font-semibold text-[#111111]">AI Mentor (Optional)</p>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Ask for help setting realistic goals, simplifying routines, or planning your day.
              Private journals and notes are never sent.
            </p>
          </div>
        </div>
        {!aiFlag.available ? (
          <p className="text-xs text-[#6B7280]">{aiFlag.reason}</p>
        ) : (
          <form onSubmit={handleAskMentor} className="space-y-2.5">
            <Textarea
              rows={2}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g. Help me build a realistic 30-minute evening study routine"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs text-[#4B5563]">
                <input
                  type="checkbox"
                  checked={shareContext}
                  onChange={(e) => setShareContext(e.target.checked)}
                  className="accent-[#E5484D]"
                />
                Include level, streak & habit counts only
              </label>
              <Button type="submit" size="sm" disabled={aiBusy || aiPrompt.trim().length < 4}>
                {aiBusy ? 'Thinking...' : 'Ask Mentor'}
              </Button>
            </div>
          </form>
        )}
        {aiError && (
          <p className="text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg px-3 py-2">
            {aiError}
          </p>
        )}
        {aiReply && (
          <div className="text-xs sm:text-sm text-[#111111] bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg p-3.5 leading-relaxed whitespace-pre-line">
            {aiReply}
          </div>
        )}
      </Surface>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <section className="space-y-3">
          <SectionHeader title="One-click habit starters" />
          <Surface className="divide-y divide-[#E5E7EB]">
            {HABIT_PACKS.map((item) => {
              const exists =
                addedIds[item.id] ||
                data.habits.some((h) => h.title === item.title && !h.archived);
              return (
                <div
                  key={item.id}
                  className="p-4 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-[#6B7280]">
                      {item.area} · +{item.xpReward} XP · {item.targetDaysPerWeek}d/wk
                    </p>
                    <p className="text-sm font-semibold text-[#111111]">{item.title}</p>
                    <p className="text-xs text-[#4B5563] leading-relaxed">{item.tip}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={exists ? 'secondary' : 'outline'}
                    disabled={exists}
                    onClick={() => handleAddHabit(item)}
                    className="shrink-0 min-h-[40px] whitespace-nowrap"
                  >
                    {exists ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </>
                    )}
                  </Button>
                </div>
              );
            })}
          </Surface>
        </section>

        <section className="space-y-3">
          <SectionHeader
            title="Daily reflection prompts"
            action={
              onNavigate ? (
                <button
                  type="button"
                  onClick={() => onNavigate('mental')}
                  className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                >
                  Write in Journal
                </button>
              ) : undefined
            }
          />
          <Surface className="divide-y divide-[#E5E7EB]">
            {REFLECTION_PROMPTS.map((prompt, i) => (
              <div key={i} className="p-4 text-sm text-[#4B5563] flex gap-3 leading-relaxed">
                <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0 pt-0.5">
                  0{i + 1}.
                </span>
                <span>{prompt}</span>
              </div>
            ))}
          </Surface>
        </section>
      </div>

      <section className="space-y-3">
        <SectionHeader
          title="Skill track starters"
          subtitle="Includes pre-built milestones ready for your Focus Practice Timer."
          action={
            onNavigate ? (
              <button
                type="button"
                onClick={() => onNavigate('skills')}
                className="min-h-[36px] px-1 inline-flex items-center gap-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
              >
                Open Skills
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : undefined
          }
        />
        <div className="grid sm:grid-cols-3 gap-4">
          {SKILL_TRACK_STARTERS.map((track) => {
            const exists =
              addedIds[track.id] || data.skills.some((s) => s.name === track.name);
            return (
              <Surface key={track.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#6B7280]">
                    {track.category} · {track.roadmap.length} milestones
                  </p>
                  <p className="text-sm font-semibold text-[#111111]">{track.name}</p>
                  <p className="text-xs text-[#6B7280] leading-relaxed">{track.goal}</p>
                </div>
                <Button
                  size="sm"
                  variant={exists ? 'secondary' : 'outline'}
                  disabled={exists}
                  onClick={() => handleAddSkill(track)}
                  className="w-full min-h-[40px]"
                >
                  {exists ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Tracked
                    </>
                  ) : (
                    'Track Skill'
                  )}
                </Button>
              </Surface>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <SectionHeader
          title="Goal blueprints"
          subtitle="Creates the goal with realistic milestones directly inside Goals."
        />
        <div className="grid sm:grid-cols-3 gap-4">
          {GOAL_TEMPLATES.map((tpl) => {
            const exists =
              addedIds[tpl.id] ||
              data.goals.some((g) => g.title === tpl.title && !g.archived);
            return (
              <Surface key={tpl.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#6B7280]">
                    {tpl.category} · {tpl.daysOut} days · {tpl.milestones.length} milestones
                  </p>
                  <p className="text-sm font-semibold text-[#111111]">{tpl.title}</p>
                  <p className="text-xs text-[#6B7280] leading-relaxed">{tpl.structure}</p>
                </div>
                <Button
                  size="sm"
                  variant={exists ? 'secondary' : 'outline'}
                  disabled={exists}
                  onClick={() => handleAddGoal(tpl)}
                  className="w-full min-h-[40px]"
                >
                  {exists ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Created
                    </>
                  ) : (
                    'Create Goal'
                  )}
                </Button>
              </Surface>
            );
          })}
        </div>
      </section>
    </PageContainer>
  );
};
