import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  FilePlus2,
  Lock,
  Pin,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  Button,
  Input,
  Modal,
  PageContainer,
  ProgressBar,
  SectionHeader,
  SegmentedTabs,
  Select,
  Surface,
  Textarea,
} from '../components/UI';
import { useOnline } from '../context/OnlineContext';
import { getSupabaseClient } from '../lib/supabase';
import { ROLE_LABEL, TIER_LABEL, sanitizeSafeUrl } from '../engine/eligibilityEngine';
import type {
  AdminAuditLog,
  AetheriaArticle,
  ArticleStatus,
  EligibilityRulesConfig,
  EligibilityTier,
  FeatureFlag,
  ModerationReport,
  OnlineProfile,
  OylRole,
} from '../types/online';

type AdminTab = 'overview' | 'users' | 'news' | 'eligibility' | 'flags' | 'logs';

interface AdminStats {
  total_users: number;
  active_users_7d: number;
  new_users_7d: number;
  suspended_users: number;
  published_articles: number;
  draft_articles: number;
  pending_reports: number;
  tier_0: number;
  tier_1: number;
  tier_2: number;
  tier_3: number;
  enabled_flags: number;
  total_flags: number;
}

const DEFAULT_CATEGORIES = [
  { slug: 'world-news', label: 'World News' },
  { slug: 'kingdom-news', label: 'Kingdom News' },
  { slug: 'academy-updates', label: 'Academy Updates' },
  { slug: 'guild-announcements', label: 'Guild Announcements' },
  { slug: 'special-events', label: 'Special Events' },
  { slug: 'lore-discoveries', label: 'Lore & Discoveries' },
  { slug: 'system-announcements', label: 'System Announcements' },
];

