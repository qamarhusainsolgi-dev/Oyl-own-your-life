export type OylRole = 'user' | 'moderator' | 'admin' | 'super_admin';

export type AccountStatus = 'active' | 'suspended';

export type ArticleStatus = 'draft' | 'scheduled' | 'published' | 'archived';

export type EligibilityTier = 0 | 1 | 2 | 3;

export interface OnlineProfile {
  id: string;
  username: string | null;
  display_name: string;
  avatar_url: string | null;
  role: OylRole;
  account_status: AccountStatus;
  online_features_enabled: boolean;
  xp: number;
  level: number;
  habits_completed: number;
  goals_completed: number;
  activity_days: number;
  onboarding_completed: boolean;
  email_verified: boolean;
  eligibility_tier: EligibilityTier;
  eligibility_grandfathered_tier: EligibilityTier;
  eligibility_updated_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface EligibilityTierRule {
  tier: 1 | 2 | 3;
  name: string;
  description: string;
  minAccountAgeDays: number;
  minLevel: number;
  minXp: number;
  minHabitsCompleted: number;
  minGoalsCompleted: number;
  minActivityDays: number;
  requireOnboarding: boolean;
  requireVerifiedEmail: boolean;
}

export interface EligibilityRulesConfig {
  id: string;
  grandfatherExistingUsers: boolean;
  policyNote: string;
  tiers: EligibilityTierRule[];
  updatedAt?: string;
}

export interface EligibilityRequirementCheck {
  id: string;
  label: string;
  current: number | boolean;
  required: number | boolean;
  met: boolean;
}

export interface EligibilityEvaluation {
  computedTier: EligibilityTier;
  effectiveTier: EligibilityTier;
  grandfathered: boolean;
  tierLabel: string;
  nextTier: 1 | 2 | 3 | null;
  nextTierLabel: string | null;
  progressPercent: number;
  checksForNextTier: EligibilityRequirementCheck[];
  remainingLabels: string[];
}

export interface AetheriaCategory {
  slug: string;
  label: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}

export interface AetheriaArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  cover_image_url: string | null;
  category_slug: string;
  attribution: string;
  min_tier: EligibilityTier;
  is_featured: boolean;
  is_pinned: boolean;
  is_announcement: boolean;
  status: ArticleStatus;
  published_at: string | null;
  scheduled_for: string | null;
  author_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface FeatureFlag {
  key: string;
  label: string;
  description: string;
  enabled: boolean;
  min_role: OylRole;
  min_eligibility_tier: EligibilityTier;
  maintenance_message: string | null;
  updated_by: string | null;
  updated_at: string;
}

export interface ModerationReport {
  id: string;
  reporter_id: string | null;
  target_type: string;
  target_id: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  resolution_note: string | null;
  reviewed_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminAuditLog {
  id: string;
  actor_id: string | null;
  actor_role: OylRole | null;
  action: string;
  target_type: string;
  target_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
}

export interface CloudBackupMeta {
  user_id: string;
  schema_version: number;
  client_updated_at: string;
  sync_version: number;
  content_hash: string;
  device_id: string;
  updated_at: string;
}

export type SyncState =
  | 'offline'
  | 'guest'
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'conflict'
  | 'error'
  | 'unconfigured';

export interface SyncConflictInfo {
  localSummary: {
    xp: number;
    habitsCount: number;
    goalsCount: number;
    tasksCount: number;
    updatedAt: string;
  };
  cloudSummary: {
    xp: number;
    habitsCount: number;
    goalsCount: number;
    tasksCount: number;
    updatedAt: string;
    syncVersion: number;
  };
}
