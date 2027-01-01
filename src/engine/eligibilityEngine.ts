import type { EvolveDatabaseSnapshot } from '../types/evolve';
import type {
  EligibilityEvaluation,
  EligibilityRequirementCheck,
  EligibilityRulesConfig,
  EligibilityTier,
  EligibilityTierRule,
  FeatureFlag,
  OylRole,
} from '../types/online';
import { getLevelInfo } from './progression';
import { getXpEventLocalDate } from './xpEngine';

export const ROLE_RANK: Record<OylRole, number> = {
  user: 1,
  moderator: 2,
  admin: 3,
  super_admin: 4,
};

export const ROLE_LABEL: Record<OylRole, string> = {
  user: 'User',
  moderator: 'Moderator',
  admin: 'Admin',
  super_admin: 'Super Admin',
};

export const TIER_LABEL: Record<EligibilityTier, string> = {
  0: 'Locked',
  1: 'Initiate',
  2: 'Member',
  3: 'Established Member',
};

export const DEFAULT_ELIGIBILITY_RULES: EligibilityRulesConfig = {
  id: 'default',
  grandfatherExistingUsers: true,
  policyNote:
    'Members who already unlocked a tier keep access if thresholds rise in the future.',
  tiers: [
    {
      tier: 1,
      name: 'Initiate',
      description: 'Unlocks introductory Aetheria world news and system announcements.',
      minAccountAgeDays: 0,
      minLevel: 1,
      minXp: 50,
      minHabitsCompleted: 1,
      minGoalsCompleted: 0,
      minActivityDays: 1,
      requireOnboarding: true,
      requireVerifiedEmail: false,
    },
    {
      tier: 2,
      name: 'Member',
      description: 'Unlocks kingdom updates, guild announcements, and seasonal events.',
      minAccountAgeDays: 3,
      minLevel: 3,
      minXp: 300,
      minHabitsCompleted: 7,
      minGoalsCompleted: 1,
      minActivityDays: 3,
      requireOnboarding: true,
      requireVerifiedEmail: false,
    },
    {
      tier: 3,
      name: 'Established Member',
      description: 'Unlocks sealed lore discoveries and special council chronicles.',
      minAccountAgeDays: 7,
      minLevel: 5,
      minXp: 1000,
      minHabitsCompleted: 21,
      minGoalsCompleted: 2,
      minActivityDays: 7,
      requireOnboarding: true,
      requireVerifiedEmail: false,
    },
  ],
};

