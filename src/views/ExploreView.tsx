import React, { useMemo, useState } from 'react';
import { ChevronRight, Pin, Search, X } from 'lucide-react';
import { EmptyState, Input, PageContainer, SectionHeader } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { NAV_META } from '../data/navConfig';
import { computeAetherResonance } from '../engine/aetheriaEngine';
import { computeConsistencyInsights } from '../engine/consistencyEngine';
import { getPinnedModules, savePinnedModules } from '../utils/localPreferences';
import type { NavSection } from '../types/evolve';

interface ModuleTile {
  id: NavSection;
  title: string;
  description: string;
  meta: string;
  tone: string;
}

export const ExploreView: React.FC<{ onNavigate: (section: NavSection) => void }> = ({
  onNavigate,
}) => {
  const { data, achievementCollection, levelInfo, totalXp, streak } = useEvolve();
  const [query, setQuery] = useState('');
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => getPinnedModules());

  const activeGoals = data.goals.filter((g) => !g.archived && !g.completed).length;
  const activeHabits = data.habits.filter((h) => !h.archived).length;
  const openQuests = data.missions.filter((m) => !m.completed && !m.skipped).length;
  const unlockedAch = achievementCollection.filter((a) => a.unlocked).length;

  const insights = useMemo(() => computeConsistencyInsights(data), [data]);
  const aetheriaResonance = useMemo(
    () =>
      computeAetherResonance({
        totalXp,
        streak,
        totalSkillMinutes: insights.totalSkillMinutes,
        activeDaysLast30: insights.activeDaysLast30,
      }),
    [totalXp, streak, insights.totalSkillMinutes, insights.activeDaysLast30]
  );

  const coreModules: ModuleTile[] = useMemo(
    () => [
      {
        id: 'planner',
        title: 'Daily Planner',
        description: 'Time-blocked priorities, deadlines, and weekly review.',
        meta: `${data.dailyPlanTasks.length} tasks`,
        tone: 'bg-[#FCEEEF] text-[#C92F3A]',
      },
      {
        id: 'goals',
        title: 'Goals & Milestones',
        description: 'Short, medium, and long-term outcomes with milestones.',
        meta: `${activeGoals} active`,
        tone: 'bg-[#FCEEEF] text-[#C92F3A]',
      },
      {
        id: 'habits',
        title: 'Habits & Discipline',
        description: 'Daily and weekly routines with Streak Freeze protection.',
        meta: `${activeHabits} active`,
        tone: 'bg-[#FCEEEF] text-[#C92F3A]',
      },
      {
        id: 'missions',
        title: 'Quests & Missions',
        description: 'Daily, weekly, and personal quests rewarding real effort.',
        meta: `${openQuests} open`,
        tone: 'bg-[#FCEEEF] text-[#C92F3A]',
      },
    ],
    [data.dailyPlanTasks.length, activeGoals, activeHabits, openQuests]
  );

  const growthModules: ModuleTile[] = useMemo(
    () => [
      {
        id: 'learning',
        title: 'Learning',
        description: 'Subjects, objectives, study sessions, reading, and notes.',
        meta: `${data.studySessions.length} sessions`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'fitness',
        title: 'Fitness',
        description: 'Workouts, movement baselines, and physical goals.',
        meta: `${data.workouts.length} workouts`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'skills',
        title: 'Skills',
        description: 'Proficiency stages, roadmaps, practice logs, and projects.',
        meta: `${data.skills.length} tracked`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'finance',
        title: 'Finance',
        description: 'Income, expenses, savings goals, and business ideas.',
        meta: `${data.financeEntries.length} entries`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'mental',
        title: 'Mental & Social',
        description: 'Private reflection journal, challenges, and personal goals.',
        meta: `${data.journalEntries.length} reflections`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'analytics',
        title: 'Analytics',
        description: '7-day trends, execution rates, and real XP growth.',
        meta: `${data.xpEvents.length} XP events`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
    ],
    [
      data.studySessions.length,
      data.workouts.length,
      data.skills.length,
      data.financeEntries.length,
      data.journalEntries.length,
      data.xpEvents.length,
    ]
  );

  const systemModules: ModuleTile[] = useMemo(
    () => [
      {
        id: 'attributes',
        title: 'Progress & Achievements',
        description: 'Ten attributes, rank tiers, and earned achievement emblems.',
        meta: `Lv. ${levelInfo.level} · ${unlockedAch}/${achievementCollection.length}`,
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'aetheria',
        title: 'Aetheria',
        description: 'Greywatch March map, real-effort dispatches, five kingdoms, and codex lore.',
        meta: `Tier ${aetheriaResonance.tier} · ${aetheriaResonance.resonance} Res`,
        tone: 'bg-[#111111] text-white',
      },
      {
        id: 'guide',
        title: 'Help & Guide',
        description: 'Getting started, XP rules, local backups, and troubleshooting.',
        meta: 'User help',
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'mentor',
        title: 'Templates',
        description: 'Starter routines and structured planning templates.',
        meta: 'Offline packs',
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
      {
        id: 'profile',
        title: 'Profile & Backup',
        description: 'Preferences, theme, sound effects, and safe JSON backups.',
        meta: 'Local-first',
        tone: 'bg-[#F3F4F6] text-[#111111]',
      },
    ],
    [
      levelInfo.level,
      unlockedAch,
      achievementCollection.length,
      aetheriaResonance.tier,
      aetheriaResonance.resonance,
    ]
  );

  const togglePin = (id: NavSection) => {
    setPinnedIds((current) => {
      if (current.includes(id)) {
        if (current.length <= 1) return current;
        return savePinnedModules(current.filter((item) => item !== id));
      }
      const next = current.length >= 6 ? [...current.slice(1), id] : [...current, id];
      return savePinnedModules(next);
    });
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filterItems = (items: ModuleTile[]) => {
    if (!normalizedQuery) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.id.toLowerCase().includes(normalizedQuery)
    );
  };

  const filteredCore = filterItems(coreModules);
  const filteredGrowth = filterItems(growthModules);
  const filteredSystem = filterItems(systemModules);
  const hasAnyResults =
    filteredCore.length > 0 || filteredGrowth.length > 0 || filteredSystem.length > 0;

  const renderGroup = (title: string, subtitle: string, items: ModuleTile[]) => {
    if (items.length === 0) return null;
    return (
      <section className="space-y-3">
        <SectionHeader title={title} subtitle={subtitle} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map(({ id, title: itemTitle, description, meta, tone }) => {
            const Icon = NAV_META[id].Icon;
            const isPinned = pinnedIds.includes(id);
            return (
              <div
                key={id}
                className="relative flex items-start min-w-0 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#D1D5DB] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(id)}
                  className="flex-1 min-w-0 p-4 pr-14 flex items-start gap-3.5 text-left min-h-[84px] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#111111] truncate">{itemTitle}</p>
                      <ChevronRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    </div>
                    <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">
                      {description}
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-[#6B7280] pt-0.5">
                      {meta}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => togglePin(id)}
                  aria-pressed={isPinned}
                  aria-label={isPinned ? `Unpin ${itemTitle} from Home` : `Pin ${itemTitle} to Home`}
                  title={isPinned ? 'Pinned to Home' : 'Pin to Home Quick Access'}
                  className={`absolute top-2.5 right-2.5 inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                    isPinned
                      ? 'bg-[#FCEEEF] text-[#C92F3A]'
                      : 'text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#111111]'
                  }`}
                >
                  <Pin className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <PageContainer>
      <div className="space-y-4">
        <SectionHeader
          as="h1"
          title="Explore OYL"
          subtitle="Search all modules or pin up to 6 favorites to Quick Access on Home."
        />

        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules (e.g., finance, habits, notes)..."
            aria-label="Search modules"
            className="pl-10 pr-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:text-[#111111]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {!hasAnyResults ? (
        <EmptyState
          title="No matching modules"
          description={`Nothing matched “${query}”. Try searching for habits, goals, fitness, finance, or backup.`}
        />
      ) : (
        <>
          {renderGroup('Core Loop', 'Daily planning, goals, habits, and quests.', filteredCore)}
          {renderGroup(
            'Personal Growth',
            'Learning, fitness, skills, finance, reflection, and trends.',
            filteredGrowth
          )}
          {renderGroup(
            'Progress, World & Help',
            'Attributes, upcoming world preview, help guide, and safe backups.',
            filteredSystem
          )}
        </>
      )}
    </PageContainer>
  );
};
