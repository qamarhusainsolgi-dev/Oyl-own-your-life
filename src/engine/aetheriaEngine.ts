import {
  AETHERIA_CODEX,
  AETHERIA_KINGDOMS,
  AETHERIA_MARKET_ITEMS,
  AETHERIA_MASTERY_TIERS,
  GREYWATCH_MARCH_NODES,
  type AetheriaCodexEntry,
  type AetheriaKingdom,
  type AetheriaMarketItem,
  type AetheriaRegionNode,
  type KingdomId,
} from '../data/aetheriaWorld';
import type { AttributeState } from '../types/evolve';

export interface AetheriaPlayerProgress {
  pledgedKingdomId: KingdomId;
  completedDispatches: Record<string, string>; // nodeId -> choiceId
  marks: number; // Concord silver Marks earned through verified expeditions
  standing: number; // House Valemont regional standing
  claimedContracts: string[]; // local YYYY-MM-DD dates claimed for Daily Aether Contract
  unlockedItems: string[]; // Concord Market item IDs owned
  equippedFrameId: string;
  equippedTitleId: string | null;
  equippedMapThemeId: string;
}

export interface DailyAetherContractStatus {
  date: string;
  habitDone: boolean;
  focusedEffortDone: boolean;
  ready: boolean;
  claimed: boolean;
  rewardMarks: number;
  standingDelta: number;
}

export interface AetheriaResonanceSummary {
  resonance: number;
  tier: number;
  tierName: string;
  nextTierName: string | null;
  progressPercent: number;
  xpIntoTier: number;
  xpNeededForNext: number;
}

const AETHERIA_STORAGE_KEY = 'oyl_aetheria_progress_v1';

export const DAILY_CONTRACT_MARKS = 30;
export const DAILY_CONTRACT_STANDING = 25;

export const DEFAULT_AETHERIA_PROGRESS: AetheriaPlayerProgress = {
  pledgedKingdomId: 'aurelia',
  completedDispatches: {},
  marks: 0,
  standing: 0,
  claimedContracts: [],
  unlockedItems: ['frame_crimson', 'map_night'],
  equippedFrameId: 'frame_crimson',
  equippedTitleId: null,
  equippedMapThemeId: 'map_night',
};

export const AETHERIA_UPDATED_EVENT = 'oyl:aetheria-updated';

/**
 * Computes Aether Resonance strictly from real-world OYL activity.
 * Zero fake idle clicking or pay-to-win grinding.
 */
export function computeAetherResonance(input: {
  totalXp: number;
  streak: number;
  totalSkillMinutes: number;
  activeDaysLast30: number;
}): AetheriaResonanceSummary {
  const resonance = Math.max(
    0,
    Math.floor(input.totalXp) +
      Math.max(0, input.streak) * 15 +
      Math.floor(Math.max(0, input.totalSkillMinutes) * 1.5) +
      Math.max(0, input.activeDaysLast30) * 10
  );

  let currentIndex = 0;
  for (let i = 0; i < AETHERIA_MASTERY_TIERS.length; i++) {
    if (resonance >= AETHERIA_MASTERY_TIERS[i].minResonance) {
      currentIndex = i;
    }
  }
  const current = AETHERIA_MASTERY_TIERS[currentIndex];
  const next = AETHERIA_MASTERY_TIERS[currentIndex + 1] ?? null;

  if (!next) {
    return {
      resonance,
      tier: current.tier,
      tierName: current.name,
      nextTierName: null,
      progressPercent: 100,
      xpIntoTier: resonance - current.minResonance,
      xpNeededForNext: 0,
    };
  }

  const span = Math.max(1, next.minResonance - current.minResonance);
  const into = Math.max(0, resonance - current.minResonance);
  return {
    resonance,
    tier: current.tier,
    tierName: current.name,
    nextTierName: next.name,
    progressPercent: Math.min(100, Math.round((into / span) * 100)),
    xpIntoTier: into,
    xpNeededForNext: span,
  };
}

export function formatConcordCurrency(totalMarks: number): string {
  const safeMarks = Math.max(0, Math.floor(totalMarks));
  const crowns = Math.floor(safeMarks / 100);
  const marks = safeMarks % 100;
  if (crowns > 0) {
    return `${crowns} Cr ${marks} M`;
  }
  return `${marks} M`;
}

export function getKingdomAlignment(
  kingdom: AetheriaKingdom,
  attributes: AttributeState[]
): number {
  return kingdom.affinityAttributes.reduce((sum, key) => {
    const found = attributes.find((a) => a.key === key);
    return sum + (found?.score ?? 0);
  }, 0);
}

export function getTopAlignedKingdom(attributes: AttributeState[]): AetheriaKingdom {
  let best = AETHERIA_KINGDOMS[0];
  let bestScore = -1;
  for (const kingdom of AETHERIA_KINGDOMS) {
    const score = getKingdomAlignment(kingdom, attributes);
    if (score > bestScore) {
      bestScore = score;
      best = kingdom;
    }
  }
  return best;
}

