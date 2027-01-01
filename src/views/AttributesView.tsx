import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Crown,
  Dumbbell,
  Flame,
  ScrollText,
  Shield,
  Sparkles,
  Star,
  Target,
  Trophy,
  Wrench,
} from 'lucide-react';
import { ConsistencyHeatmap } from '../components/ConsistencyHeatmap';
import {
  AchievementCard,
  LevelBadge,
  ProgressRing,
  XPProgressBar,
  type AchievementRarity,
} from '../components/DesignSystem';
import {
  Button,
  Input,
  Modal,
  ProgressBar,
  SectionHeader,
  SegmentedTabs,
  Surface,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { computeConsistencyInsights } from '../engine/consistencyEngine';
import {
  ATTRIBUTE_DEFINITIONS,
  getAttributeLevelInfo,
  getAttributeName,
} from '../engine/progression';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  getXpEventLocalDate,
  type AchievementDefinition,
  type ProgressionHistoryKind,
} from '../engine/xpEngine';
import type { AchievementCategory, AttributeKey } from '../types/evolve';

const ACHIEVEMENT_ICONS: Record<
  AchievementDefinition['iconKey'],
  React.FC<{ className?: string }>
> = {
  sparkles: Sparkles,
  flame: Flame,
  shield: Shield,
  award: Award,
  book: BookOpen,
  dumbbell: Dumbbell,
  wrench: Wrench,
  scroll: ScrollText,
  target: Target,
  compass: Compass,
};

