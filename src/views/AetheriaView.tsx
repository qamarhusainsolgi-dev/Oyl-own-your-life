import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Crown,
  Lock,
  MapPin,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Button, PageContainer, ProgressBar, SegmentedTabs, Surface } from '../components/UI';
import { AetheriaNewsHub } from '../components/AetheriaNewsHub';
import { useEvolve } from '../context/EvolveContext';
import {
  AETHERIA_CODEX,
  AETHERIA_KINGDOMS,
  AETHERIA_MARKET_ITEMS,
  GREYWATCH_MARCH_NODES,
  type AetheriaCodexEntry,
  type AetheriaMarketItem,
  type AetheriaRegionNode,
  type KingdomId,
} from '../data/aetheriaWorld';
import { MEDIA_ASSETS } from '../data/docsContent';
import {
  applyDispatchChoice,
  claimDailyAetherContract,
  computeAetherResonance,
  equipMarketItem,
  evaluateDailyAetherContract,
  formatConcordCurrency,
  getEquippedCosmetics,
  getKingdomAlignment,
  getTopAlignedKingdom,
  getUnlockedCodexCount,
  isCodexUnlocked,
  isNodeUnlocked,
  loadAetheriaProgress,
  purchaseMarketItem,
  saveAetheriaProgress,
  type AetheriaPlayerProgress,
} from '../engine/aetheriaEngine';
import { computeConsistencyInsights } from '../engine/consistencyEngine';
import { getAttributeName, getPastDateString, getTodayDateString } from '../engine/progression';
import { getXpEventLocalDate } from '../engine/xpEngine';
import { triggerLightHaptic } from '../platform/nativeBridge';
import { playHabitCompleteChime } from '../utils/soundEffects';
import type { NavSection } from '../types/evolve';

type CodexFilter = 'all' | AetheriaCodexEntry['category'];

const CODEX_FILTERS: Array<{ id: CodexFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'history', label: 'History' },
  { id: 'magic', label: 'Magic' },
  { id: 'kingdoms', label: 'Kingdoms' },
  { id: 'economy', label: 'Economy' },
  { id: 'people', label: 'People' },
];

