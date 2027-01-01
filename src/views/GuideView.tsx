import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Button, Input, PageContainer, SectionHeader, Surface } from '../components/UI';
import { OYL_RANKS } from '../data/docsContent';
import { ATTRIBUTE_DEFINITIONS, DIFFICULTY_XP, getLevelInfo } from '../engine/progression';
import { FIXED_REWARD_XP } from '../engine/xpEngine';
import type { NavSection } from '../types/evolve';

const GETTING_STARTED_STEPS: Array<{
  step: string;
  title: string;
  description: string;
  actionLabel: string;
  target: NavSection;
}> = [
  {
    step: '01',
    title: 'Set up your profile',
    description:
      'Choose a display name, personal motto, daily XP target, and currency symbol. Everything saves privately on your device.',
    actionLabel: 'Profile & Backup',
    target: 'profile',
  },
  {
    step: '02',
    title: 'Define meaningful goals',
    description:
      'Create daily, weekly, monthly, or long-term goals and break them into clear milestones you can check off over time.',
    actionLabel: 'Open Goals',
    target: 'goals',
  },
  {
    step: '03',
    title: 'Build adaptable habits',
    description:
      'Track routines with weekly targets. Skipping a day never removes XP or breaks your progress—just pick up again when ready.',
    actionLabel: 'Open Habits',
    target: 'habits',
  },
  {
    step: '04',
    title: 'Use daily tasks and quests',
    description:
      'Plan focused tasks in Daily Planner or take on Easy, Medium, Hard, and Elite quests that turn real effort into steady momentum.',
    actionLabel: 'Daily Planner',
    target: 'planner',
  },
  {
    step: '05',
    title: 'Review your progress',
    description:
      'Check your attributes, earned achievements, XP history, and 7-day trends to see what is working—using only your real logged activity.',
    actionLabel: 'View Progress',
    target: 'attributes',
  },
];

const XP_REWARD_ROWS = [
  { activity: 'Daily task completed', reward: `+${FIXED_REWARD_XP.dailyTask.xp} XP` },
  {
    activity: 'Quest completed (Easy / Medium / Hard / Elite)',
    reward: `${DIFFICULTY_XP.easy} / ${DIFFICULTY_XP.medium} / ${DIFFICULTY_XP.hard} / ${DIFFICULTY_XP.elite} XP`,
  },
  { activity: 'Goal milestone completed', reward: `+${FIXED_REWARD_XP.goalMilestone.xp} XP` },
  { activity: 'Goal completed (short / monthly / long-term)', reward: '60 / 120 / 200 XP' },
  { activity: 'Learning milestone completed', reward: `+${FIXED_REWARD_XP.learningMilestone.xp} XP` },
  { activity: 'Reading item finished', reward: `+${FIXED_REWARD_XP.readingCompleted.xp} XP` },
  { activity: 'Study session logged (5+ min)', reward: '15–120 XP (duration-based)' },
  { activity: 'Skill milestone completed', reward: `+${FIXED_REWARD_XP.skillMilestone.xp} XP` },
  { activity: 'Skill practice logged (5+ min)', reward: '15–100 XP (duration-based)' },
  { activity: 'Workout logged (light / moderate / high)', reward: '25 / 40 / 60 XP' },
  { activity: 'Journal reflection saved', reward: `+${FIXED_REWARD_XP.journalEntry.xp} XP` },
  { activity: 'Weekly review saved', reward: `+${FIXED_REWARD_XP.weeklyReview.xp} XP` },
  { activity: 'Personal challenge finished', reward: `+${FIXED_REWARD_XP.challengeCompleted.xp} XP` },
];

const FAQ_ITEMS = [
  {
    question: 'Where do I find all modules on mobile?',
    answer:
      'Use the bottom navigation bar for Home, Habits, Explore, Progress, and Profile. Tap Explore—or the menu icon in the top header—to open every module, including Planner, Goals, Quests, Learning, Fitness, Skills, Finance, Templates, and the Aetheria preview.',
  },
  {
    question: 'What if I see a storage load or save error banner?',
    answer:
      'If local storage cannot be read, automatic saving pauses so existing records stay protected—tap Retry Load. If a save fails, your latest changes stay in memory: tap Retry Save or export a JSON backup from Profile & Backup before closing the app.',
  },
  {
    question: 'Why was my backup file rejected during restore?',
    answer:
      'OYL validates every backup file before making changes. Make sure the file is an unmodified JSON export created by OYL. If validation fails, your existing records remain completely untouched.',
  },
  {
    question: 'Do missed days cost XP?',
    answer:
      'Never. OYL does not penalize missed or skipped habit days. You can also earn Streak Freezes through consistency milestones and activate one (or enable auto-protect) to keep your daily streak intact when taking a rest day.',
  },
  {
    question: 'Does OYL work offline?',
    answer:
      'Yes. Core tracking, planning, progression, reflections, templates, and backups run locally on your device with no account or internet connection required.',
  },
];