export function isNodeUnlocked(
  node: AetheriaRegionNode,
  stats: { resonance: number; totalSkillMinutes: number; streak: number; activeDaysLast30: number }
): boolean {
  const req = node.requirement;
  if (stats.resonance < req.minResonance) return false;
  if (req.minSkillMinutes !== undefined && stats.totalSkillMinutes < req.minSkillMinutes) {
    return false;
  }
  if (req.minStreak !== undefined && stats.streak < req.minStreak) return false;
  if (req.minActiveDays !== undefined && stats.activeDaysLast30 < req.minActiveDays) return false;
  return true;
}

export function isCodexUnlocked(
  entry: AetheriaCodexEntry,
  progress: AetheriaPlayerProgress,
  stats: { resonance: number; totalSkillMinutes: number; streak: number }
): boolean {
  if (entry.requiresNodeId && progress.completedDispatches[entry.requiresNodeId]) {
    return true;
  }
  if (stats.resonance < entry.minResonance) return false;
  if (entry.minSkillMinutes !== undefined && stats.totalSkillMinutes < entry.minSkillMinutes) {
    return false;
  }
  if (entry.minStreak !== undefined && stats.streak < entry.minStreak) return false;
  return true;
}

export function applyDispatchChoice(
  progress: AetheriaPlayerProgress,
  nodeId: string,
  choiceId: string
): { nextProgress: AetheriaPlayerProgress; rewardMarks: number; standingDelta: number; applied: boolean } {
  if (progress.completedDispatches[nodeId]) {
    return { nextProgress: progress, rewardMarks: 0, standingDelta: 0, applied: false };
  }
  const node = GREYWATCH_MARCH_NODES.find((n) => n.id === nodeId);
  const choice = node?.dispatch?.choices.find((c) => c.id === choiceId);
  if (!node || !choice) {
    return { nextProgress: progress, rewardMarks: 0, standingDelta: 0, applied: false };
  }

  return {
    nextProgress: {
      ...progress,
      completedDispatches: {
        ...progress.completedDispatches,
        [nodeId]: choiceId,
      },
      marks: progress.marks + choice.rewardMarks,
      standing: progress.standing + choice.standingDelta,
    },
    rewardMarks: choice.rewardMarks,
    standingDelta: choice.standingDelta,
    applied: true,
  };
}

export function evaluateDailyAetherContract(input: {
  today: string;
  completedHabitToday: boolean;
  focusedEffortDoneToday: boolean;
  progress: AetheriaPlayerProgress;
}): DailyAetherContractStatus {
  const claimed = Array.isArray(input.progress.claimedContracts)
    ? input.progress.claimedContracts.includes(input.today)
    : false;
  const ready = input.completedHabitToday && input.focusedEffortDoneToday && !claimed;
  return {
    date: input.today,
    habitDone: input.completedHabitToday,
    focusedEffortDone: input.focusedEffortDoneToday,
    ready,
    claimed,
    rewardMarks: DAILY_CONTRACT_MARKS,
    standingDelta: DAILY_CONTRACT_STANDING,
  };
}

export function claimDailyAetherContract(
  progress: AetheriaPlayerProgress,
  input: {
    today: string;
    completedHabitToday: boolean;
    focusedEffortDoneToday: boolean;
  }
): {
  nextProgress: AetheriaPlayerProgress;
  rewardMarks: number;
  standingDelta: number;
  applied: boolean;
} {
  const status = evaluateDailyAetherContract({ ...input, progress });
  if (!status.ready) {
    return { nextProgress: progress, rewardMarks: 0, standingDelta: 0, applied: false };
  }
  const existing = Array.isArray(progress.claimedContracts) ? progress.claimedContracts : [];
  return {
    nextProgress: {
      ...progress,
      marks: progress.marks + DAILY_CONTRACT_MARKS,
      standing: progress.standing + DAILY_CONTRACT_STANDING,
      claimedContracts: [...existing, input.today],
    },
    rewardMarks: DAILY_CONTRACT_MARKS,
    standingDelta: DAILY_CONTRACT_STANDING,
    applied: true,
  };
}

export function purchaseMarketItem(
  progress: AetheriaPlayerProgress,
  itemId: string
): { nextProgress: AetheriaPlayerProgress; purchased: boolean; item: AetheriaMarketItem | null } {
  const item = AETHERIA_MARKET_ITEMS.find((i) => i.id === itemId) ?? null;
  if (!item) return { nextProgress: progress, purchased: false, item: null };

  const owned = new Set(progress.unlockedItems ?? ['frame_crimson', 'map_night']);
  if (owned.has(item.id) || item.defaultUnlocked) {
    return { nextProgress: progress, purchased: false, item };
  }
  if (progress.marks < item.costMarks) {
    return { nextProgress: progress, purchased: false, item };
  }

  owned.add(item.id);
  const next: AetheriaPlayerProgress = {
    ...progress,
    marks: progress.marks - item.costMarks,
    unlockedItems: Array.from(owned),
    equippedFrameId: item.kind === 'frame' ? item.id : progress.equippedFrameId,
    equippedTitleId: item.kind === 'title' ? item.id : progress.equippedTitleId,
    equippedMapThemeId: item.kind === 'map_theme' ? item.id : progress.equippedMapThemeId,
  };
  return { nextProgress: next, purchased: true, item };
}