export const AttributesView: React.FC = () => {
  const {
    data,
    levelInfo,
    totalXp,
    dailyProgress,
    achievementCollection,
    progressionHistory,
    adjustAttributeManually,
  } = useEvolve();

  const [tab, setTab] = useState<'overview' | 'achievements' | 'history'>('overview');
  const [selectedKey, setSelectedKey] = useState<AttributeKey | null>(null);
  const [inspectKey, setInspectKey] = useState<AttributeKey | null>(null);
  const [delta, setDelta] = useState(10);
  const [reason, setReason] = useState('');

  const [achCategory, setAchCategory] = useState<'all' | AchievementCategory>('all');
  const [historyFilter, setHistoryFilter] = useState<'all' | ProgressionHistoryKind>('all');

  const unlockedCount = achievementCollection.filter((a) => a.unlocked).length;
  const consistencyInsights = useMemo(() => computeConsistencyInsights(data), [data]);

  const filteredAchievements = useMemo(
    () =>
      achCategory === 'all'
        ? achievementCollection
        : achievementCollection.filter((a) => a.category === achCategory),
    [achievementCollection, achCategory]
  );

  const filteredHistory = useMemo(
    () =>
      historyFilter === 'all'
        ? progressionHistory
        : progressionHistory.filter((item) => item.kind === historyFilter),
    [progressionHistory, historyFilter]
  );

  const inspectedAttrEvents = useMemo(() => {
    if (!inspectKey) return [];
    return data.xpEvents.filter((ev) => ev.attributeKey === inspectKey).slice(0, 10);
  }, [data.xpEvents, inspectKey]);

  const inspectedAttrHistory = useMemo(() => {
    if (!inspectKey) return [];
    return data.attributeHistory.filter((h) => h.attributeKey === inspectKey).slice(0, 10);
  }, [data.attributeHistory, inspectKey]);

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKey || !reason.trim() || delta === 0) return;
    adjustAttributeManually(selectedKey, delta, reason);
    setReason('');
    setDelta(10);
    setSelectedKey(null);
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        as="h1"
        title="Progress & Achievements"
        subtitle="Every small action moves you forward. Missed days never deduct XP or achievements."
      />

      {/* Level Progress Card + Daily Progression Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Surface className="lg:col-span-7 min-w-0 p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <LevelBadge level={levelInfo.level} rankTitle={levelInfo.rankTitle} />
              <h3 className="text-3xl font-semibold tabular-nums text-[#111111]">
                Level {levelInfo.level}
              </h3>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-[#6B7280]">Lifetime XP</p>
              <p className="text-xl font-mono font-semibold tabular-nums text-[#111111]">
                {totalXp.toLocaleString()} XP
              </p>
            </div>
          </div>

          <XPProgressBar
            current={levelInfo.xpIntoLevel}
            max={levelInfo.xpForNextLevel}
            label={`${levelInfo.progressPercent}% to Level ${levelInfo.level + 1}`}
            sublabel={`${levelInfo.xpIntoLevel} / ${levelInfo.xpForNextLevel} XP`}
            heightClass="h-2.5"
          />

          <p className="text-xs text-[#6B7280] leading-relaxed">
            XP uses the established OYL curve (50 × L × (L − 1)). Missed days never reduce XP,
            levels, or unlocked achievements.
          </p>
        </Surface>

        <Surface className="lg:col-span-5 min-w-0 p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1 min-w-0 flex-1">
              <p className="text-xs text-[#6B7280]">Today ({dailyProgress.date})</p>
              <p className="text-2xl font-mono font-semibold tabular-nums text-[#111111]">
                {dailyProgress.earnedToday}{' '}
                <span className="text-sm font-normal text-[#6B7280]">
                  / {dailyProgress.dailyTarget} XP
                </span>
              </p>
              <p className="text-xs text-[#6B7280]">
                {dailyProgress.remainingXp > 0
                  ? `${dailyProgress.remainingXp} XP to optional daily target.`
                  : 'Daily target reached.'}
              </p>
            </div>
            <ProgressRing
              percent={dailyProgress.progressPercent}
              size={76}
              strokeWidth={7}
              label={`${dailyProgress.progressPercent}%`}
            />
          </div>

          {dailyProgress.contributingEvents.length > 0 && (
            <div className="pt-2 border-t border-[#E5E7EB] space-y-1.5 max-h-24 overflow-y-auto">
              {dailyProgress.contributingEvents.slice(0, 4).map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="text-[#4B5563] truncate min-w-0 flex-1">{ev.reason}</span>
                  <span className="font-mono tabular-nums text-[#111111] shrink-0">
                    +{ev.amount} XP
                  </span>
                </div>
              ))}
            </div>
          )}
        </Surface>
      </div>

      {/* Section Tabs */}
      <SegmentedTabs
        ariaLabel="Progress sections"
        value={tab}
        onChange={setTab}
        items={[
          { id: 'overview', label: '10 Attributes' },
          {
            id: 'achievements',
            label: `Achievements (${unlockedCount}/${achievementCollection.length})`,
          },
          { id: 'history', label: `History (${progressionHistory.length})` },
        ]}
      />

      {/* 10 Attributes Grid */}
      {tab === 'overview' && (
        <div className="space-y-8">
          <ConsistencyHeatmap insights={consistencyInsights} />
          <div className="grid sm:grid-cols-2 gap-4">
            {ATTRIBUTE_DEFINITIONS.map((def) => {
              const state = data.attributes.find((a) => a.key === def.key);
              const info = getAttributeLevelInfo(state?.score ?? 0);
              const eventCount = data.xpEvents.filter((ev) => ev.attributeKey === def.key).length;
              return (
                <Surface key={def.key} className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="font-mono text-xs text-[#C92F3A]">
                        {def.shortName} · Lv. {info.level}
                      </p>
                      <h3 className="text-base font-semibold text-[#111111]">{def.name}</h3>
                      <p className="text-xs text-[#6B7280] leading-relaxed">{def.description}</p>
                    </div>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#111111] shrink-0">
                      {info.score} pts
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <ProgressBar value={info.intoLevel} max={info.needed} heightClass="h-1.5" />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-[#6B7280]">
                      <span>
                        {info.intoLevel} / {info.needed} to Lv. {info.level + 1} · {eventCount} XP events
                      </span>
                      <div className="flex items-center gap-3 font-sans">
                        <button
                          type="button"
                          onClick={() => setInspectKey(def.key)}
                          className="text-[#4B5563] hover:text-[#111111] font-medium"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedKey(def.key)}
                          className="text-[#C92F3A] hover:underline font-medium"
                        >
                          Adjust
                        </button>
                      </div>
                    </div>
                  </div>
                </Surface>
              );
            })}
          </div>

          {(data.levelHistory ?? []).length > 0 && (
            <section>
              <SectionHeader
                title="Level-up milestones"
                subtitle="Recorded character level increases from verified XP events."
              />
              <Surface className="divide-y divide-[#E5E7EB]">
                {(data.levelHistory ?? []).slice(0, 10).map((lh) => (
                  <div
                    key={lh.id}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#111111]">
                        Level {lh.previousLevel} → Level {lh.newLevel} ({lh.rankTitle})
                      </p>
                      <p className="text-xs text-[#6B7280] truncate">{lh.triggerReason}</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#6B7280] shrink-0">
                      {lh.localDate}
                    </span>
                  </div>
                ))}
              </Surface>
            </section>
          )}
        </div>
      )}

      {/* Achievement Collection */}
      {tab === 'achievements' && (
        <div className="space-y-5">
          {/* Screen #14 Achievements Showcase Pedestal */}
          <Surface className="p-6 text-center space-y-5">
            <div className="space-y-0.5">
              <p className="text-3xl font-mono font-semibold tabular-nums text-[#111111]">
                {unlockedCount} / {achievementCollection.length}
              </p>
              <p className="text-xs font-medium text-[#6B7280]">Unlocked</p>
            </div>

            <div className="flex items-center justify-center gap-4 sm:gap-6">
              {[
                {
                  Icon: Crown,
                  ring: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
                  label: 'Milestone',
                },
                {
                  Icon: Star,
                  ring: 'bg-[#EDE9FE] text-[#6D28D9] border-[#DDD6FE]',
                  label: 'Consistency',
                },
                {
                  Icon: Trophy,
                  ring: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
                  label: 'Mastery',
                },
              ].map(({ Icon, ring, label }, idx) => {
                const active = unlockedCount > idx;
                return (
                  <div key={label} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform ${
                        active ? `${ring} scale-105 shadow-sm` : 'bg-[#F3F4F6] text-[#9CA3AF] border-[#E5E7EB]'
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </span>
                    <span className="text-[11px] text-[#6B7280]">{label}</span>
                  </div>
                );
              })}
            </div>

            {(() => {
              const spotlight =
                achievementCollection.find((a) => !a.unlocked) ??
                achievementCollection.find((a) => a.unlocked);
              if (!spotlight) return null;
              return (
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3.5 max-w-md mx-auto space-y-1">
                  <p className="text-[11px] font-medium text-[#C92F3A]">
                    {spotlight.unlocked ? 'Featured Achievement' : 'Next Milestone'}
                  </p>
                  <p className="text-sm font-semibold text-[#111111]">{spotlight.title}</p>
                  <p className="text-xs text-[#6B7280]">{spotlight.conditionLabel}</p>
                </div>
              );
            })()}
          </Surface>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAchCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                achCategory === 'all'
                  ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                  : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
              }`}
            >
              All ({achievementCollection.length})
            </button>
            {(Object.keys(ACHIEVEMENT_CATEGORY_LABELS) as AchievementCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setAchCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  achCategory === cat
                    ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                    : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                {ACHIEVEMENT_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredAchievements.map((ach) => {
              const Icon = ACHIEVEMENT_ICONS[ach.iconKey] ?? Award;
              const rarity: AchievementRarity =
                ach.category === 'personal_development'
                  ? 'legendary'
                  : ach.category === 'consistency'
                    ? 'epic'
                    : ach.category === 'goals' ||
                        ach.category === 'missions' ||
                        ach.category === 'skills'
                      ? 'rare'
                      : 'common';
              return (
                <AchievementCard
                  key={ach.id}
                  title={ach.title}
                  description={ach.description}
                  conditionLabel={`${ACHIEVEMENT_CATEGORY_LABELS[ach.category]} · ${ach.conditionLabel}`}
                  unlocked={ach.unlocked}
                  unlockedAt={ach.unlockedAt}
                  rarity={rarity}
                  icon={<Icon className="w-5 h-5" />}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Unified Progression History */}
      {tab === 'history' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Events' },
                { id: 'xp', label: 'XP Earned' },
                { id: 'level_up', label: 'Level-Ups' },
                { id: 'achievement', label: 'Achievements' },
                { id: 'milestone', label: 'Milestones' },
                { id: 'attribute', label: 'Manual Adjustments' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHistoryFilter(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  historyFilter === opt.id
                    ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                    : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {filteredHistory.length === 0 ? (
            <Surface subtle className="p-6 text-center text-xs text-[#6B7280]">
              No recorded events in this category yet. Complete real activities to build your
              auditable progression ledger.
            </Surface>
          ) : (
            <Surface className="divide-y divide-[#E5E7EB]">
              {filteredHistory.slice(0, 60).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="text-[#111111] font-medium truncate">{item.title}</p>
                    <p className="text-xs text-[#6B7280] truncate">
                      {item.detail} ·{' '}
                      <span className="font-mono tabular-nums">{item.localDate}</span>
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                      item.kind === 'level_up' || item.kind === 'achievement'
                        ? 'text-[#C92F3A]'
                        : 'text-[#111111]'
                    }`}
                  >
                    {item.badgeText}
                  </span>
                </div>
              ))}
            </Surface>
          )}
        </div>
      )}

      {/* Attribute Detail Modal */}
      <Modal
        open={Boolean(inspectKey)}
        onClose={() => setInspectKey(null)}
        title={inspectKey ? `${getAttributeName(inspectKey)} Ledger` : 'Attribute Details'}
      >
        {inspectKey && (
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#6B7280]">Related XP events</p>
              {inspectedAttrEvents.length === 0 ? (
                <p className="text-xs text-[#6B7280]">
                  No XP events linked to this attribute yet.
                </p>
              ) : (
                <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-lg">
                  {inspectedAttrEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="text-[#111111] truncate">{ev.reason}</p>
                        <p className="font-mono text-[#6B7280]">{getXpEventLocalDate(ev)}</p>
                      </div>
                      <span className="font-mono font-semibold text-[#C92F3A] shrink-0">
                        +{ev.amount} XP
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[#6B7280]">Attribute point history</p>
              {inspectedAttrHistory.length === 0 ? (
                <p className="text-xs text-[#6B7280]">No point changes recorded yet.</p>
              ) : (
                <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-lg">
                  {inspectedAttrHistory.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="text-[#111111] truncate">{h.reason}</p>
                        <p className="text-[#6B7280] capitalize">
                          {h.source} · {h.timestamp.slice(0, 10)}
                        </p>
                      </div>
                      <span className="font-mono font-medium text-[#111111] shrink-0">
                        {h.delta > 0 ? `+${h.delta}` : h.delta} pts
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Reasoned Manual Attribute Adjustment Modal */}
      <Modal
        open={Boolean(selectedKey)}
        onClose={() => setSelectedKey(null)}
        title={selectedKey ? `Adjust ${getAttributeName(selectedKey)}` : 'Adjust attribute'}
      >
        <form onSubmit={handleAdjust} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">
              Point adjustment (positive or negative)
            </label>
            <Input
              type="number"
              required
              value={delta}
              onChange={(e) => setDelta(Number(e.target.value) || 0)}
              className="font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-1">
              Reason (logged to audit history)
            </label>
            <Input
              required
              placeholder="e.g., Completed offline certification exam"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Save Adjustment
          </Button>
        </form>
      </Modal>
    </div>
  );
};
