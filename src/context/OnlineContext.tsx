import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  checkSupabaseConnection,
  getOrCreateDeviceId,
  getSupabaseClient,
  isSupabaseConfigured,
  type ConnectionCheckResult,
} from '../lib/supabase';
import { validateAndNormalizeSnapshot } from '../db/indexedDb';
import {
  computeSnapshotContentHash,
  decideSyncAction,
  isSnapshotMeaningfullyEmpty,
  mergeSnapshotsSafely,
  summarizeForSync,
} from '../engine/cloudSyncEngine';
import {
  DEFAULT_ELIGIBILITY_RULES,
  DEFAULT_FEATURE_FLAGS,
  evaluateEligibility,
  extractEligibilityStats,
  isAdminRole,
  isFeatureAvailable,
  isStaffRole,
} from '../engine/eligibilityEngine';
import { useEvolve } from './EvolveContext';
import type { EvolveDatabaseSnapshot } from '../types/evolve';
import type {
  AetheriaArticle,
  AetheriaCategory,
  EligibilityEvaluation,
  EligibilityRulesConfig,
  EligibilityTier,
  EligibilityTierRule,
  FeatureFlag,
  OnlineProfile,
  OylRole,
  SyncConflictInfo,
  SyncState,
} from '../types/online';

const LAST_SYNC_META_KEY = 'oyl_cloud_sync_meta_v1';
const LOCAL_READ_ARTICLES_KEY = 'oyl_aetheria_reads_v1';

interface LocalSyncMeta {
  lastSyncedAt: string | null;
  lastSyncedHash: string | null;
  lastSyncVersion: number;
  userId: string | null;
}

function readLocalSyncMeta(): LocalSyncMeta {
  try {
    const raw = localStorage.getItem(LAST_SYNC_META_KEY);
    if (!raw) return { lastSyncedAt: null, lastSyncedHash: null, lastSyncVersion: 0, userId: null };
    const parsed = JSON.parse(raw) as Partial<LocalSyncMeta>;
    return {
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
      lastSyncedHash: typeof parsed.lastSyncedHash === 'string' ? parsed.lastSyncedHash : null,
      lastSyncVersion: typeof parsed.lastSyncVersion === 'number' ? parsed.lastSyncVersion : 0,
      userId: typeof parsed.userId === 'string' ? parsed.userId : null,
    };
  } catch {
    return { lastSyncedAt: null, lastSyncedHash: null, lastSyncVersion: 0, userId: null };
  }
}