export function equipMarketItem(
  progress: AetheriaPlayerProgress,
  itemId: string | null,
  kind: AetheriaMarketItem['kind']
): AetheriaPlayerProgress {
  if (kind === 'title' && itemId === null) {
    return { ...progress, equippedTitleId: null };
  }
  const item = AETHERIA_MARKET_ITEMS.find((i) => i.id === itemId && i.kind === kind);
  if (!item) return progress;
  const owned = progress.unlockedItems ?? ['frame_crimson', 'map_night'];
  if (!item.defaultUnlocked && !owned.includes(item.id)) return progress;

  return {
    ...progress,
    equippedFrameId: kind === 'frame' ? item.id : progress.equippedFrameId,
    equippedTitleId: kind === 'title' ? item.id : progress.equippedTitleId,
    equippedMapThemeId: kind === 'map_theme' ? item.id : progress.equippedMapThemeId,
  };
}

export function getEquippedCosmetics(progress: AetheriaPlayerProgress): {
  frame: AetheriaMarketItem;
  title: AetheriaMarketItem | null;
  mapTheme: AetheriaMarketItem;
} {
  const frame =
    AETHERIA_MARKET_ITEMS.find((i) => i.kind === 'frame' && i.id === progress.equippedFrameId) ??
    AETHERIA_MARKET_ITEMS.find((i) => i.id === 'frame_crimson')!;
  const title = progress.equippedTitleId
    ? AETHERIA_MARKET_ITEMS.find((i) => i.kind === 'title' && i.id === progress.equippedTitleId) ??
      null
    : null;
  const mapTheme =
    AETHERIA_MARKET_ITEMS.find(
      (i) => i.kind === 'map_theme' && i.id === progress.equippedMapThemeId
    ) ?? AETHERIA_MARKET_ITEMS.find((i) => i.id === 'map_night')!;
  return { frame, title, mapTheme };
}

export function loadAetheriaProgress(): AetheriaPlayerProgress {
  try {
    if (typeof window === 'undefined') return { ...DEFAULT_AETHERIA_PROGRESS };
    const raw = window.localStorage.getItem(AETHERIA_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_AETHERIA_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<AetheriaPlayerProgress>;
    const validKingdom = AETHERIA_KINGDOMS.some((k) => k.id === parsed.pledgedKingdomId)
      ? (parsed.pledgedKingdomId as KingdomId)
      : 'aurelia';
    const completedDispatches: Record<string, string> = {};
    if (parsed.completedDispatches && typeof parsed.completedDispatches === 'object') {
      for (const [k, v] of Object.entries(parsed.completedDispatches)) {
        if (typeof v === 'string' && v.trim()) completedDispatches[k] = v;
      }
    }
    const claimedContracts = Array.isArray(parsed.claimedContracts)
      ? parsed.claimedContracts.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))
      : [];
    const defaultOwned = ['frame_crimson', 'map_night'];
    const rawOwned = Array.isArray(parsed.unlockedItems)
      ? parsed.unlockedItems.filter((id): id is string => typeof id === 'string')
      : [];
    const unlockedItems = Array.from(new Set([...defaultOwned, ...rawOwned]));
    const equippedFrameId =
      typeof parsed.equippedFrameId === 'string' && unlockedItems.includes(parsed.equippedFrameId)
        ? parsed.equippedFrameId
        : 'frame_crimson';
    const equippedTitleId =
      typeof parsed.equippedTitleId === 'string' && unlockedItems.includes(parsed.equippedTitleId)
        ? parsed.equippedTitleId
        : null;
    const equippedMapThemeId =
      typeof parsed.equippedMapThemeId === 'string' && unlockedItems.includes(parsed.equippedMapThemeId)
        ? parsed.equippedMapThemeId
        : 'map_night';
    return {
      pledgedKingdomId: validKingdom,
      completedDispatches,
      marks: typeof parsed.marks === 'number' && Number.isFinite(parsed.marks) ? Math.max(0, Math.floor(parsed.marks)) : 0,
      standing:
        typeof parsed.standing === 'number' && Number.isFinite(parsed.standing)
          ? Math.max(0, Math.floor(parsed.standing))
          : 0,
      claimedContracts,
      unlockedItems,
      equippedFrameId,
      equippedTitleId,
      equippedMapThemeId,
    };
  } catch {
    return { ...DEFAULT_AETHERIA_PROGRESS };
  }
}

export function saveAetheriaProgress(progress: AetheriaPlayerProgress): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(AETHERIA_STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent(AETHERIA_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function getUnlockedCodexCount(
  progress: AetheriaPlayerProgress,
  stats: { resonance: number; totalSkillMinutes: number; streak: number }
): number {
  return AETHERIA_CODEX.filter((entry) => isCodexUnlocked(entry, progress, stats)).length;
}