export const DEFAULT_FEATURE_FLAGS: FeatureFlag[] = [
  {
    key: 'auth',
    label: 'Authentication',
    description: 'Allow account registration, login, and password recovery.',
    enabled: true,
    min_role: 'user',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'cloud_sync',
    label: 'Cloud Synchronization',
    description: 'Enable optional cloud backup and cross-device sync.',
    enabled: true,
    min_role: 'user',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'aetheria_news',
    label: 'Aetheria News Hub',
    description: 'Show the evolving Aetheria News & Announcements hub.',
    enabled: true,
    min_role: 'user',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'announcements',
    label: 'System Announcements',
    description: 'Show pinned platform announcements.',
    enabled: true,
    min_role: 'user',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'ai_mentor',
    label: 'AI Mentor',
    description: 'Enable optional AI coaching suggestions (requires server API key).',
    enabled: true,
    min_role: 'user',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'special_events',
    label: 'Special Events',
    description: 'Show seasonal Aetheria events and bonus quests.',
    enabled: true,
    min_role: 'user',
    min_eligibility_tier: 1,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'experimental',
    label: 'Experimental Features',
    description: 'Preview features restricted to admins.',
    enabled: false,
    min_role: 'admin',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
  {
    key: 'maintenance_mode',
    label: 'Maintenance Mode',
    description: 'Pause online services while offline OYL keeps working.',
    enabled: false,
    min_role: 'user',
    min_eligibility_tier: 0,
    maintenance_message: null,
    updated_by: null,
    updated_at: '',
  },
];

export interface UserEligibilityStats {
  accountAgeDays: number;
  level: number;
  xp: number;
  habitsCompleted: number;
  goalsCompleted: number;
  activityDays: number;
  onboardingCompleted: boolean;
  emailVerified: boolean;
}

export function extractEligibilityStats(
  snapshot: EvolveDatabaseSnapshot,
  options?: { accountCreatedAt?: string | null; emailVerified?: boolean; nowMs?: number }
): UserEligibilityStats {
  const totalXp = snapshot.xpEvents.reduce((sum, ev) => sum + ev.amount, 0);
  const clampedXp = Math.max(0, totalXp);
  const levelInfo = getLevelInfo(clampedXp);
  const habitsCompleted = snapshot.habitLogs.filter((l) => l.completed).length;
  const goalsCompleted = snapshot.goals.filter((g) => g.completed).length;

  const activeDates = new Set<string>();
  for (const log of snapshot.habitLogs) {
    if (log.completed) activeDates.add(log.date);
  }
  for (const ev of snapshot.xpEvents) {
    if (ev.amount > 0) activeDates.add(getXpEventLocalDate(ev));
  }

  let accountAgeDays = 0;
  if (options?.accountCreatedAt) {
    const createdMs = Date.parse(options.accountCreatedAt);
    const nowMs = options.nowMs ?? Date.now();
    if (!Number.isNaN(createdMs) && nowMs > createdMs) {
      accountAgeDays = Math.floor((nowMs - createdMs) / 86_400_000);
    }
  }

  return {
    accountAgeDays,
    level: levelInfo.level,
    xp: clampedXp,
    habitsCompleted,
    goalsCompleted,
    activityDays: activeDates.size,
    onboardingCompleted: Boolean(snapshot.preferences.onboardingCompleted),
    emailVerified: Boolean(options?.emailVerified),
  };
}

function buildChecksForRule(
  stats: UserEligibilityStats,
  rule: EligibilityTierRule
): EligibilityRequirementCheck[] {
  const checks: EligibilityRequirementCheck[] = [];

  if (rule.requireOnboarding) {
    checks.push({
      id: 'onboarding',
      label: 'Complete onboarding',
      current: stats.onboardingCompleted,
      required: true,
      met: stats.onboardingCompleted,
    });
  }
  if (rule.requireVerifiedEmail) {
    checks.push({
      id: 'email_verified',
      label: 'Verify email address',
      current: stats.emailVerified,
      required: true,
      met: stats.emailVerified,
    });
  }
  if (rule.minAccountAgeDays > 0) {
    checks.push({
      id: 'account_age',
      label: `Account age (${rule.minAccountAgeDays}d)`,
      current: stats.accountAgeDays,
      required: rule.minAccountAgeDays,
      met: stats.accountAgeDays >= rule.minAccountAgeDays,
    });
  }
  if (rule.minLevel > 1) {
    checks.push({
      id: 'level',
      label: `Reach Level ${rule.minLevel}`,
      current: stats.level,
      required: rule.minLevel,
      met: stats.level >= rule.minLevel,
    });
  }
  if (rule.minXp > 0) {
    checks.push({
      id: 'xp',
      label: `Earn ${rule.minXp.toLocaleString()} XP`,
      current: stats.xp,
      required: rule.minXp,
      met: stats.xp >= rule.minXp,
    });
  }
  if (rule.minHabitsCompleted > 0) {
    checks.push({
      id: 'habits',
      label: `Complete ${rule.minHabitsCompleted} habit${rule.minHabitsCompleted === 1 ? '' : 's'}`,
      current: stats.habitsCompleted,
      required: rule.minHabitsCompleted,
      met: stats.habitsCompleted >= rule.minHabitsCompleted,
    });
  }
  if (rule.minGoalsCompleted > 0) {
    checks.push({
      id: 'goals',
      label: `Complete ${rule.minGoalsCompleted} goal${rule.minGoalsCompleted === 1 ? '' : 's'}`,
      current: stats.goalsCompleted,
      required: rule.minGoalsCompleted,
      met: stats.goalsCompleted >= rule.minGoalsCompleted,
    });
  }
  if (rule.minActivityDays > 0) {
    checks.push({
      id: 'activity_days',
      label: `${rule.minActivityDays} active day${rule.minActivityDays === 1 ? '' : 's'}`,
      current: stats.activityDays,
      required: rule.minActivityDays,
      met: stats.activityDays >= rule.minActivityDays,
    });
  }

  return checks;
}

export function evaluateEligibility(
  stats: UserEligibilityStats,
  rules: EligibilityRulesConfig = DEFAULT_ELIGIBILITY_RULES,
  grandfatheredTier: EligibilityTier = 0
): EligibilityEvaluation {
  const sortedTiers = [...rules.tiers].sort((a, b) => a.tier - b.tier);
  let computedTier: EligibilityTier = 0;

  for (const tierRule of sortedTiers) {
    const checks = buildChecksForRule(stats, tierRule);
    if (checks.every((c) => c.met)) {
      computedTier = tierRule.tier;
    }
  }

  const effectiveTier = (
    rules.grandfatherExistingUsers ? Math.max(computedTier, grandfatheredTier) : computedTier
  ) as EligibilityTier;
  const grandfathered = rules.grandfatherExistingUsers && effectiveTier > computedTier;

  const nextRule = sortedTiers.find((r) => r.tier > effectiveTier) ?? null;
  if (!nextRule) {
    return {
      computedTier,
      effectiveTier,
      grandfathered,
      tierLabel: TIER_LABEL[effectiveTier],
      nextTier: null,
      nextTierLabel: null,
      progressPercent: 100,
      checksForNextTier: [],
      remainingLabels: [],
    };
  }

  const checksForNextTier = buildChecksForRule(stats, nextRule);
  const totalWeight = Math.max(1, checksForNextTier.length);
  const fractionSum = checksForNextTier.reduce((sum, check) => {
    if (check.met) return sum + 1;
    if (typeof check.current === 'number' && typeof check.required === 'number' && check.required > 0) {
      return sum + Math.min(1, Math.max(0, check.current / check.required));
    }
    return sum;
  }, 0);

  const remainingLabels = checksForNextTier
    .filter((c) => !c.met)
    .map((c) => {
      if (typeof c.current === 'number' && typeof c.required === 'number') {
        const diff = Math.max(1, c.required - c.current);
        return `${c.label} (${diff} remaining)`;
      }
      return c.label;
    });

  return {
    computedTier,
    effectiveTier,
    grandfathered,
    tierLabel: TIER_LABEL[effectiveTier],
    nextTier: nextRule.tier,
    nextTierLabel: nextRule.name,
    progressPercent: Math.min(100, Math.round((fractionSum / totalWeight) * 100)),
    checksForNextTier,
    remainingLabels,
  };
}

export function hasRoleAccess(userRole: OylRole, minRole: OylRole): boolean {
  return (ROLE_RANK[userRole] ?? 0) >= (ROLE_RANK[minRole] ?? 99);
}

export function isStaffRole(role: OylRole | null | undefined): boolean {
  if (!role) return false;
  return ROLE_RANK[role] >= ROLE_RANK.moderator;
}

export function isAdminRole(role: OylRole | null | undefined): boolean {
  if (!role) return false;
  return ROLE_RANK[role] >= ROLE_RANK.admin;
}

export function isFeatureAvailable(
  flags: FeatureFlag[],
  key: string,
  userRole: OylRole = 'user',
  eligibilityTier: EligibilityTier = 0
): { available: boolean; reason?: string; flag?: FeatureFlag } {
  const maintenance = flags.find((f) => f.key === 'maintenance_mode');
  if (maintenance?.enabled && !isAdminRole(userRole) && key !== 'maintenance_mode') {
    return {
      available: false,
      reason:
        maintenance.maintenance_message ||
        'Online services are temporarily paused for maintenance. Offline OYL keeps working normally.',
      flag: maintenance,
    };
  }

  const flag = flags.find((f) => f.key === key);
  if (!flag) return { available: true };
  if (!flag.enabled) {
    return {
      available: false,
      reason: flag.maintenance_message || `${flag.label} is currently disabled by an administrator.`,
      flag,
    };
  }
  if (!hasRoleAccess(userRole, flag.min_role)) {
    return {
      available: false,
      reason: `${flag.label} is currently restricted to ${ROLE_LABEL[flag.min_role]} accounts and above.`,
      flag,
    };
  }
  if (eligibilityTier < flag.min_eligibility_tier && !isStaffRole(userRole)) {
    return {
      available: false,
      reason: `${flag.label} unlocks at Aetheria Tier ${flag.min_eligibility_tier} (${TIER_LABEL[flag.min_eligibility_tier]}).`,
      flag,
    };
  }
  return { available: true, flag };
}

export function sanitizeSafeUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return parsed.toString();
    return null;
  } catch {
    return null;
  }
}