export const AetheriaView: React.FC<{ onNavigate: (section: NavSection) => void }> = ({
  onNavigate,
}) => {
  const { data, totalXp, streak } = useEvolve();

  const [tab, setTab] = useState<'news' | 'map' | 'kingdoms' | 'codex' | 'market'>('news');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(GREYWATCH_MARCH_NODES[0].id);
  const [codexFilter, setCodexFilter] = useState<CodexFilter>('all');
  const [progress, setProgress] = useState<AetheriaPlayerProgress>(() => loadAetheriaProgress());
  const [dispatchFeedback, setDispatchFeedback] = useState<string | null>(null);
  const [contractFeedback, setContractFeedback] = useState<string | null>(null);
  const [marketFeedback, setMarketFeedback] = useState<string | null>(null);

  const cosmetics = useMemo(() => getEquippedCosmetics(progress), [progress]);
  const mapPalette = cosmetics.mapTheme.mapPalette ?? {
    glowCenter: '#2A303D',
    glowEdge: '#0E1015',
    river: '#3B82F6',
    forest: '#1F3A32',
    beacon: '#FCD34D',
    accentRoad: '#E5484D',
  };

  const activeDaysLast7 = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const d = getPastDateString(i);
      const active =
        data.habitLogs.some((l) => l.date === d && l.completed) ||
        data.xpEvents.some((e) => getXpEventLocalDate(e) === d && e.amount > 0);
      if (active) count += 1;
    }
    return count;
  }, [data.habitLogs, data.xpEvents]);
  const fogOpacity = Math.max(0.06, (7 - activeDaysLast7) * 0.08);

  const today = getTodayDateString();
  const completedHabitToday = data.habitLogs.some((l) => l.date === today && l.completed);
  const focusedEffortDoneToday = data.xpEvents.some(
    (e) =>
      getXpEventLocalDate(e) === today &&
      (e.sourceType === 'skill' ||
        e.sourceType === 'study' ||
        e.sourceType === 'workout' ||
        e.sourceType === 'mission')
  );
  const dailyContract = evaluateDailyAetherContract({
    today,
    completedHabitToday,
    focusedEffortDoneToday,
    progress,
  });

  const insights = useMemo(() => computeConsistencyInsights(data), [data]);

  const resonanceSummary = useMemo(
    () =>
      computeAetherResonance({
        totalXp,
        streak,
        totalSkillMinutes: insights.totalSkillMinutes,
        activeDaysLast30: insights.activeDaysLast30,
      }),
    [totalXp, streak, insights.totalSkillMinutes, insights.activeDaysLast30]
  );

  const unlockStats = useMemo(
    () => ({
      resonance: resonanceSummary.resonance,
      totalSkillMinutes: insights.totalSkillMinutes,
      streak,
      activeDaysLast30: insights.activeDaysLast30,
    }),
    [resonanceSummary.resonance, insights.totalSkillMinutes, streak, insights.activeDaysLast30]
  );

  const topKingdom = useMemo(() => getTopAlignedKingdom(data.attributes), [data.attributes]);
  const pledgedKingdom = useMemo(
    () => AETHERIA_KINGDOMS.find((k) => k.id === progress.pledgedKingdomId) ?? AETHERIA_KINGDOMS[0],
    [progress.pledgedKingdomId]
  );

  const unlockedCodexCount = useMemo(
    () =>
      getUnlockedCodexCount(progress, {
        resonance: resonanceSummary.resonance,
        totalSkillMinutes: insights.totalSkillMinutes,
        streak,
      }),
    [progress, resonanceSummary.resonance, insights.totalSkillMinutes, streak]
  );

  const completedNodeCount = Object.keys(progress.completedDispatches).length;
  const totalDispatchNodes = GREYWATCH_MARCH_NODES.filter((n) => Boolean(n.dispatch)).length;

  const selectedNode: AetheriaRegionNode = useMemo(
    () =>
      GREYWATCH_MARCH_NODES.find((n) => n.id === selectedNodeId) ?? GREYWATCH_MARCH_NODES[0],
    [selectedNodeId]
  );

  const selectedUnlocked = isNodeUnlocked(selectedNode, unlockStats);
  const selectedChoiceId = progress.completedDispatches[selectedNode.id];
  const selectedChoice = selectedNode.dispatch?.choices.find((c) => c.id === selectedChoiceId);

  const filteredCodex = useMemo(
    () =>
      codexFilter === 'all'
        ? AETHERIA_CODEX
        : AETHERIA_CODEX.filter((entry) => entry.category === codexFilter),
    [codexFilter]
  );

  const handleDispatchChoice = (nodeId: string, choiceId: string) => {
    const result = applyDispatchChoice(progress, nodeId, choiceId);
    if (!result.applied) return;
    setProgress(result.nextProgress);
    saveAetheriaProgress(result.nextProgress);
    playHabitCompleteChime();
    triggerLightHaptic(18);
    setDispatchFeedback(
      `Dispatch recorded · +${result.rewardMarks} Marks · +${result.standingDelta} House Valemont Standing`
    );
  };

  const handlePledgeKingdom = (kingdomId: KingdomId) => {
    const next: AetheriaPlayerProgress = { ...progress, pledgedKingdomId: kingdomId };
    setProgress(next);
    saveAetheriaProgress(next);
    triggerLightHaptic(12);
  };

  const handleClaimContract = () => {
    const result = claimDailyAetherContract(progress, {
      today,
      completedHabitToday,
      focusedEffortDoneToday,
    });
    if (!result.applied) return;
    setProgress(result.nextProgress);
    saveAetheriaProgress(result.nextProgress);
    playHabitCompleteChime();
    triggerLightHaptic(22);
    setContractFeedback(
      `Contract sealed · +${result.rewardMarks} Marks · +${result.standingDelta} Valemont Standing`
    );
  };

  const handleBuyOrEquip = (item: AetheriaMarketItem) => {
    const owned =
      item.defaultUnlocked || (progress.unlockedItems ?? []).includes(item.id);
    if (owned) {
      const isEquipped =
        (item.kind === 'frame' && progress.equippedFrameId === item.id) ||
        (item.kind === 'title' && progress.equippedTitleId === item.id) ||
        (item.kind === 'map_theme' && progress.equippedMapThemeId === item.id);
      const next =
        item.kind === 'title' && isEquipped
          ? equipMarketItem(progress, null, 'title')
          : equipMarketItem(progress, item.id, item.kind);
      setProgress(next);
      saveAetheriaProgress(next);
      triggerLightHaptic(10);
      setMarketFeedback(
        item.kind === 'title' && isEquipped
          ? `Removed title “${item.name}”.`
          : `Equipped ${item.name}.`
      );
      return;
    }

    const res = purchaseMarketItem(progress, item.id);
    if (!res.purchased) return;
    setProgress(res.nextProgress);
    saveAetheriaProgress(res.nextProgress);
    playHabitCompleteChime();
    triggerLightHaptic(22);
    setMarketFeedback(`Unlocked & equipped ${item.name}!`);
  };

  const chronicleEntries = useMemo(() => {
    return Object.entries(progress.completedDispatches)
      .map(([nodeId, choiceId]) => {
        const node = GREYWATCH_MARCH_NODES.find((n) => n.id === nodeId);
        const choice = node?.dispatch?.choices.find((c) => c.id === choiceId);
        if (!node || !choice) return null;
        return { nodeId, nodeName: node.name, choice };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [progress.completedDispatches]);

  return (
    <PageContainer className="space-y-6">
      {/* Atmospheric Playable World Hero */}
      <div className="relative rounded-2xl overflow-hidden border border-[#2C2C34] bg-[#0B0A10] min-h-[260px] sm:min-h-[300px] flex items-end shadow-[0_12px_32px_rgba(11,10,16,0.2)]">
        <img
          src={MEDIA_ASSETS.greywatchBanner}
          alt="Greywatch March landscape overlooking Valewatch in Aetheria"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/20" />
        <div className="relative z-10 p-5 sm:p-8 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-2xl text-white space-y-2">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/80">
              Greywatch March · {pledgedKingdom.name} Charter
            </p>
            <h1 className="font-fantasy text-3xl sm:text-4xl font-semibold tracking-wide">
              Aetheria
            </h1>
            <p className="text-sm text-white/85 leading-relaxed">
              Your real-life consistency powers Aether Resonance—unlocking frontier dispatches,
              House Valemont standing, and sealed canon lore without idle grinding.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <img
              src={MEDIA_ASSETS.valemontCrest}
              alt="House Valemont crest"
              className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover border border-white/25 bg-black/40"
            />
            <div className="text-white space-y-0.5">
              <p className="text-[11px] text-white/70">World Tier {resonanceSummary.tier}</p>
              <p className="font-fantasy text-lg font-semibold leading-tight">
                {resonanceSummary.tierName}
              </p>
              <p className="font-mono text-xs tabular-nums text-white/85">
                {resonanceSummary.resonance} Resonance
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Resonance & Economy Readout */}
      <Surface className="p-4 sm:p-5 space-y-3.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="space-y-0.5">
            <p className="text-xs text-[#6B7280]">Resonance</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
              {resonanceSummary.resonance}
            </p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-[#6B7280]">Valemont standing</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
              {progress.standing}
            </p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-[#6B7280]">Concord purse</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
              {formatConcordCurrency(progress.marks)}
            </p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-[#6B7280]">Dispatches · Codex</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
              {completedNodeCount}/{totalDispatchNodes}{' '}
              <span className="text-xs font-sans font-normal text-[#6B7280]">
                · {unlockedCodexCount}/{AETHERIA_CODEX.length} lore
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-[#E5E7EB]">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#4B5563]">
              {resonanceSummary.nextTierName
                ? `Progress to ${resonanceSummary.nextTierName} (Tier ${resonanceSummary.tier + 1})`
                : 'Maximum World Tier reached'}
            </span>
            <span className="font-mono tabular-nums text-[#6B7280]">
              {resonanceSummary.progressPercent}%
            </span>
          </div>
          <ProgressBar
            value={resonanceSummary.progressPercent}
            max={100}
            heightClass="h-1.5"
          />
          <p className="text-[11px] text-[#6B7280]">
            Real XP ({totalXp}) + {streak}d streak (×15) + {insights.totalSkillMinutes}m skill
            practice (×1.5) + {insights.activeDaysLast30} active{' '}
            {insights.activeDaysLast30 === 1 ? 'day' : 'days'} last 30d (×10).
          </p>
        </div>
      </Surface>

      {/* Daily Aether Contract (Real effort -> Marks & Standing) */}
      <div
        className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
          dailyContract.claimed
            ? 'border-[#A7F3D0] bg-[#ECFDF5]'
            : 'border-[#2C2C34] bg-gradient-to-br from-[#111526] via-[#17162A] to-[#261220] text-white shadow-[0_10px_28px_rgba(16,20,38,0.18)]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 sm:gap-4">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-[11px] font-semibold tracking-[0.08em] uppercase ${
                  dailyContract.claimed ? 'text-[#047857]' : 'text-[#FCD34D]'
                }`}
              >
                Daily Aether Contract
              </span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  dailyContract.claimed ? 'text-[#047857]' : 'text-white/75'
                }`}
              >
                +{dailyContract.rewardMarks} M · +{dailyContract.standingDelta} Standing
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium border ${
                  dailyContract.habitDone
                    ? dailyContract.claimed
                      ? 'border-[#047857]/30 bg-white/70 text-[#047857]'
                      : 'border-[#6EE7B7]/40 bg-[#047857]/25 text-[#A7F3D0]'
                    : 'border-white/15 bg-white/8 text-white/80'
                }`}
              >
                {dailyContract.habitDone && <Check className="w-3.5 h-3.5 shrink-0" />}
                1 Habit today
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium border ${
                  dailyContract.focusedEffortDone
                    ? dailyContract.claimed
                      ? 'border-[#047857]/30 bg-white/70 text-[#047857]'
                      : 'border-[#6EE7B7]/40 bg-[#047857]/25 text-[#A7F3D0]'
                    : 'border-white/15 bg-white/8 text-white/80'
                }`}
              >
                {dailyContract.focusedEffortDone && <Check className="w-3.5 h-3.5 shrink-0" />}
                1 Skill, study, workout, or quest
              </span>
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            {dailyContract.claimed ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#047857] text-white px-4 py-2 text-xs font-semibold">
                <Check className="w-3.5 h-3.5" />
                Sealed Today
              </span>
            ) : dailyContract.ready ? (
              <Button
                size="sm"
                onClick={handleClaimContract}
                className="w-full sm:w-auto rounded-full px-5 shadow-[0_6px_18px_rgba(229,62,77,0.35)]"
              >
                Claim Reward
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {!dailyContract.habitDone && (
                  <button
                    type="button"
                    onClick={() => onNavigate('habits')}
                    className="flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/18 text-xs font-medium text-white transition-colors whitespace-nowrap"
                  >
                    Open Habits
                  </button>
                )}
                {!dailyContract.focusedEffortDone && (
                  <button
                    type="button"
                    onClick={() => onNavigate('skills')}
                    className="flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-full bg-[#E53E4D] hover:bg-[#C92F3A] text-xs font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    Focus Timer
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        {contractFeedback && (
          <p
            role="status"
            className={`text-xs font-medium mt-2.5 ${
              dailyContract.claimed ? 'text-[#047857]' : 'text-[#FCD34D]'
            }`}
          >
            {contractFeedback}
          </p>
        )}
      </div>

      {/* Primary World Tabs */}
      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <SegmentedTabs
          ariaLabel="Aetheria sections"
          value={tab}
          onChange={(next) => {
            setTab(next);
            setDispatchFeedback(null);
            setMarketFeedback(null);
          }}
          items={[
            { id: 'news', label: 'News' },
            { id: 'map', label: 'Map' },
            { id: 'kingdoms', label: 'Kingdoms' },
            { id: 'codex', label: 'Codex' },
            { id: 'market', label: 'Market' },
          ]}
        />
      </div>

      {/* Tab 0: Aetheria News Hub & Eligibility */}
      {tab === 'news' && <AetheriaNewsHub onNavigate={onNavigate} />}

      {/* Tab 1: Interactive Greywatch March Map & Field Dispatches */}
      {tab === 'map' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden border border-[#2C2C34] bg-[#14171D]">
              {/* Stylized Topographic Cartography SVG */}
              <svg
                viewBox="0 0 100 78"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="gwGlow" cx="46%" cy="54%" r="60%">
                    <stop offset="0%" stopColor={mapPalette.glowCenter} stopOpacity="0.96" />
                    <stop offset="100%" stopColor={mapPalette.glowEdge} stopOpacity="1" />
                  </radialGradient>
                  <radialGradient id="beaconGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={mapPalette.beacon} stopOpacity="0.85" />
                    <stop offset="100%" stopColor={mapPalette.beacon} stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="100" height="78" fill="url(#gwGlow)" />

                {/* Subtle contour rings */}
                <path
                  d="M5 18 Q25 10 48 16 T96 14"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                />
                <path
                  d="M4 32 Q28 24 52 28 T96 24"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="0.35"
                  opacity="0.7"
                />
                <path
                  d="M6 64 Q36 58 68 62 T96 58"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="0.35"
                  opacity="0.55"
                />

                {/* Greywood Forest cluster (east) */}
                <g fill={mapPalette.forest} opacity="0.85">
                  <circle cx="80" cy="40" r="4.5" />
                  <circle cx="85" cy="45" r="5" />
                  <circle cx="77" cy="48" r="4" />
                  <circle cx="82" cy="52" r="4.5" />
                  <circle cx="88" cy="39" r="3.5" />
                  <circle cx="72" cy="38" r="3.2" />
                </g>

                {/* Watch Hills & Veil-scar highland contour (north) */}
                <g fill="none" stroke="#6B7280" strokeWidth="0.55" opacity="0.65">
                  <path d="M32 22 L38 15 L44 22" />
                  <path d="M40 20 L46 12 L52 20" />
                  <path d="M64 19 L71 10 L78 19" />
                  <path d="M72 22 L78 14 L84 22" />
                </g>

                {/* Vale River */}
                <path
                  d="M12 22 C16 32, 18 42, 24 52 C28 60, 34 62, 46 58 C56 55, 64 62, 66 78"
                  fill="none"
                  stroke={mapPalette.river}
                  strokeWidth="1.6"
                  strokeOpacity="0.68"
                  strokeLinecap="round"
                />
                <path
                  d="M12 22 C16 32, 18 42, 24 52 C28 60, 34 62, 46 58 C56 55, 64 62, 66 78"
                  fill="none"
                  stroke="#E0F2FE"
                  strokeWidth="0.45"
                  strokeOpacity="0.45"
                />

                {/* Living Watchtower Beacons (lit by real active days in the last 7 days) */}
                {[
                  { cx: 18, cy: 36 },
                  { cx: 25, cy: 52 },
                  { cx: 36, cy: 56 },
                  { cx: 46, cy: 46 },
                  { cx: 56, cy: 58 },
                  { cx: 64, cy: 66 },
                  { cx: 44, cy: 26 },
                ].map((b, i) => {
                  const lit = i < activeDaysLast7;
                  return lit ? (
                    <g key={i}>
                      <circle cx={b.cx} cy={b.cy} r="4.8" fill="url(#beaconGlow)" />
                      <circle cx={b.cx} cy={b.cy} r="0.9" fill="#FFFFFF" />
                    </g>
                  ) : (
                    <circle key={i} cx={b.cx} cy={b.cy} r="0.7" fill="#6B7280" opacity="0.45" />
                  );
                })}

                {/* Crown Road & Old Timber Road */}
                <path
                  d="M25 62 L46 54 L64 68"
                  fill="none"
                  stroke="#D1D5DB"
                  strokeWidth="0.6"
                  strokeDasharray="1.8 1.2"
                  strokeOpacity="0.55"
                />
                <path
                  d="M46 54 L76 44"
                  fill="none"
                  stroke="#D1D5DB"
                  strokeWidth="0.55"
                  strokeDasharray="1.8 1.2"
                  strokeOpacity="0.5"
                />
                <path
                  d="M46 54 L42 24 L74 20"
                  fill="none"
                  stroke={mapPalette.accentRoad}
                  strokeWidth="0.55"
                  strokeDasharray="1.5 1.5"
                  strokeOpacity="0.6"
                />
                <path
                  d="M46 54 L20 36"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="0.5"
                  strokeDasharray="1.4 1.4"
                  strokeOpacity="0.5"
                />

                {/* Dynamic frontier fog that clears as weekly consistency rises */}
                <rect width="100" height="78" fill="#CBD5E1" opacity={fogOpacity} />

                {/* Region labels */}
                <text x="80" y="60" fill="#86EFAC" fontSize="2.7" opacity="0.7" textAnchor="middle">
                  GREYWOOD
                </text>
                <text x="45" y="10" fill="#9CA3AF" fontSize="2.6" opacity="0.7" textAnchor="middle">
                  WATCH HILLS
                </text>
                <text x="15" y="54" fill="#93C5FD" fontSize="2.5" opacity="0.72" textAnchor="middle">
                  Vale River
                </text>

                {/* Minimal Compass Rose */}
                <g transform="translate(90, 68)" opacity="0.65">
                  <circle cx="0" cy="0" r="4.8" fill="none" stroke="#9CA3AF" strokeWidth="0.35" />
                  <path d="M0 -4 L1 0 L0 4 L-1 0 Z" fill="#E5484D" />
                  <text x="0" y="-5.6" fill="#D1D5DB" fontSize="2.4" textAnchor="middle">
                    N
                  </text>
                </g>
              </svg>

              {/* Accessible Interactive Map Pins */}
              {GREYWATCH_MARCH_NODES.map((node) => {
                const unlocked = isNodeUnlocked(node, unlockStats);
                const done = Boolean(progress.completedDispatches[node.id]);
                const isSelected = node.id === selectedNode.id;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setSelectedNodeId(node.id);
                      setDispatchFeedback(null);
                    }}
                    style={{
                      left: `${node.coordinates.x}%`,
                      top: `${node.coordinates.y}%`,
                    }}
                    aria-label={`${node.name}: ${done ? 'completed' : unlocked ? 'unlocked' : 'locked'}`}
                    aria-pressed={isSelected}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg p-1 ${
                      isSelected ? 'z-20' : 'z-10'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 transition-transform ${
                        isSelected ? 'scale-115 shadow-lg' : 'group-hover:scale-105'
                      } ${
                        done
                          ? 'bg-[#047857] border-[#A7F3D0] text-white'
                          : unlocked
                            ? node.kind === 'restricted'
                              ? 'bg-[#B45309] border-[#FDE68A] text-white'
                              : 'bg-[#E5484D] border-white text-white'
                            : 'bg-[#1F2937]/95 border-[#4B5563] text-[#9CA3AF]'
                      }`}
                    >
                      {done ? (
                        <Check className="w-4 h-4" />
                      ) : unlocked ? (
                        node.kind === 'exploration' ? (
                          <Compass className="w-4 h-4" />
                        ) : (
                          <MapPin className="w-4 h-4" />
                        )
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[11px] font-medium whitespace-nowrap shadow max-w-[78px] sm:max-w-none truncate ${
                        isSelected
                          ? 'bg-white text-[#111111]'
                          : 'bg-black/75 text-white/90'
                      }`}
                    >
                      {node.name.replace('Old Northwatch Ruin', 'Northwatch').replace('Flooded Survey Vault', 'Survey Vault')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#686B7B] px-1">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E53E4D]" /> Ready dispatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#047857]" /> Completed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4B5563]" /> Locked
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#B45309] font-medium">
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                Watchfires: {activeDaysLast7}/7 lit
              </span>
            </div>
          </div>

          {/* Selected Node Detail & Field Dispatch */}
          <Surface className="lg:col-span-5 p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs text-[#6B7280] capitalize">
                {selectedNode.kind} · {selectedNode.travelNote}
              </p>
              <h2 className="font-fantasy text-2xl font-semibold text-[#111111]">
                {selectedNode.name}
              </h2>
            </div>

            <p className="text-sm text-[#374151] leading-relaxed">{selectedNode.summary}</p>

            {!selectedUnlocked ? (
              <div className="pt-3 border-t border-[#E5E7EB] space-y-3">
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#111111]">Unlock through real effort</p>
                    <p className="text-xs text-[#6B7280]">{selectedNode.requirement.label}</p>
                    <p className="text-[11px] font-mono tabular-nums text-[#6B7280]">
                      Current: {resonanceSummary.resonance}/{selectedNode.requirement.minResonance}{' '}
                      Res
                      {selectedNode.requirement.minSkillMinutes
                        ? ` · ${insights.totalSkillMinutes}/${selectedNode.requirement.minSkillMinutes}m skill`
                        : ''}
                      {selectedNode.requirement.minStreak
                        ? ` · ${streak}/${selectedNode.requirement.minStreak}d streak`
                        : ''}
                      {selectedNode.requirement.minActiveDays
                        ? ` · ${insights.activeDaysLast30}/${selectedNode.requirement.minActiveDays} active days`
                        : ''}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => onNavigate('habits')}>
                    Open Habits
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onNavigate('skills')}>
                    Start Focus Timer
                  </Button>
                </div>
              </div>
            ) : selectedNode.dispatch ? (
              <div className="pt-3 border-t border-[#E5E7EB] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C92F3A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Field Dispatch</span>
                </div>
                <p className="text-sm text-[#111111] leading-relaxed">
                  {selectedNode.dispatch.prompt}
                </p>

                {selectedChoice ? (
                  <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[#047857]">
                      Resolved: {selectedChoice.label}
                    </p>
                    <p className="text-xs text-[#111111] leading-relaxed">
                      {selectedChoice.outcome}
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-[#047857] pt-0.5">
                      +{selectedChoice.rewardMarks} Marks · +{selectedChoice.standingDelta} Standing
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {selectedNode.dispatch.choices.map((choice) => (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => handleDispatchChoice(selectedNode.id, choice.id)}
                        className="w-full min-h-[56px] rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-left hover:border-[#E5484D] hover:bg-[#FCEEEF]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
                      >
                        <p className="text-sm font-medium text-[#111111]">{choice.label}</p>
                        <p className="text-[11px] font-mono tabular-nums text-[#6B7280] mt-0.5">
                          Reward: +{choice.rewardMarks} M · +{choice.standingDelta} Standing
                          {choice.codexUnlockId ? ' · Unlocks Codex lore' : ''}
                        </p>
                      </button>
                    ))}
                  </div>
                )}

                {dispatchFeedback && (
                  <p className="text-xs font-medium text-[#047857]" role="status">
                    {dispatchFeedback}
                  </p>
                )}
              </div>
            ) : (
              <div className="pt-3 border-t border-[#E5E7EB] space-y-1.5">
                <p className="text-xs font-semibold text-[#B45309]">Restricted Frontier Site</p>
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  You have earned clearance to survey the Veil-scar ridge. Future Greywatch chapters
                  will continue directly from your standing and unlocked Codex records here.
                </p>
              </div>
            )}
          </Surface>

          {/* Field Chronicle Log of completed dispatches */}
          {chronicleEntries.length > 0 && (
            <Surface className="lg:col-span-12 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-fantasy text-lg font-semibold text-[#12131A]">
                  Field Chronicle
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#686B7B]">
                  {chronicleEntries.length} recorded
                </span>
              </div>
              <div className="divide-y divide-[#E8E6F0]">
                {chronicleEntries.map((entry) => (
                  <div
                    key={entry.nodeId}
                    className="py-3 first:pt-1 last:pb-1 flex flex-wrap items-start justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5 flex-1">
                      <p className="text-sm font-semibold text-[#12131A]">
                        {entry.nodeName} · {entry.choice.label}
                      </p>
                      <p className="text-xs text-[#686B7B] leading-relaxed">
                        {entry.choice.outcome}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#047857] shrink-0">
                      +{entry.choice.rewardMarks} M · +{entry.choice.standingDelta} St
                    </span>
                  </div>
                ))}
              </div>
            </Surface>
          )}
        </div>
      )}

      {/* Tab 2: The Five Sovereign Kingdoms */}
      {tab === 'kingdoms' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AETHERIA_KINGDOMS.map((kingdom) => {
            const alignment = getKingdomAlignment(kingdom, data.attributes);
            const isTopAligned = kingdom.id === topKingdom.id && alignment > 0;
            const isPledged = kingdom.id === progress.pledgedKingdomId;

            return (
              <Surface key={kingdom.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <p className="text-xs text-[#6B7280]">
                        {kingdom.epithet}
                        {isTopAligned ? ' · Best match' : ''}
                      </p>
                      <h3 className="font-fantasy text-xl font-semibold text-[#111111]">
                        {kingdom.name}
                      </h3>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${kingdom.badgeBg} ${kingdom.badgeText}`}
                    >
                      {isPledged ? <Crown className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                    </span>
                  </div>

                  <p className="text-xs text-[#4B5563] leading-relaxed">{kingdom.summary}</p>

                  <div className="pt-2 border-t border-[#E5E7EB] space-y-1 text-xs text-[#6B7280]">
                    <p>
                      Capital: <span className="text-[#111111] font-medium">{kingdom.capital}</span>{' '}
                      · {kingdom.dynasty}
                    </p>
                    <p className="truncate">Academy: {kingdom.academy}</p>
                    <p>
                      Affinity:{' '}
                      <span className="text-[#111111] font-medium">
                        {kingdom.affinityAttributes.map((k) => getAttributeName(k)).join(' & ')}
                      </span>{' '}
                      · <span className="font-mono tabular-nums">{alignment} pts</span>
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={isPledged ? 'secondary' : 'outline'}
                  disabled={isPledged}
                  onClick={() => handlePledgeKingdom(kingdom.id)}
                  className="w-full min-h-[44px]"
                >
                  {isPledged ? (
                    <>
                      <Check className="w-4 h-4" />
                      Pledged Charter
                    </>
                  ) : (
                    `Pledge to ${kingdom.name}`
                  )}
                </Button>
              </Surface>
            );
          })}
        </div>
      )}

      {/* Tab 3: World Codex Archive */}
      {tab === 'codex' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {CODEX_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCodexFilter(opt.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                  codexFilter === opt.id
                    ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                    : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {filteredCodex.map((entry) => {
              const unlocked = isCodexUnlocked(entry, progress, {
                resonance: resonanceSummary.resonance,
                totalSkillMinutes: insights.totalSkillMinutes,
                streak,
              });
              return (
                <Surface key={entry.id} className="p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[11px] text-[#6B7280] capitalize">
                        {entry.category} · {entry.status}
                      </p>
                      <h3 className="text-base font-semibold text-[#111111]">{entry.title}</h3>
                    </div>
                    <span className="shrink-0 text-[#6B7280]">
                      {unlocked ? (
                        <BookOpen className="w-4 h-4 text-[#C92F3A]" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </span>
                  </div>

                  {unlocked ? (
                    <p className="text-sm text-[#374151] leading-relaxed">{entry.summary}</p>
                  ) : (
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      Sealed entry — {entry.unlockRequirementLabel}.
                    </p>
                  )}
                </Surface>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Concord Market (Spend earned Marks on cosmetic rewards) */}
      {tab === 'market' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#2C2C34] bg-gradient-to-r from-[#111526] to-[#261220] text-white p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FCD34D]">
                Concord Market · Trophy Exchange
              </p>
              <p className="text-sm text-white/85">
                Spend Marks earned from real habits, contracts, and dispatches on frames, titles,
                and map charts.
              </p>
            </div>
            <span className="font-mono text-xl font-semibold tabular-nums text-[#FCD34D] shrink-0">
              {formatConcordCurrency(progress.marks)}
            </span>
          </div>

          {marketFeedback && (
            <p role="status" className="text-xs font-medium text-[#047857] px-1">
              {marketFeedback}
            </p>
          )}

          {(['frame', 'title', 'map_theme'] as const).map((kind) => {
            const label =
              kind === 'frame'
                ? 'Profile Frames'
                : kind === 'title'
                  ? 'Earned Titles'
                  : 'Greywatch Map Charts';
            const group = AETHERIA_MARKET_ITEMS.filter((i) => i.kind === kind);
            return (
              <section key={kind} className="space-y-3">
                <h2 className="text-sm font-semibold text-[#12131A]">{label}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {group.map((item) => {
                    const owned =
                      item.defaultUnlocked || (progress.unlockedItems ?? []).includes(item.id);
                    const equipped =
                      (kind === 'frame' && progress.equippedFrameId === item.id) ||
                      (kind === 'title' && progress.equippedTitleId === item.id) ||
                      (kind === 'map_theme' && progress.equippedMapThemeId === item.id);
                    const canAfford = progress.marks >= item.costMarks;

                    return (
                      <Surface key={item.id} className="p-4 flex flex-col justify-between gap-3.5">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-[#12131A]">{item.name}</h3>
                              <p className="text-xs text-[#686B7B] leading-relaxed mt-0.5">
                                {item.description}
                              </p>
                            </div>
                            {kind === 'frame' && (
                              <span
                                className={`h-8 w-8 rounded-full bg-[#12131A] shrink-0 ${item.ringClass}`}
                                aria-hidden="true"
                              />
                            )}
                            {kind === 'map_theme' && item.mapPalette && (
                              <span
                                className="h-8 w-8 rounded-lg border border-[#2C2C34] shrink-0"
                                style={{
                                  background: `radial-gradient(circle at 35% 35%, ${item.mapPalette.river}, ${item.mapPalette.glowEdge})`,
                                }}
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </div>

                        {!owned && !canAfford ? (
                          <button
                            type="button"
                            disabled
                            className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D5D2E0] bg-[#EFEEF5] px-3.5 text-xs font-semibold text-[#686B7B] cursor-not-allowed whitespace-nowrap"
                          >
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                            {item.costMarks} M · Locked
                          </button>
                        ) : (
                          <Button
                            size="sm"
                            variant={equipped ? 'secondary' : owned ? 'outline' : 'primary'}
                            onClick={() => handleBuyOrEquip(item)}
                            className="w-full min-h-[42px]"
                          >
                            {equipped
                              ? kind === 'title'
                                ? 'Equipped (Tap to clear)'
                                : 'Equipped'
                              : owned
                                ? 'Equip'
                                : `${item.costMarks} M · Unlock`}
                          </Button>
                        )}
                      </Surface>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </PageContainer>
  );
};