const COMING_TO_OYL = [
  {
    title: 'Aetheria expansion chapters',
    description:
      'Play Greywatch March today—future chapters expand the frontier map, dispatches, and canon lore powered strictly by your real-life consistency.',
  },
  {
    title: 'Deeper progression tools',
    description:
      'Richer milestone pathways, broader personal development options, and expanded ways to reflect on long-term growth.',
  },
  {
    title: 'Optional smart guidance',
    description:
      'Future opt-in mentorship features that help turn reflections and goals into realistic next steps—always optional and under your control.',
  },
  {
    title: 'Expanded insights & optional sync',
    description:
      'More detailed personal analytics and potential future cloud backup options, while preserving local-first privacy.',
  },
];

export const GuideView: React.FC<{
  onNavigate: (section: NavSection) => void;
}> = ({ onNavigate }) => {
  const [simXp, setSimXp] = useState(1250);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const simInfo = getLevelInfo(simXp);

  return (
    <PageContainer className="space-y-10">
      {/* Welcome to OYL */}
      <section className="space-y-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#C92F3A]">
            Help & Guide
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
            Welcome to OYL — Own Your Life
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            OYL is your personal life organizer. It brings goals, habits, daily planning, learning,
            fitness, skills, finances, and reflection together in one calm, private space—turning
            consistent real-life effort into clear XP, levels, and achievements.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3.5">
          <Surface className="p-5 space-y-1.5">
            <p className="font-mono text-xs text-[#C92F3A]">01 · Plan</p>
            <h2 className="text-base font-semibold text-[#111111]">Focus on what matters</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Set realistic goals, schedule daily priorities, and organize habits that fit your
              actual routine.
            </p>
          </Surface>
          <Surface className="p-5 space-y-1.5">
            <p className="font-mono text-xs text-[#C92F3A]">02 · Progress</p>
            <h2 className="text-base font-semibold text-[#111111]">Build steady momentum</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Log real actions across study, workouts, skills, reflection, and finances with zero
              punishment for missed days.
            </p>
          </Surface>
          <Surface className="p-5 space-y-1.5">
            <p className="font-mono text-xs text-[#C92F3A]">03 · Level Up</p>
            <h2 className="text-base font-semibold text-[#111111]">See growth clearly</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Earn transparent XP once per completed action, grow ten personal attributes, and
              unlock achievements over time.
            </p>
          </Surface>
        </div>
      </section>

      {/* Getting Started */}
      <section className="space-y-3">
        <SectionHeader
          title="Getting Started"
          subtitle="Five simple steps to get comfortable with OYL."
        />
        <Surface className="divide-y divide-[#E5E7EB]">
          {GETTING_STARTED_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 max-w-2xl">
                <p className="font-mono text-xs tabular-nums text-[#6B7280]">Step {item.step}</p>
                <h3 className="text-sm sm:text-base font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate(item.target)}
                className="self-start sm:self-center"
              >
                {item.actionLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          ))}
        </Surface>
      </section>

      {/* Understanding Progression */}
      <section className="space-y-5">
        <SectionHeader
          title="Understanding Progression"
          subtitle="XP rewards completed effort once per event. Total XP needed for Level L equals 50 × L × (L − 1)."
        />

        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <Surface className="lg:col-span-7 overflow-hidden">
            <div className="px-4 py-3 border-b border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#111111]">XP rewards by activity</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-[#E5E7EB]">
                  {XP_REWARD_ROWS.map((row) => (
                    <tr key={row.activity}>
                      <td className="py-2.5 px-4 text-[#374151]">{row.activity}</td>
                      <td className="py-2.5 px-4 text-right font-mono text-xs tabular-nums text-[#111111] whitespace-nowrap">
                        {row.reward}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Surface>

          <div className="lg:col-span-5 space-y-5">
            <Surface className="p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#111111]">Level calculator</h3>
                <p className="text-xs text-[#6B7280]">
                  Enter any XP total to see the exact level and rank it reaches.
                </p>
              </div>
              <div>
                <label htmlFor="guide-xp-calc" className="block text-xs text-[#6B7280] mb-1">
                  Total XP
                </label>
                <Input
                  id="guide-xp-calc"
                  type="number"
                  min={0}
                  step={50}
                  value={simXp}
                  onChange={(e) => setSimXp(Math.max(0, Number(e.target.value) || 0))}
                  className="font-mono tabular-nums"
                />
              </div>
              <div className="pt-3 border-t border-[#E5E7EB] space-y-1">
                <p className="text-xl font-semibold tabular-nums text-[#111111]">
                  Level {simInfo.level} · {simInfo.rankTitle}
                </p>
                <p className="text-xs font-mono tabular-nums text-[#6B7280]">
                  {simInfo.xpIntoLevel} / {simInfo.xpForNextLevel} XP to Level {simInfo.level + 1} (
                  {simInfo.progressPercent}%)
                </p>
              </div>
            </Surface>

            <Surface className="overflow-hidden">
              <div className="px-4 py-3 border-b border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#111111]">Rank tiers</h3>
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-[#E5E7EB]">
                  {OYL_RANKS.map((rank) => (
                    <tr key={rank.title}>
                      <td className="py-2 px-4 font-medium text-[#111111]">{rank.title}</td>
                      <td className="py-2 px-4 text-xs text-[#6B7280]">{rank.range}</td>
                      <td className="py-2 px-4 text-right font-mono text-xs tabular-nums text-[#111111]">
                        {rank.minXp.toLocaleString()} XP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Surface>
          </div>
        </div>

        <Surface subtle className="p-5 space-y-2">
          <h3 className="text-sm font-semibold text-[#111111]">
            How achievements & progress indicators work
          </h3>
          <p className="text-sm text-[#4B5563] leading-relaxed">
            Every percentage ring, bar, and streak in OYL comes directly from your saved activity.
            Achievements unlock automatically when you reach verified milestones—such as completing
            habits consistently, finishing goals, logging study sessions, or reaching level
            thresholds—and never unlock early or get revoked. Habits also use custom XP rewards you
            choose when creating each habit.
          </p>
          <p className="text-xs text-[#6B7280] pt-1">
            Personal attributes tracked:{' '}
            {ATTRIBUTE_DEFINITIONS.map((attr) => attr.name).join(' · ')}.
          </p>
        </Surface>
      </section>

      {/* Managing Your Data */}
      <section className="space-y-3">
        <SectionHeader
          title="Managing Your Data"
          subtitle="Everything you save stays locally on your device—no account required."
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <Surface className="p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#111111]">Local storage</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Your profile, goals, habits, planner tasks, notes, workouts, finances, and XP ledger
              are saved locally in your browser or device storage. Clearing browser data or
              uninstalling the app can erase local records, so keep periodic backups.
            </p>
          </Surface>
          <Surface className="p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#111111]">Exporting a backup</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Open Profile & Backup and tap Export Backup to save a complete JSON copy of your OYL
              records to your device. Save copies regularly before changing phones or browsers.
            </p>
          </Surface>
          <Surface className="p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#111111]">Restoring safely</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              When importing a backup, OYL checks the file first and opens a Restore Preview showing
              exact record counts before anything is replaced. Your current data stays untouched
              unless you confirm the restore.
            </p>
          </Surface>
          <Surface className="p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#111111]">Before you restore</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Confirming a restore replaces the records currently on this device with the selected
              backup. Export a fresh copy of your current data first if you might want it later.
            </p>
          </Surface>
        </div>
        <div>
          <Button variant="outline" size="sm" onClick={() => onNavigate('profile')}>
            Open Profile & Backup
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </section>

      {/* Help & Troubleshooting */}
      <section className="space-y-3">
        <SectionHeader
          title="Help & Troubleshooting"
          subtitle="Answers to common questions about navigation, saving, and backups."
        />
        <Surface className="divide-y divide-[#E5E7EB]">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F9FAFB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5484D]"
                >
                  <span className="text-sm font-medium text-[#111111]">{item.question}</span>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4 text-[#6B7280] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
                  )}
                </button>
                {expanded && (
                  <p className="px-5 pb-4 text-sm text-[#4B5563] leading-relaxed">{item.answer}</p>
                )}
              </div>
            );
          })}
        </Surface>
        <div>
          <a
            href="https://github.com/qamarhusainsolgi-dev/evolve-os/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg border border-[#E5E7EB] bg-white text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] transition-colors"
          >
            Send Feedback / Report a Problem
            <ArrowRight className="w-3.5 h-3.5 text-[#6B7280]" />
          </a>
        </div>
      </section>

      {/* Coming to OYL */}
      <section className="space-y-3">
        <SectionHeader
          title="Coming to OYL"
          subtitle="A look at future ideas in plain language. No release dates are guaranteed yet."
        />
        <div className="grid sm:grid-cols-2 gap-4">
          {COMING_TO_OYL.map((item) => (
            <Surface key={item.title} subtle className="p-5 space-y-1.5">
              <h3 className="text-sm font-semibold text-[#111111]">{item.title}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
            </Surface>
          ))}
        </div>
      </section>
    </PageContainer>
  );
};