function writeLocalSyncMeta(meta: LocalSyncMeta): void {
  try {
    localStorage.setItem(LAST_SYNC_META_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage quota issues
  }
}

function readLocalArticleReads(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_READ_ARTICLES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeLocalArticleReads(ids: string[]): void {
  try {
    localStorage.setItem(LOCAL_READ_ARTICLES_KEY, JSON.stringify(ids.slice(-200)));
  } catch {
    // Ignore
  }
}

function normalizeRulesRow(row: Record<string, unknown> | null | undefined): EligibilityRulesConfig {
  if (!row || !Array.isArray(row.tiers)) return DEFAULT_ELIGIBILITY_RULES;
  const tiers = (row.tiers as EligibilityTierRule[])
    .filter((t) => t && (t.tier === 1 || t.tier === 2 || t.tier === 3))
    .map((t) => ({
      tier: t.tier,
      name: String(t.name || `Tier ${t.tier}`),
      description: String(t.description || ''),
      minAccountAgeDays: Math.max(0, Number(t.minAccountAgeDays) || 0),
      minLevel: Math.max(1, Number(t.minLevel) || 1),
      minXp: Math.max(0, Number(t.minXp) || 0),
      minHabitsCompleted: Math.max(0, Number(t.minHabitsCompleted) || 0),
      minGoalsCompleted: Math.max(0, Number(t.minGoalsCompleted) || 0),
      minActivityDays: Math.max(0, Number(t.minActivityDays) || 0),
      requireOnboarding: Boolean(t.requireOnboarding),
      requireVerifiedEmail: Boolean(t.requireVerifiedEmail),
    }));
  if (tiers.length === 0) return DEFAULT_ELIGIBILITY_RULES;
  return {
    id: String(row.id || 'default'),
    grandfatherExistingUsers: row.grandfather_existing_users !== false,
    policyNote:
      typeof row.policy_note === 'string' && row.policy_note.trim()
        ? row.policy_note
        : DEFAULT_ELIGIBILITY_RULES.policyNote,
    tiers,
    updatedAt: typeof row.updated_at === 'string' ? row.updated_at : undefined,
  };
}

export interface AuthActionResult {
  ok: boolean;
  message: string;
  needsEmailConfirmation?: boolean;
}

interface PendingCloudRecord {
  snapshot: EvolveDatabaseSnapshot;
  syncVersion: number;
  clientUpdatedAt: string;
}

interface OnlineContextValue {
  configured: boolean;
  isOnline: boolean;
  connection: ConnectionCheckResult;
  authLoading: boolean;
  session: Session | null;
  user: User | null;
  profile: OnlineProfile | null;
  role: OylRole;
  isStaff: boolean;
  isAdmin: boolean;
  isGuest: boolean;

  // Sync
  syncState: SyncState;
  syncMessage: string | null;
  lastSyncedAt: string | null;
  conflict: SyncConflictInfo | null;
  syncNow: () => Promise<void>;
  pushLocalToCloud: () => Promise<AuthActionResult>;
  pullCloudToLocal: () => Promise<AuthActionResult>;
  mergeLocalAndCloud: () => Promise<AuthActionResult>;
  dismissConflict: () => void;

  // Auth
  signUp: (email: string, password: string, displayName: string) => Promise<AuthActionResult>;
  signIn: (email: string, password: string) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<AuthActionResult>;
  resendVerification: (email: string) => Promise<AuthActionResult>;
  updateOnlineProfile: (patch: { username?: string | null; display_name?: string }) => Promise<AuthActionResult>;
  refreshProfile: () => Promise<void>;
  refreshPublicConfig: () => Promise<void>;
  recheckConnection: () => Promise<ConnectionCheckResult>;

  // Online ecosystem
  featureFlags: FeatureFlag[];
  checkFeature: (key: string) => { available: boolean; reason?: string; flag?: FeatureFlag };
  eligibilityRules: EligibilityRulesConfig;
  eligibility: EligibilityEvaluation;
  categories: AetheriaCategory[];
  articles: AetheriaArticle[];
  articlesLoading: boolean;
  articlesError: string | null;
  readArticleIds: Set<string>;
  refreshArticles: () => Promise<void>;
  markArticleRead: (articleId: string) => Promise<void>;
  submitReport: (targetType: string, targetId: string, reason: string) => Promise<AuthActionResult>;
}

const OnlineContext = createContext<OnlineContextValue | null>(null);

export const OnlineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, restoreValidatedSnapshot, isLoading: localLoading } = useEvolve();

  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator === 'undefined' ? true : navigator.onLine
  );
  const [connection, setConnection] = useState<ConnectionCheckResult>({
    configured: isSupabaseConfigured,
    reachable: false,
    schemaReady: false,
    message: isSupabaseConfigured
      ? 'Checking Supabase connection...'
      : 'Supabase not configured; running in local-only mode.',
  });
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<OnlineProfile | null>(null);

  const [syncMeta, setSyncMeta] = useState<LocalSyncMeta>(() => readLocalSyncMeta());
  const [syncState, setSyncState] = useState<SyncState>(
    isSupabaseConfigured ? 'guest' : 'unconfigured'
  );
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflictInfo | null>(null);
  const pendingCloudRef = useRef<PendingCloudRecord | null>(null);

  const [featureFlags, setFeatureFlags] = useState<FeatureFlag[]>(DEFAULT_FEATURE_FLAGS);
  const [eligibilityRules, setEligibilityRules] =
    useState<EligibilityRulesConfig>(DEFAULT_ELIGIBILITY_RULES);
  const [categories, setCategories] = useState<AetheriaCategory[]>([]);
  const [articles, setArticles] = useState<AetheriaArticle[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [articlesError, setArticlesError] = useState<string | null>(null);
  const [readIdsList, setReadIdsList] = useState<string[]>(() => readLocalArticleReads());

  const user = session?.user ?? null;
  const role: OylRole = profile?.role ?? 'user';
  const isStaff = isStaffRole(role);
  const isAdmin = isAdminRole(role);
  const isGuest = !user;

  const eligibility = useMemo(() => {
    const stats = extractEligibilityStats(data, {
      accountCreatedAt: profile?.created_at ?? user?.created_at ?? null,
      emailVerified: Boolean(profile?.email_verified || user?.email_confirmed_at),
    });
    const grandfathered = (profile?.eligibility_grandfathered_tier ?? 0) as EligibilityTier;
    return evaluateEligibility(stats, eligibilityRules, grandfathered);
  }, [data, eligibilityRules, profile?.created_at, profile?.email_verified, profile?.eligibility_grandfathered_tier, user?.created_at, user?.email_confirmed_at]);

  const readArticleIds = useMemo(() => new Set(readIdsList), [readIdsList]);

  const checkFeature = useCallback(
    (key: string) => isFeatureAvailable(featureFlags, key, role, eligibility.effectiveTier),
    [featureFlags, role, eligibility.effectiveTier]
  );

  // Track connectivity
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => {
      setIsOnline(false);
      setSyncState((prev) => (prev === 'unconfigured' ? prev : 'offline'));
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const refreshPublicConfig = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) return;
    try {
      const [flagsRes, rulesRes, catsRes] = await Promise.all([
        client.from('feature_flags').select('*').order('key'),
        client.from('eligibility_rules').select('*').eq('id', 'default').maybeSingle(),
        client.from('aetheria_categories').select('*').eq('is_active', true).order('sort_order'),
      ]);
      if (!flagsRes.error && Array.isArray(flagsRes.data) && flagsRes.data.length > 0) {
        setFeatureFlags(flagsRes.data as FeatureFlag[]);
      }
      if (!rulesRes.error && rulesRes.data) {
        setEligibilityRules(normalizeRulesRow(rulesRes.data as Record<string, unknown>));
      }
      if (!catsRes.error && Array.isArray(catsRes.data)) {
        setCategories(catsRes.data as AetheriaCategory[]);
      }
    } catch {
      // Keep offline defaults
    }
  }, []);

  const recheckConnection = useCallback(async () => {
    const result = await checkSupabaseConnection();
    setConnection(result);
    if (result.schemaReady) {
      await refreshPublicConfig();
    }
    return result;
  }, [refreshPublicConfig]);

  const refreshProfile = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client || !user) {
      setProfile(null);
      return;
    }
    try {
      const { data: row, error } = await client
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();
      if (!error && row) {
        setProfile(row as OnlineProfile);
      }
    } catch {
      // Ignore offline errors
    }
  }, [user]);

  const refreshArticles = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client || !connection.schemaReady) {
      setArticles([]);
      return;
    }
    setArticlesLoading(true);
    setArticlesError(null);
    try {
      const { data: rows, error } = await client
        .from('aetheria_articles')
        .select('*')
        .eq('status', 'published')
        .order('is_pinned', { ascending: false })
        .order('published_at', { ascending: false })
        .limit(40);
      if (error) {
        setArticlesError(error.message);
      } else {
        setArticles((rows ?? []) as AetheriaArticle[]);
      }

      if (user) {
        const { data: reads } = await client
          .from('article_reads')
          .select('article_id')
          .eq('user_id', user.id)
          .limit(200);
        if (Array.isArray(reads)) {
          const merged = Array.from(
            new Set([...readIdsList, ...reads.map((r) => String(r.article_id))])
          );
          setReadIdsList(merged);
          writeLocalArticleReads(merged);
        }
      }
    } catch (err) {
      setArticlesError(err instanceof Error ? err.message : 'Could not load Aetheria news.');
    } finally {
      setArticlesLoading(false);
    }
  }, [connection.schemaReady, readIdsList, user]);

  // Initial Supabase session + connection bootstrap
  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) {
      setAuthLoading(false);
      setSyncState('unconfigured');
      return;
    }

    let cancelled = false;
    void (async () => {
      try {
        const [{ data: sessionData }, conn] = await Promise.all([
          client.auth.getSession(),
          checkSupabaseConnection(),
        ]);
        if (cancelled) return;
        setSession(sessionData.session ?? null);
        setConnection(conn);
        if (!sessionData.session) {
          setSyncState(isOnline ? 'guest' : 'offline');
        } else {
          setSyncState(isOnline ? 'idle' : 'offline');
        }
        if (conn.schemaReady) {
          await refreshPublicConfig();
        }
      } catch {
        if (!cancelled) setSyncState('error');
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    })();

    const { data: listener } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (cancelled) return;
      setSession(nextSession);
      if (!nextSession) {
        setProfile(null);
        setConflict(null);
        pendingCloudRef.current = null;
        setSyncState(navigator.onLine ? 'guest' : 'offline');
      } else {
        setSyncState(navigator.onLine ? 'idle' : 'offline');
      }
    });

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, [isOnline, refreshPublicConfig]);

  // Load profile & articles once user/schema are ready
  useEffect(() => {
    if (!connection.schemaReady) return;
    if (user) void refreshProfile();
    void refreshArticles();
  }, [connection.schemaReady, user?.id]);

  // Sync progress summary to server (for authoritative eligibility recalculation)
  const syncProgressSummaryToServer = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client || !user || !connection.schemaReady || localLoading) return;
    const stats = extractEligibilityStats(data, {
      accountCreatedAt: profile?.created_at ?? user.created_at ?? null,
      emailVerified: Boolean(user.email_confirmed_at),
    });
    try {
      const { data: updated, error } = await client.rpc('sync_my_progress_summary', {
        p_xp: stats.xp,
        p_level: stats.level,
        p_habits_completed: stats.habitsCompleted,
        p_goals_completed: stats.goalsCompleted,
        p_activity_days: stats.activityDays,
        p_onboarding_completed: stats.onboardingCompleted,
      });
      if (!error && updated) {
        setProfile(updated as OnlineProfile);
      }
    } catch {
      // Non-fatal; offline-first app keeps working
    }
  }, [connection.schemaReady, data, localLoading, profile?.created_at, user]);

  const recordSyncEvent = useCallback(
    async (
      direction: 'push' | 'pull' | 'merge' | 'restore',
      status: 'ok' | 'conflict' | 'error',
      syncVersion: number,
      conflictStrategy?: string,
      message?: string
    ) => {
      const client = getSupabaseClient();
      if (!client || !user || !connection.schemaReady) return;
      try {
        await client.from('sync_events').insert({
          user_id: user.id,
          device_id: getOrCreateDeviceId(),
          sync_version: syncVersion,
          direction,
          status,
          conflict_strategy: conflictStrategy ?? null,
          message: message ?? null,
        });
      } catch {
        // Ignore telemetry/log failures
      }
    },
    [connection.schemaReady, user]
  );

  const performPush = useCallback(
    async (snapshotToPush: EvolveDatabaseSnapshot, nextVersion: number, strategy?: string): Promise<AuthActionResult> => {
      const client = getSupabaseClient();
      if (!client || !user) return { ok: false, message: 'Sign in required for cloud sync.' };
      if (!connection.schemaReady) {
        return {
          ok: false,
          message: 'Database tables are not deployed yet. Push the Supabase SQL migration first.',
        };
      }

      const contentHash = computeSnapshotContentHash(snapshotToPush);
      const nowIso = new Date().toISOString();
      const { error } = await client.from('user_snapshots').upsert({
        user_id: user.id,
        schema_version: snapshotToPush.version,
        snapshot: snapshotToPush,
        client_updated_at: nowIso,
        sync_version: nextVersion,
        content_hash: contentHash,
        device_id: getOrCreateDeviceId(),
        updated_at: nowIso,
      });

      if (error) {
        setSyncState('error');
        setSyncMessage(error.message);
        await recordSyncEvent('push', 'error', nextVersion, strategy, error.message);
        return { ok: false, message: error.message };
      }

      const meta: LocalSyncMeta = {
        lastSyncedAt: nowIso,
        lastSyncedHash: contentHash,
        lastSyncVersion: nextVersion,
        userId: user.id,
      };
      setSyncMeta(meta);
      writeLocalSyncMeta(meta);
      setConflict(null);
      pendingCloudRef.current = null;
      setSyncState('synced');
      setSyncMessage('Cloud backup updated.');
      await recordSyncEvent(strategy === 'merge' ? 'merge' : 'push', 'ok', nextVersion, strategy);
      await syncProgressSummaryToServer();
      await refreshArticles();
      return { ok: true, message: 'Backed up to Supabase successfully.' };
    },
    [connection.schemaReady, recordSyncEvent, refreshArticles, syncProgressSummaryToServer, user]
  );

  const pushLocalToCloud = useCallback(async (): Promise<AuthActionResult> => {
    const nextVersion = Math.max(syncMeta.lastSyncVersion, pendingCloudRef.current?.syncVersion ?? 0) + 1;
    setSyncState('syncing');
    return performPush(data, nextVersion, 'keep_local');
  }, [data, performPush, syncMeta.lastSyncVersion]);

  const pullCloudToLocal = useCallback(async (): Promise<AuthActionResult> => {
    const client = getSupabaseClient();
    if (!client || !user) return { ok: false, message: 'Sign in required.' };
    setSyncState('syncing');
    try {
      let cloudRecord = pendingCloudRef.current;
      if (!cloudRecord) {
        const { data: row, error } = await client
          .from('user_snapshots')
          .select('snapshot, sync_version, client_updated_at')
          .eq('user_id', user.id)
          .maybeSingle();
        if (error) throw new Error(error.message);
        if (!row) {
          setSyncState('synced');
          return { ok: false, message: 'No cloud backup found for this account yet.' };
        }
        cloudRecord = {
          snapshot: validateAndNormalizeSnapshot(row.snapshot),
          syncVersion: Number(row.sync_version) || 1,
          clientUpdatedAt: String(row.client_updated_at || new Date().toISOString()),
        };
      }

      await restoreValidatedSnapshot(cloudRecord.snapshot);
      const hash = computeSnapshotContentHash(cloudRecord.snapshot);
      const nowIso = new Date().toISOString();
      const meta: LocalSyncMeta = {
        lastSyncedAt: nowIso,
        lastSyncedHash: hash,
        lastSyncVersion: cloudRecord.syncVersion,
        userId: user.id,
      };
      setSyncMeta(meta);
      writeLocalSyncMeta(meta);
      setConflict(null);
      pendingCloudRef.current = null;
      setSyncState('synced');
      setSyncMessage('Restored latest cloud backup.');
      await recordSyncEvent('pull', 'ok', cloudRecord.syncVersion, 'keep_cloud');
      await syncProgressSummaryToServer();
      await refreshArticles();
      return { ok: true, message: 'Cloud backup restored cleanly to this device.' };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Cloud restore failed.';
      setSyncState('error');
      setSyncMessage(msg);
      return { ok: false, message: msg };
    }
  }, [recordSyncEvent, refreshArticles, restoreValidatedSnapshot, syncProgressSummaryToServer, user]);

  const mergeLocalAndCloud = useCallback(async (): Promise<AuthActionResult> => {
    const cloudRecord = pendingCloudRef.current;
    if (!cloudRecord) return pushLocalToCloud();
    setSyncState('syncing');
    try {
      const merged = mergeSnapshotsSafely(data, cloudRecord.snapshot);
      const normalized = validateAndNormalizeSnapshot(merged);
      await restoreValidatedSnapshot(normalized);
      return await performPush(normalized, cloudRecord.syncVersion + 1, 'merge');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Merge failed — local data preserved.';
      setSyncState('error');
      setSyncMessage(msg);
      return { ok: false, message: msg };
    }
  }, [data, performPush, pushLocalToCloud, restoreValidatedSnapshot]);

  const syncNow = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) {
      setSyncState('unconfigured');
      return;
    }
    if (!navigator.onLine) {
      setSyncState('offline');
      setSyncMessage('Offline — changes stay saved locally in IndexedDB.');
      return;
    }
    if (!user) {
      setSyncState('guest');
      return;
    }
    const syncFlag = checkFeature('cloud_sync');
    if (!syncFlag.available) {
      setSyncState('idle');
      setSyncMessage(syncFlag.reason ?? 'Cloud sync is currently paused.');
      return;
    }
    if (!connection.schemaReady) {
      setSyncState('error');
      setSyncMessage('Supabase tables not deployed yet. Run the SQL migration to enable sync.');
      return;
    }

    setSyncState('syncing');
    setSyncMessage(null);
    try {
      const { data: row, error } = await client
        .from('user_snapshots')
        .select('snapshot, sync_version, content_hash, client_updated_at')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw new Error(error.message);

      const localHash = computeSnapshotContentHash(data);
      const localEmpty = isSnapshotMeaningfullyEmpty(data);

      if (!row) {
        if (!localEmpty) {
          await performPush(data, 1, 'initial_push');
        } else {
          setSyncState('synced');
          setSyncMessage('Cloud connected — ready when you log your first activity.');
          await syncProgressSummaryToServer();
        }
        return;
      }

      const cloudSnapshot = validateAndNormalizeSnapshot(row.snapshot);
      const cloudHash = typeof row.content_hash === 'string'
        ? row.content_hash
        : computeSnapshotContentHash(cloudSnapshot);
      const cloudEmpty = isSnapshotMeaningfullyEmpty(cloudSnapshot);
      const lastSyncedHash = syncMeta.userId === user.id ? syncMeta.lastSyncedHash : null;

      const action = decideSyncAction({
        localHash,
        cloudHash,
        lastSyncedHash,
        localIsEmpty: localEmpty,
        cloudIsEmpty: cloudEmpty,
      });

      if (action === 'no_op') {
        const nowIso = new Date().toISOString();
        const meta: LocalSyncMeta = {
          lastSyncedAt: nowIso,
          lastSyncedHash: localHash,
          lastSyncVersion: Number(row.sync_version) || 1,
          userId: user.id,
        };
        setSyncMeta(meta);
        writeLocalSyncMeta(meta);
        setSyncState('synced');
        setSyncMessage('Up to date.');
        await syncProgressSummaryToServer();
        return;
      }

      if (action === 'push') {
        await performPush(data, (Number(row.sync_version) || 0) + 1, 'auto_push');
        return;
      }

      if (action === 'pull') {
        pendingCloudRef.current = {
          snapshot: cloudSnapshot,
          syncVersion: Number(row.sync_version) || 1,
          clientUpdatedAt: String(row.client_updated_at || ''),
        };
        await pullCloudToLocal();
        return;
      }

      // Conflict: NEVER silently overwrite local data!
      pendingCloudRef.current = {
        snapshot: cloudSnapshot,
        syncVersion: Number(row.sync_version) || 1,
        clientUpdatedAt: String(row.client_updated_at || ''),
      };
      setConflict({
        localSummary: summarizeForSync(data),
        cloudSummary: {
          ...summarizeForSync(cloudSnapshot),
          updatedAt: String(row.client_updated_at || cloudSnapshot.exportedAt),
          syncVersion: Number(row.sync_version) || 1,
        },
      });
      setSyncState('conflict');
      setSyncMessage('Local and cloud data differ. Choose how to reconcile safely.');
      await recordSyncEvent('push', 'conflict', Number(row.sync_version) || 1, undefined, 'Awaiting user choice');
    } catch (err) {
      setSyncState('error');
      setSyncMessage(err instanceof Error ? err.message : 'Sync failed — local data is safe.');
    }
  }, [checkFeature, connection.schemaReady, data, performPush, pullCloudToLocal, recordSyncEvent, syncMeta.lastSyncedHash, syncMeta.userId, syncProgressSummaryToServer, user]);

  // Retry sync automatically when connection returns
  useEffect(() => {
    if (isOnline && user && connection.schemaReady && (syncState === 'offline' || syncState === 'error')) {
      void syncNow();
    }
  }, [isOnline, user?.id, connection.schemaReady]);

  const dismissConflict = useCallback(() => {
    setConflict(null);
    setSyncState('idle');
  }, []);

  // Auth actions
  const signUp = useCallback(
    async (email: string, password: string, displayName: string): Promise<AuthActionResult> => {
      const client = getSupabaseClient();
      if (!client) return { ok: false, message: 'Supabase is not configured.' };
      if (!email.trim() || password.length < 8) {
        return { ok: false, message: 'Enter a valid email and a password of at least 8 characters.' };
      }
      try {
        const redirectTo =
          typeof window !== 'undefined' ? window.location.origin : undefined;
        const { data: res, error } = await client.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: redirectTo,
            data: {
              display_name: displayName.trim().slice(0, 80) || 'Operator',
            },
          },
        });
        if (error) return { ok: false, message: error.message };
        if (res.session) {
          return {
            ok: true,
            message: 'Account created! You can now sync your local progress.',
            needsEmailConfirmation: false,
          };
        }
        return {
          ok: true,
          message: 'Account created. If email confirmation is disabled in Supabase, you are signed in automatically. Otherwise, disable Confirm email in Supabase Auth settings.',
          needsEmailConfirmation: true,
        };
      } catch (err) {
        return { ok: false, message: err instanceof Error ? err.message : 'Sign-up failed.' };
      }
    },
    []
  );

  const signIn = useCallback(async (email: string, password: string): Promise<AuthActionResult> => {
    const client = getSupabaseClient();
    if (!client) return { ok: false, message: 'Supabase is not configured.' };
    if (!email.trim() || !password) {
      return { ok: false, message: 'Enter both your email and password.' };
    }
    try {
      const { error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: 'Signed in. Ready to sync your local data safely.' };
    } catch (err) {
      return { ok: false, message: err instanceof Error ? err.message : 'Sign-in failed.' };
    }
  }, []);

  const signOut = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) return;
    await client.auth.signOut();
    setProfile(null);
    setConflict(null);
    pendingCloudRef.current = null;
    setSyncMessage('Signed out. Your local data remains safely on this device.');
    setSyncState('guest');
  }, []);

  const resetPassword = useCallback(async (email: string): Promise<AuthActionResult> => {
    const client = getSupabaseClient();
    if (!client) return { ok: false, message: 'Supabase is not configured.' };
    if (!email.trim()) return { ok: false, message: 'Enter your account email address first.' };
    try {
      const redirectTo =
        typeof window !== 'undefined' ? window.location.origin : undefined;
      const { error } = await client.auth.resetPasswordForEmail(email.trim(), { redirectTo });
      if (error) return { ok: false, message: error.message };
      return {
        ok: true,
        message: 'Password reset link sent if an account exists for that email.',
      };
    } catch (err) {
      return { ok: false, message: err instanceof Error ? err.message : 'Reset request failed.' };
    }
  }, []);

  const resendVerification = useCallback(async (email: string): Promise<AuthActionResult> => {
    const client = getSupabaseClient();
    if (!client) return { ok: false, message: 'Supabase is not configured.' };
    if (!email.trim()) return { ok: false, message: 'Enter your email address first.' };
    try {
      const { error } = await client.auth.resend({ type: 'signup', email: email.trim() });
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: 'Verification email resent. Check your inbox.' };
    } catch (err) {
      return { ok: false, message: err instanceof Error ? err.message : 'Could not resend email.' };
    }
  }, []);

  const updateOnlineProfile = useCallback(
    async (patch: { username?: string | null; display_name?: string }): Promise<AuthActionResult> => {
      const client = getSupabaseClient();
      if (!client || !user) return { ok: false, message: 'Sign in required.' };
      if (patch.username !== undefined && patch.username !== null) {
        const clean = patch.username.trim();
        if (clean && !/^[a-zA-Z0-9_.-]{3,32}$/.test(clean)) {
          return {
            ok: false,
            message: 'Username must be 3–32 characters (letters, numbers, _, ., -).',
          };
        }
      }
      try {
        const { data: updated, error } = await client
          .from('profiles')
          .update({
            ...(patch.username !== undefined ? { username: patch.username?.trim() || null } : {}),
            ...(patch.display_name !== undefined
              ? { display_name: patch.display_name.trim().slice(0, 80) || 'Operator' }
              : {}),
          })
          .eq('id', user.id)
          .select('*')
          .single();
        if (error) return { ok: false, message: error.message };
        setProfile(updated as OnlineProfile);
        return { ok: true, message: 'Online profile updated.' };
      } catch (err) {
        return { ok: false, message: err instanceof Error ? err.message : 'Update failed.' };
      }
    },
    [user]
  );

  const markArticleRead = useCallback(
    async (articleId: string) => {
      if (!articleId) return;
      const nextList = Array.from(new Set([...readIdsList, articleId]));
      setReadIdsList(nextList);
      writeLocalArticleReads(nextList);
      const client = getSupabaseClient();
      if (client && user && connection.schemaReady) {
        try {
          await client
            .from('article_reads')
            .upsert({ user_id: user.id, article_id: articleId });
        } catch {
          // Local read marker already saved
        }
      }
    },
    [connection.schemaReady, readIdsList, user]
  );

  const submitReport = useCallback(
    async (targetType: string, targetId: string, reason: string): Promise<AuthActionResult> => {
      const client = getSupabaseClient();
      if (!client || !user) return { ok: false, message: 'Sign in required to submit reports.' };
      if (reason.trim().length < 5) {
        return { ok: false, message: 'Please describe the issue in at least 5 characters.' };
      }
      try {
        const { error } = await client.from('moderation_reports').insert({
          reporter_id: user.id,
          target_type: targetType,
          target_id: targetId.slice(0, 120),
          reason: reason.trim().slice(0, 800),
        });
        if (error) return { ok: false, message: error.message };
        return { ok: true, message: 'Report submitted for moderation review.' };
      } catch (err) {
        return { ok: false, message: err instanceof Error ? err.message : 'Failed to submit report.' };
      }
    },
    [user]
  );

  const value = useMemo<OnlineContextValue>(
    () => ({
      configured: isSupabaseConfigured,
      isOnline,
      connection,
      authLoading,
      session,
      user,
      profile,
      role,
      isStaff,
      isAdmin,
      isGuest,
      syncState,
      syncMessage,
      lastSyncedAt: syncMeta.lastSyncedAt,
      conflict,
      syncNow,
      pushLocalToCloud,
      pullCloudToLocal,
      mergeLocalAndCloud,
      dismissConflict,
      signUp,
      signIn,
      signOut,
      resetPassword,
      resendVerification,
      updateOnlineProfile,
      refreshProfile,
      refreshPublicConfig,
      recheckConnection,
      featureFlags,
      checkFeature,
      eligibilityRules,
      eligibility,
      categories,
      articles,
      articlesLoading,
      articlesError,
      readArticleIds,
      refreshArticles,
      markArticleRead,
      submitReport,
    }),
    [
      articles,
      articlesError,
      articlesLoading,
      authLoading,
      categories,
      checkFeature,
      conflict,
      connection,
      dismissConflict,
      eligibility,
      eligibilityRules,
      featureFlags,
      isAdmin,
      isGuest,
      isOnline,
      isStaff,
      markArticleRead,
      mergeLocalAndCloud,
      profile,
      pullCloudToLocal,
      pushLocalToCloud,
      readArticleIds,
      recheckConnection,
      refreshArticles,
      refreshProfile,
      refreshPublicConfig,
      resendVerification,
      resetPassword,
      role,
      session,
      signIn,
      signOut,
      signUp,
      submitReport,
      syncMessage,
      syncMeta.lastSyncedAt,
      syncNow,
      syncState,
      updateOnlineProfile,
      user,
    ]
  );

  return <OnlineContext.Provider value={value}>{children}</OnlineContext.Provider>;
};

export function useOnline() {
  const ctx = useContext(OnlineContext);
  if (!ctx) throw new Error('useOnline must be used within OnlineProvider');
  return ctx;
}