export const AdminView: React.FC = () => {
  const {
    user,
    role,
    isStaff,
    isAdmin,
    connection,
    featureFlags,
    eligibilityRules,
    refreshPublicConfig,
    refreshArticles,
  } = useOnline();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<OnlineProfile[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [allArticles, setAllArticles] = useState<AetheriaArticle[]>([]);
  const [reports, setReports] = useState<ModerationReport[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>([]);
  const [rulesDraft, setRulesDraft] = useState<EligibilityRulesConfig>(eligibilityRules);

  // Article editor modal
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [artTitle, setArtTitle] = useState('');
  const [artSlug, setArtSlug] = useState('');
  const [artSummary, setArtSummary] = useState('');
  const [artBody, setArtBody] = useState('');
  const [artCover, setArtCover] = useState('');
  const [artCategory, setArtCategory] = useState('world-news');
  const [artAttribution, setArtAttribution] = useState('Aetheria Chronicle');
  const [artMinTier, setArtMinTier] = useState<EligibilityTier>(0);
  const [artStatus, setArtStatus] = useState<ArticleStatus>('draft');
  const [artScheduled, setArtScheduled] = useState('');
  const [artFeatured, setArtFeatured] = useState(false);
  const [artPinned, setArtPinned] = useState(false);
  const [artAnnouncement, setArtAnnouncement] = useState(false);

  useEffect(() => {
    setRulesDraft(eligibilityRules);
  }, [eligibilityRules]);

  const showNotice = (ok: boolean, text: string) => {
    setNotice({ ok, text });
  };

  const logAction = useCallback(
    async (action: string, targetType: string, targetId: string | null, details: Record<string, unknown> = {}) => {
      const client = getSupabaseClient();
      if (!client) return;
      try {
        await client.rpc('log_admin_action', {
          p_action: action,
          p_target_type: targetType,
          p_target_id: targetId,
          p_details: details,
        });
      } catch {
        // Non-blocking audit log fallback
      }
    },
    []
  );

  const loadAdminData = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client || !user || !isStaff || !connection.schemaReady) return;
    setBusy(true);
    try {
      const [statsRes, usersRes, articlesRes, reportsRes, logsRes] = await Promise.all([
        client.rpc('get_admin_dashboard_stats'),
        client
          .from('profiles')
          .select(
            'id, username, display_name, avatar_url, role, account_status, online_features_enabled, xp, level, habits_completed, goals_completed, activity_days, onboarding_completed, email_verified, eligibility_tier, eligibility_grandfathered_tier, eligibility_updated_at, created_at, updated_at'
          )
          .order('updated_at', { ascending: false })
          .limit(100),
        client
          .from('aetheria_articles')
          .select('*')
          .order('updated_at', { ascending: false })
          .limit(100),
        client
          .from('moderation_reports')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100),
        isAdmin
          ? client
              .from('admin_audit_logs')
              .select('*')
              .order('created_at', { ascending: false })
              .limit(60)
          : Promise.resolve({ data: [], error: null }),
      ]);

      if (!statsRes.error && statsRes.data) setStats(statsRes.data as AdminStats);
      if (!usersRes.error && Array.isArray(usersRes.data)) setUsers(usersRes.data as OnlineProfile[]);
      if (!articlesRes.error && Array.isArray(articlesRes.data)) setAllArticles(articlesRes.data as AetheriaArticle[]);
      if (!reportsRes.error && Array.isArray(reportsRes.data)) setReports(reportsRes.data as ModerationReport[]);
      if (!logsRes.error && Array.isArray(logsRes.data)) setAuditLogs(logsRes.data as AdminAuditLog[]);
    } catch (err) {
      showNotice(false, err instanceof Error ? err.message : 'Failed to load admin data.');
    } finally {
      setBusy(false);
    }
  }, [connection.schemaReady, isAdmin, isStaff, user]);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.display_name.toLowerCase().includes(q) ||
        (u.username ?? '').toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [userSearch, users]);

  // Security gate — true enforcement is server-side in Postgres RLS!
  if (!user || !isStaff) {
    return (
      <PageContainer className="space-y-6">
        <Surface className="p-8 text-center space-y-3 max-w-lg mx-auto">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A] mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-semibold text-[#111111]">Administrator Access Required</h1>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            This console is restricted to verified Moderator, Admin, and Super Admin accounts.
            Access is enforced server-side by Supabase Row Level Security policies.
          </p>
          {!user && (
            <p className="text-xs text-[#6B7280]">
              Sign in under Profile → Account & Cloud Sync with an authorized staff account.
            </p>
          )}
        </Surface>
      </PageContainer>
    );
  }

  if (!connection.schemaReady) {
    return (
      <PageContainer className="space-y-6">
        <SectionHeader
          as="h1"
          title="Admin Panel"
          subtitle="Waiting for Supabase database schema."
        />
        <Surface className="p-6 border-[#FDE68A] bg-[#FFFBEB] space-y-2">
          <p className="text-sm font-semibold text-[#92400E]">Migration Required</p>
          <p className="text-xs text-[#78350F] leading-relaxed">
            Push `supabase/migrations/20270101000000_oyl_initial_schema.sql` to your Supabase
            project to activate admin KPIs, user management, Aetheria publishing, eligibility rules,
            and feature flags.
          </p>
        </Surface>
      </PageContainer>
    );
  }

  const handleUpdateUser = async (
    target: OnlineProfile,
    patch: Partial<Pick<OnlineProfile, 'role' | 'account_status' | 'online_features_enabled'>>,
    actionLabel: string
  ) => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    try {
      const { error } = await client.from('profiles').update(patch).eq('id', target.id);
      if (error) {
        showNotice(false, error.message);
        return;
      }
      await logAction(actionLabel, 'profile', target.id, patch as Record<string, unknown>);
      showNotice(true, `Updated ${target.display_name}.`);
      await loadAdminData();
    } finally {
      setBusy(false);
    }
  };

  const openNewArticle = () => {
    setEditingId(null);
    setArtTitle('');
    setArtSlug('');
    setArtSummary('');
    setArtBody('');
    setArtCover('');
    setArtCategory('world-news');
    setArtAttribution('Aetheria Chronicle');
    setArtMinTier(0);
    setArtStatus('draft');
    setArtScheduled('');
    setArtFeatured(false);
    setArtPinned(false);
    setArtAnnouncement(false);
    setEditorOpen(true);
  };

  const openEditArticle = (article: AetheriaArticle) => {
    setEditingId(article.id);
    setArtTitle(article.title);
    setArtSlug(article.slug);
    setArtSummary(article.summary);
    setArtBody(article.body);
    setArtCover(article.cover_image_url ?? '');
    setArtCategory(article.category_slug);
    setArtAttribution(article.attribution);
    setArtMinTier(article.min_tier);
    setArtStatus(article.status);
    setArtScheduled(article.scheduled_for ? article.scheduled_for.slice(0, 16) : '');
    setArtFeatured(article.is_featured);
    setArtPinned(article.is_pinned);
    setArtAnnouncement(article.is_announcement);
    setEditorOpen(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client) return;
    const cleanSlug = (artSlug.trim() || artTitle)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 120);
    const safeCover = artCover.trim() ? sanitizeSafeUrl(artCover.trim()) : null;
    if (artCover.trim() && !safeCover) {
      showNotice(false, 'Cover image must be an https:// URL or local /assets/ path.');
      return;
    }

    const payload = {
      title: artTitle.trim().slice(0, 160),
      slug: cleanSlug,
      summary: artSummary.trim().slice(0, 400),
      body: artBody.trim().slice(0, 20000),
      cover_image_url: safeCover,
      category_slug: artCategory,
      attribution: artAttribution.trim().slice(0, 80) || 'Aetheria Chronicle',
      min_tier: artMinTier,
      status: artStatus,
      published_at: artStatus === 'published' ? new Date().toISOString() : null,
      scheduled_for: artStatus === 'scheduled' && artScheduled ? new Date(artScheduled).toISOString() : null,
      is_featured: artFeatured,
      is_pinned: artPinned,
      is_announcement: artAnnouncement,
      author_id: user.id,
      updated_at: new Date().toISOString(),
    };

    setBusy(true);
    try {
      const { error } = editingId
        ? await client.from('aetheria_articles').update(payload).eq('id', editingId)
        : await client.from('aetheria_articles').insert(payload);
      if (error) {
        showNotice(false, error.message);
        return;
      }
      await logAction(editingId ? 'article_updated' : 'article_created', 'aetheria_article', editingId ?? cleanSlug, {
        status: artStatus,
        min_tier: artMinTier,
      });
      setEditorOpen(false);
      showNotice(true, `Article saved (${artStatus}).`);
      await Promise.all([loadAdminData(), refreshArticles()]);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArticle = async (article: AetheriaArticle) => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    try {
      const { error } = await client.from('aetheria_articles').delete().eq('id', article.id);
      if (error) {
        showNotice(false, error.message);
        return;
      }
      await logAction('article_deleted', 'aetheria_article', article.id, { title: article.title });
      showNotice(true, `Deleted “${article.title}”.`);
      await Promise.all([loadAdminData(), refreshArticles()]);
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEligibility = async () => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    try {
      const { error } = await client
        .from('eligibility_rules')
        .update({
          grandfather_existing_users: rulesDraft.grandfatherExistingUsers,
          policy_note: rulesDraft.policyNote.trim(),
          tiers: rulesDraft.tiers,
          updated_by: user.id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', 'default');
      if (error) {
        showNotice(false, error.message);
        return;
      }
      await logAction('eligibility_rules_updated', 'eligibility_rules', 'default', {
        grandfather: rulesDraft.grandfatherExistingUsers,
      });
      await Promise.all([refreshPublicConfig(), loadAdminData()]);
      showNotice(true, 'Eligibility rules saved and logged.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateFlag = async (flag: FeatureFlag, patch: Partial<FeatureFlag>) => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    try {
      const { error } = await client
        .from('feature_flags')
        .update({
          ...patch,
          updated_by: user.id,
          updated_at: new Date().toISOString(),
        })
        .eq('key', flag.key);
      if (error) {
        showNotice(false, error.message);
        return;
      }
      await logAction('feature_flag_updated', 'feature_flag', flag.key, patch as Record<string, unknown>);
      await Promise.all([refreshPublicConfig(), loadAdminData()]);
      showNotice(true, `Updated flag “${flag.label}”.`);
    } finally {
      setBusy(false);
    }
  };

  const handleResolveReport = async (report: ModerationReport, status: 'resolved' | 'dismissed') => {
    const client = getSupabaseClient();
    if (!client) return;
    setBusy(true);
    try {
      const { error } = await client
        .from('moderation_reports')
        .update({
          status,
          reviewed_by: user.id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', report.id);
      if (error) {
        showNotice(false, error.message);
        return;
      }
      await logAction(`report_${status}`, 'moderation_report', report.id);
      showNotice(true, `Report marked ${status}.`);
      await loadAdminData();
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageContainer className="space-y-6">
      <SectionHeader
        as="h1"
        title="Admin Console"
        subtitle={`Signed in as ${ROLE_LABEL[role]} · Server-enforced permissions & audit logging.`}
        action={
          <Button size="sm" variant="outline" onClick={() => void loadAdminData()} disabled={busy}>
            <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        }
      />

      {notice && (
        <Surface
          className={`px-4 py-3 text-xs font-medium ${
            notice.ok
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]'
              : 'border-[#F3C6C8] bg-[#FCEEEF] text-[#7F1D1D]'
          }`}
        >
          {notice.text}
        </Surface>
      )}

      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <SegmentedTabs
          ariaLabel="Admin sections"
          value={tab}
          onChange={setTab}
          items={[
            { id: 'overview', label: 'Overview' },
            { id: 'users', label: 'Users' },
            { id: 'news', label: 'Aetheria' },
            { id: 'eligibility', label: 'Eligibility' },
            { id: 'flags', label: 'Flags' },
            { id: 'logs', label: 'Logs' },
          ]}
        />
      </div>

      {/* 1. Overview */}
      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Total Users', value: stats?.total_users ?? 0 },
              { label: 'Active (7d)', value: stats?.active_users_7d ?? 0 },
              { label: 'New (7d)', value: stats?.new_users_7d ?? 0 },
              { label: 'Pending Reports', value: stats?.pending_reports ?? 0 },
              { label: 'Published News', value: stats?.published_articles ?? 0 },
              { label: 'Drafts / Sched.', value: stats?.draft_articles ?? 0 },
              { label: 'Suspended', value: stats?.suspended_users ?? 0 },
              { label: 'Flags Enabled', value: `${stats?.enabled_flags ?? 0}/${stats?.total_flags ?? 0}` },
            ].map((kpi) => (
              <Surface key={kpi.label} className="p-4 space-y-1">
                <p className="text-[11px] text-[#6B7280]">{kpi.label}</p>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#111111]">
                  {kpi.value}
                </p>
              </Surface>
            ))}
          </div>

          <Surface className="p-5 space-y-3">
            <p className="text-sm font-semibold text-[#111111]">Aetheria Eligibility Distribution</p>
            <div className="space-y-2.5">
              {([0, 1, 2, 3] as EligibilityTier[]).map((tier) => {
                const count =
                  tier === 0
                    ? stats?.tier_0 ?? 0
                    : tier === 1
                      ? stats?.tier_1 ?? 0
                      : tier === 2
                        ? stats?.tier_2 ?? 0
                        : stats?.tier_3 ?? 0;
                const total = Math.max(1, stats?.total_users ?? 1);
                return (
                  <div key={tier} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#374151]">
                        Tier {tier} · {TIER_LABEL[tier]}
                      </span>
                      <span className="font-mono tabular-nums text-[#6B7280]">{count}</span>
                    </div>
                    <ProgressBar value={count} max={total} heightClass="h-1.5" />
                  </div>
                );
              })}
            </div>
          </Surface>

          <Surface subtle className="p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs text-[#374151]">
              <p className="font-semibold text-[#111111]">Privacy boundary active</p>
              <p>
                Administrators can manage roles, access flags, and public content only. Private user
                journal entries, notes, and cloud backups are strictly isolated to each user.
              </p>
            </div>
          </Surface>
        </div>
      )}

      {/* 2. Users & Roles */}
      {tab === 'users' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              className="pl-9"
              placeholder="Search display name, username, or role..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            {filteredUsers.map((u) => (
              <Surface key={u.id} className="p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-semibold text-[#111111] truncate">
                      {u.display_name} {u.username ? `(@${u.username})` : ''}
                    </p>
                    <p className="text-xs font-mono text-[#6B7280]">
                      Lv. {u.level} · {u.xp.toLocaleString()} XP · Tier{' '}
                      {Math.max(u.eligibility_tier, u.eligibility_grandfathered_tier)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-medium text-[#374151]">
                      {ROLE_LABEL[u.role]}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                        u.account_status === 'active'
                          ? 'bg-[#ECFDF5] text-[#047857]'
                          : 'bg-[#FCEEEF] text-[#C92F3A]'
                      }`}
                    >
                      {u.account_status}
                    </span>
                  </div>
                </div>

                {isAdmin && (
                  <div className="pt-2 border-t border-[#F3F4F6] flex flex-col sm:flex-row sm:items-center gap-2">
                    <div className="w-full sm:w-44">
                      <Select
                        aria-label={`Role for ${u.display_name}`}
                        value={u.role}
                        onChange={(e) =>
                          void handleUpdateUser(
                            u,
                            { role: e.target.value as OylRole },
                            'user_role_changed'
                          )
                        }
                      >
                        <option value="user">User</option>
                        <option value="moderator">Moderator</option>
                        <option value="admin">Admin</option>
                        {role === 'super_admin' && <option value="super_admin">Super Admin</option>}
                      </Select>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        void handleUpdateUser(
                          u,
                          {
                            account_status:
                              u.account_status === 'active' ? 'suspended' : 'active',
                          },
                          u.account_status === 'active' ? 'user_suspended' : 'user_reactivated'
                        )
                      }
                    >
                      {u.account_status === 'active' ? 'Suspend' : 'Reactivate'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        void handleUpdateUser(
                          u,
                          { online_features_enabled: !u.online_features_enabled },
                          'user_online_access_toggled'
                        )
                      }
                    >
                      {u.online_features_enabled ? 'Pause Online' : 'Enable Online'}
                    </Button>
                  </div>
                )}
              </Surface>
            ))}
          </div>
        </div>
      )}

      {/* 3. Aetheria News & Announcements CMS */}
      {tab === 'news' && (
        <div className="space-y-4">
          {isAdmin && (
            <div className="flex justify-end">
              <Button size="sm" onClick={openNewArticle}>
                <FilePlus2 className="w-4 h-4" />
                New Article
              </Button>
            </div>
          )}

          <div className="space-y-3">
            {allArticles.map((art) => (
              <Surface key={art.id} className="p-4 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        className={`rounded-md px-2 py-0.5 font-medium capitalize ${
                          art.status === 'published'
                            ? 'bg-[#ECFDF5] text-[#047857]'
                            : art.status === 'scheduled'
                              ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                              : 'bg-[#F3F4F6] text-[#4B5563]'
                        }`}
                      >
                        {art.status}
                      </span>
                      <span className="font-mono text-[#6B7280]">Tier {art.min_tier}+</span>
                      {art.is_featured && (
                        <span className="inline-flex items-center gap-1 text-[#C92F3A]">
                          <Sparkles className="w-3 h-3" />
                          Featured
                        </span>
                      )}
                      {art.is_pinned && (
                        <span className="inline-flex items-center gap-1 text-[#374151]">
                          <Pin className="w-3 h-3" />
                          Pinned
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-[#111111] break-words">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] line-clamp-2">{art.summary}</p>
                  </div>
                  {isAdmin && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button size="sm" variant="outline" onClick={() => openEditArticle(art)}>
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => void handleDeleteArticle(art)}
                        aria-label={`Delete ${art.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
              </Surface>
            ))}
          </div>
        </div>
      )}

      {/* 4. Configurable Eligibility Rules */}
      {tab === 'eligibility' && (
        <div className="space-y-4">
          <Surface className="p-5 space-y-4">
            <label className="flex items-start justify-between gap-3 cursor-pointer">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#111111]">
                  Grandfather existing unlocked users
                </p>
                <p className="text-xs text-[#6B7280]">
                  Prevents revoking access if you raise thresholds later.
                </p>
              </div>
              <input
                type="checkbox"
                checked={rulesDraft.grandfatherExistingUsers}
                disabled={!isAdmin}
                onChange={(e) =>
                  setRulesDraft((prev) => ({
                    ...prev,
                    grandfatherExistingUsers: e.target.checked,
                  }))
                }
                className="h-5 w-5 accent-[#E5484D] mt-0.5"
              />
            </label>
            <div>
              <label htmlFor="elig-policy-note" className="block text-xs text-[#6B7280] mb-1">
                Policy explanation shown to users
              </label>
              <Input
                id="elig-policy-note"
                disabled={!isAdmin}
                value={rulesDraft.policyNote}
                onChange={(e) =>
                  setRulesDraft((prev) => ({ ...prev, policyNote: e.target.value }))
                }
              />
            </div>
          </Surface>

          {rulesDraft.tiers.map((tierRule, idx) => (
            <Surface key={tierRule.tier} className="p-5 space-y-3">
              <div>
                <p className="text-sm font-semibold text-[#111111]">
                  Tier {tierRule.tier} — {tierRule.name}
                </p>
                <p className="text-xs text-[#6B7280]">{tierRule.description}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {(
                  [
                    ['minAccountAgeDays', 'Min age (days)'],
                    ['minLevel', 'Min level'],
                    ['minXp', 'Min XP'],
                    ['minHabitsCompleted', 'Habits done'],
                    ['minGoalsCompleted', 'Goals done'],
                    ['minActivityDays', 'Active days'],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <label className="block text-[11px] text-[#6B7280] mb-1">{label}</label>
                    <Input
                      type="number"
                      min={field === 'minLevel' ? 1 : 0}
                      disabled={!isAdmin}
                      value={tierRule[field]}
                      onChange={(e) => {
                        const val = Math.max(field === 'minLevel' ? 1 : 0, Number(e.target.value) || 0);
                        setRulesDraft((prev) => ({
                          ...prev,
                          tiers: prev.tiers.map((t, i) => (i === idx ? { ...t, [field]: val } : t)),
                        }));
                      }}
                      className="font-mono tabular-nums"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#374151]">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={!isAdmin}
                    checked={tierRule.requireOnboarding}
                    onChange={(e) =>
                      setRulesDraft((prev) => ({
                        ...prev,
                        tiers: prev.tiers.map((t, i) =>
                          i === idx ? { ...t, requireOnboarding: e.target.checked } : t
                        ),
                      }))
                    }
                    className="accent-[#E5484D]"
                  />
                  Require onboarding
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={!isAdmin}
                    checked={tierRule.requireVerifiedEmail}
                    onChange={(e) =>
                      setRulesDraft((prev) => ({
                        ...prev,
                        tiers: prev.tiers.map((t, i) =>
                          i === idx ? { ...t, requireVerifiedEmail: e.target.checked } : t
                        ),
                      }))
                    }
                    className="accent-[#E5484D]"
                  />
                  Require verified email
                </label>
              </div>
            </Surface>
          ))}

          {isAdmin && (
            <Button onClick={() => void handleSaveEligibility()} disabled={busy}>
              Save Eligibility Rules
            </Button>
          )}
        </div>
      )}

      {/* 5. Server-Controlled Feature Flags */}
      {tab === 'flags' && (
        <div className="space-y-3">
          {featureFlags.map((flag) => (
            <Surface key={flag.key} className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-semibold text-[#111111]">{flag.label}</p>
                  <p className="text-xs text-[#6B7280]">{flag.description}</p>
                  <p className="text-[10px] font-mono text-[#9CA3AF]">{flag.key}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  disabled={!isAdmin || busy}
                  aria-checked={flag.enabled}
                  aria-label={`Toggle ${flag.label}`}
                  onClick={() => void handleUpdateFlag(flag, { enabled: !flag.enabled })}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
                    flag.enabled
                      ? 'border-[#E5484D] bg-[#E5484D]'
                      : 'border-[#D1D5DB] bg-[#E5E7EB]'
                  } ${!isAdmin ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      flag.enabled ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {isAdmin && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#F3F4F6]">
                  <div>
                    <label className="block text-[11px] text-[#6B7280] mb-1">Min Role</label>
                    <Select
                      value={flag.min_role}
                      onChange={(e) =>
                        void handleUpdateFlag(flag, { min_role: e.target.value as OylRole })
                      }
                    >
                      <option value="user">User</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                      <option value="super_admin">Super Admin</option>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#6B7280] mb-1">Min Aetheria Tier</label>
                    <Select
                      value={String(flag.min_eligibility_tier)}
                      onChange={(e) =>
                        void handleUpdateFlag(flag, {
                          min_eligibility_tier: Number(e.target.value) as EligibilityTier,
                        })
                      }
                    >
                      <option value="0">Tier 0 (All)</option>
                      <option value="1">Tier 1 (Initiate)</option>
                      <option value="2">Tier 2 (Member)</option>
                      <option value="3">Tier 3 (Established)</option>
                    </Select>
                  </div>
                </div>
              )}
            </Surface>
          ))}
        </div>
      )}

      {/* 6. Moderation Reports & Append-Only Audit Logs */}
      {tab === 'logs' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-[#111111]">
              Moderation Reports ({reports.length})
            </h2>
            {reports.length === 0 ? (
              <Surface subtle className="p-4 text-xs text-[#6B7280]">
                No moderation reports submitted.
              </Surface>
            ) : (
              reports.map((rep) => (
                <Surface key={rep.id} className="p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
                      <ShieldAlert className="w-3.5 h-3.5 text-[#C92F3A]" />
                      {rep.target_type} · {rep.target_id}
                    </span>
                    <span className="rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] capitalize text-[#374151]">
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#4B5563]">{rep.reason}</p>
                  {rep.status === 'pending' && (
                    <div className="flex gap-2 pt-1">
                      <Button
                        size="sm"
                        onClick={() => void handleResolveReport(rep, 'resolved')}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Resolve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => void handleResolveReport(rep, 'dismissed')}
                      >
                        Dismiss
                      </Button>
                    </div>
                  )}
                </Surface>
              ))
            )}
          </section>

          {isAdmin && (
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-[#111111]">
                Admin Activity Log ({auditLogs.length})
              </h2>
              {auditLogs.length === 0 ? (
                <Surface subtle className="p-4 text-xs text-[#6B7280]">
                  No administrative actions recorded yet.
                </Surface>
              ) : (
                <Surface className="divide-y divide-[#E5E7EB]">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="px-4 py-3 text-xs space-y-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#111111]">{log.action}</span>
                        <span className="font-mono text-[10px] text-[#6B7280]">
                          {log.created_at.slice(0, 16).replace('T', ' ')}
                        </span>
                      </div>
                      <p className="text-[#6B7280]">
                        {log.actor_role ?? 'staff'} → {log.target_type}
                        {log.target_id ? ` (${log.target_id})` : ''}
                      </p>
                    </div>
                  ))}
                </Surface>
              )}
            </section>
          )}
        </div>
      )}

      {/* Article Editor Modal */}
      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editingId ? 'Edit Aetheria Article' : 'New Aetheria Article'}
      >
        <form onSubmit={handleSaveArticle} className="space-y-3.5">
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">Title</label>
            <Input
              required
              minLength={3}
              maxLength={160}
              value={artTitle}
              onChange={(e) => setArtTitle(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Category</label>
              <Select value={artCategory} onChange={(e) => setArtCategory(e.target.value)}>
                {DEFAULT_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Status</label>
              <Select
                value={artStatus}
                onChange={(e) => setArtStatus(e.target.value as ArticleStatus)}
              >
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </Select>
            </div>
          </div>
          {artStatus === 'scheduled' && (
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Publish date/time</label>
              <Input
                type="datetime-local"
                value={artScheduled}
                onChange={(e) => setArtScheduled(e.target.value)}
              />
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Min Aetheria Tier</label>
              <Select
                value={String(artMinTier)}
                onChange={(e) => setArtMinTier(Number(e.target.value) as EligibilityTier)}
              >
                <option value="0">Tier 0 (Locked Preview / Public)</option>
                <option value="1">Tier 1 (Initiate)</option>
                <option value="2">Tier 2 (Member)</option>
                <option value="3">Tier 3 (Established Member)</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Attribution</label>
              <Input
                maxLength={80}
                value={artAttribution}
                onChange={(e) => setArtAttribution(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">
              Cover image URL (optional, https:// or /assets/)
            </label>
            <Input
              value={artCover}
              onChange={(e) => setArtCover(e.target.value)}
              placeholder="/src/assets/images/oyl_greywatch_banner.jpg"
            />
          </div>
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">Summary</label>
            <Textarea
              required
              minLength={5}
              maxLength={400}
              rows={2}
              value={artSummary}
              onChange={(e) => setArtSummary(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">Full Article Body</label>
            <Textarea
              required
              minLength={10}
              rows={5}
              value={artBody}
              onChange={(e) => setArtBody(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-[#374151]">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={artFeatured}
                onChange={(e) => setArtFeatured(e.target.checked)}
                className="accent-[#E5484D]"
              />
              Featured
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={artPinned}
                onChange={(e) => setArtPinned(e.target.checked)}
                className="accent-[#E5484D]"
              />
              Pinned
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={artAnnouncement}
                onChange={(e) => setArtAnnouncement(e.target.checked)}
                className="accent-[#E5484D]"
              />
              Announcement
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setEditorOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              Save Article
            </Button>
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
};
