import React, { useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  Flag,
  Lock,
  Pin,
  RefreshCw,
  Shield,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { Button, Modal, ProgressBar, Surface, Textarea } from './UI';
import { useOnline } from '../context/OnlineContext';
import { TIER_LABEL, sanitizeSafeUrl } from '../engine/eligibilityEngine';
import type { NavSection } from '../types/evolve';
import type { AetheriaArticle } from '../types/online';

const FALLBACK_CATEGORIES = [
  { slug: 'all', label: 'All' },
  { slug: 'world-news', label: 'World News' },
  { slug: 'kingdom-news', label: 'Kingdom News' },
  { slug: 'academy-updates', label: 'Academy' },
  { slug: 'guild-announcements', label: 'Guild' },
  { slug: 'special-events', label: 'Events' },
  { slug: 'lore-discoveries', label: 'Lore' },
  { slug: 'system-announcements', label: 'System' },
];

export const AetheriaNewsHub: React.FC<{
  onNavigate?: (section: NavSection) => void;
}> = ({ onNavigate }) => {
  const {
    isOnline,
    connection,
    user,
    checkFeature,
    eligibility,
    eligibilityRules,
    categories,
    articles,
    articlesLoading,
    articlesError,
    readArticleIds,
    refreshArticles,
    markArticleRead,
    submitReport,
  } = useOnline();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeArticle, setActiveArticle] = useState<AetheriaArticle | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportStatus, setReportStatus] = useState<string | null>(null);

  const newsFlag = checkFeature('aetheria_news');

  const categoryTabs = useMemo(() => {
    if (categories.length === 0) return FALLBACK_CATEGORIES;
    return [
      { slug: 'all', label: 'All' },
      ...categories.map((c) => ({ slug: c.slug, label: c.label })),
    ];
  }, [categories]);

  const categoryLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of FALLBACK_CATEGORIES) map.set(c.slug, c.label);
    for (const c of categories) map.set(c.slug, c.label);
    return map;
  }, [categories]);

  const filteredArticles = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? articles
        : articles.filter((a) => a.category_slug === selectedCategory);
    return base;
  }, [articles, selectedCategory]);

  const featuredArticle = useMemo(
    () => articles.find((a) => a.is_featured) ?? articles[0] ?? null,
    [articles]
  );

  const unreadCount = useMemo(
    () => articles.filter((a) => !readArticleIds.has(a.id)).length,
    [articles, readArticleIds]
  );

  const handleOpenArticle = (article: AetheriaArticle) => {
    setActiveArticle(article);
    setReportOpen(false);
    setReportReason('');
    setReportStatus(null);
    void markArticleRead(article.id);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeArticle) return;
    const res = await submitReport('article', activeArticle.id, reportReason);
    setReportStatus(res.message);
    if (res.ok) {
      setReportReason('');
      setReportOpen(false);
    }
  };

  if (!newsFlag.available) {
    return (
      <Surface className="p-6 text-center space-y-2">
        <Shield className="w-6 h-6 text-[#6B7280] mx-auto" />
        <p className="text-sm font-semibold text-[#111111]">Aetheria News Hub Paused</p>
        <p className="text-xs text-[#6B7280] max-w-md mx-auto leading-relaxed">
          {newsFlag.reason}
        </p>
      </Surface>
    );
  }

  return (
    <div className="space-y-5">
      {/* Eligibility Progression Card */}
      <Surface className="p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C92F3A]">
              Aetheria — The World Beyond Your Journey
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-[#111111]">
                Tier {eligibility.effectiveTier} · {eligibility.tierLabel}
              </h2>
              {eligibility.grandfathered && (
                <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-medium text-[#1D4ED8]">
                  Access Preserved
                </span>
              )}
              {unreadCount > 0 && (
                <span className="rounded-md bg-[#FCEEEF] px-2 py-0.5 text-[11px] font-mono font-medium text-[#C92F3A]">
                  {unreadCount} unread
                </span>
              )}
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              {eligibility.effectiveTier === 0
                ? 'Complete the requirements below to unlock Initiate access to Aetheria world news.'
                : eligibility.nextTier
                  ? `Next unlock: Tier ${eligibility.nextTier} (${eligibility.nextTierLabel}).`
                  : 'Highest Chronicle clearance achieved.'}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void refreshArticles()}
            disabled={articlesLoading || !isOnline}
            className="shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${articlesLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {eligibility.nextTier && (
          <div className="space-y-3 pt-2 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between text-xs gap-2">
              <span className="text-[#374151] font-medium">
                Progress to {eligibility.nextTierLabel}
              </span>
              <span className="font-mono tabular-nums text-[#6B7280]">
                {eligibility.progressPercent}%
              </span>
            </div>
            <ProgressBar value={eligibility.progressPercent} max={100} heightClass="h-1.5" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {eligibility.checksForNextTier.map((check) => (
                <div
                  key={check.id}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                    check.met
                      ? 'border-[#A7F3D0] bg-[#ECFDF5]/60 text-[#065F46]'
                      : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#374151]'
                  }`}
                >
                  {check.met ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#059669]" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 shrink-0 text-[#9CA3AF]" />
                  )}
                  <span className="min-w-0 flex-1 truncate">{check.label}</span>
                  {typeof check.current === 'number' && typeof check.required === 'number' && (
                    <span className="font-mono text-[11px] tabular-nums shrink-0 opacity-80">
                      {Math.min(check.current, check.required)}/{check.required}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#6B7280]">{eligibilityRules.policyNote}</p>
            {onNavigate && eligibility.effectiveTier === 0 && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => onNavigate('habits')}>
                  Complete a Habit
                </Button>
                <Button size="sm" variant="outline" onClick={() => onNavigate('goals')}>
                  Open Goals
                </Button>
              </div>
            )}
          </div>
        )}
      </Surface>

      {/* Honest Offline / Schema Setup Banner */}
      {!isOnline && (
        <Surface subtle className="p-4 flex items-start gap-3">
          <WifiOff className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#111111]">Offline mode</p>
            <p className="text-xs text-[#6B7280]">
              Reconnect to fetch the latest online Aetheria Chronicle articles. Your Map, Kingdoms,
              Codex, and Market remain playable offline.
            </p>
          </div>
        </Surface>
      )}

      {isOnline && !connection.schemaReady && (
        <Surface subtle className="p-4 space-y-1.5 border-[#FDE68A] bg-[#FFFBEB]">
          <p className="text-xs font-semibold text-[#92400E]">Online News Pending Setup</p>
          <p className="text-xs text-[#78350F] leading-relaxed break-words">
            Connected to Supabase project, but the SQL migration (
            <span className="font-mono break-all">
              supabase/migrations/20270101000000_oyl_initial_schema.sql
            </span>
            ) has not been pushed yet. Once applied, live articles, announcements, and
            server-enforced eligibility tiers load here automatically.
          </p>
        </Surface>
      )}

      {articlesError && (
        <Surface className="p-4 border-[#F3C6C8] bg-[#FCEEEF] text-xs text-[#7F1D1D]">
          Could not load news: {articlesError}
        </Surface>
      )}

      {/* Featured Announcement */}
      {featuredArticle && (
        <button
          type="button"
          onClick={() => handleOpenArticle(featuredArticle)}
          className="w-full text-left rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white hover:border-[#D1D5DB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
        >
          {sanitizeSafeUrl(featuredArticle.cover_image_url) && (
            <div className="aspect-[16/8] sm:aspect-[16/6] w-full overflow-hidden bg-[#111111]">
              <img
                src={sanitizeSafeUrl(featuredArticle.cover_image_url) ?? ''}
                alt={featuredArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="p-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-md bg-[#FCEEEF] px-2 py-0.5 font-semibold text-[#C92F3A]">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
              {featuredArticle.is_pinned && (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#F3F4F6] px-2 py-0.5 font-medium text-[#374151]">
                  <Pin className="w-3 h-3" />
                  Pinned
                </span>
              )}
              <span className="text-[#6B7280]">
                {categoryLabelMap.get(featuredArticle.category_slug) ?? featuredArticle.category_slug}
              </span>
              {!readArticleIds.has(featuredArticle.id) && (
                <span className="h-2 w-2 rounded-full bg-[#E5484D]" aria-label="Unread" />
              )}
            </div>
            <h3 className="text-lg font-semibold text-[#111111] leading-snug">
              {featuredArticle.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              {featuredArticle.summary}
            </p>
            <p className="text-[11px] font-mono text-[#6B7280]">
              {featuredArticle.attribution} · Tier {featuredArticle.min_tier} ({TIER_LABEL[featuredArticle.min_tier]})
              {featuredArticle.published_at
                ? ` · ${featuredArticle.published_at.slice(0, 10)}`
                : ''}
            </p>
          </div>
        </button>
      )}

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {categoryTabs.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`shrink-0 min-h-[38px] px-3 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat.slug
                ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Articles List */}
      {filteredArticles.length === 0 ? (
        <Surface subtle className="p-6 text-center space-y-2">
          <BookOpen className="w-6 h-6 text-[#9CA3AF] mx-auto" />
          <p className="text-sm font-medium text-[#111111]">
            {connection.schemaReady
              ? 'No published articles in this category yet'
              : 'Waiting for Supabase migration'}
          </p>
          <p className="text-xs text-[#6B7280] max-w-sm mx-auto">
            {connection.schemaReady
              ? 'Administrators can publish World News, Kingdom dispatches, and Announcements from the Admin Panel. Higher tiers unlock additional chronicles.'
              : 'Push the SQL migration in supabase/migrations/ to load Aetheria News articles.'}
          </p>
        </Surface>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredArticles.map((article) => {
            const isRead = readArticleIds.has(article.id);
            const safeCover = sanitizeSafeUrl(article.cover_image_url);
            return (
              <button
                key={article.id}
                type="button"
                onClick={() => handleOpenArticle(article)}
                className="text-left rounded-xl border border-[#E5E7EB] bg-white p-4 flex flex-col gap-2.5 hover:border-[#D1D5DB] transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
              >
                {safeCover && (
                  <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-[#F3F4F6]">
                    <img
                      src={safeCover}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#6B7280] min-w-0 truncate">
                    {article.is_announcement && <Bell className="w-3 h-3 text-[#C92F3A] shrink-0" />}
                    {article.is_pinned && <Pin className="w-3 h-3 text-[#374151] shrink-0" />}
                    <span className="truncate">
                      {categoryLabelMap.get(article.category_slug) ?? article.category_slug}
                    </span>
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[10px]">
                    {isRead ? (
                      <>
                        <Check className="w-3 h-3 text-[#059669]" />
                        <span className="text-[#6B7280]">Read</span>
                      </>
                    ) : (
                      <>
                        <span className="h-2 w-2 rounded-full bg-[#E5484D]" />
                        <span className="text-[#C92F3A] font-semibold">New</span>
                      </>
                    )}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#111111] leading-snug break-words">
                  {article.title}
                </h3>
                <p className="text-xs text-[#4B5563] line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
                <div className="mt-auto pt-2 border-t border-[#F3F4F6] flex items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                  <span className="truncate">{article.attribution}</span>
                  <span className="font-mono shrink-0">
                    {article.published_at ? article.published_at.slice(0, 10) : 'Draft'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Article Reader Modal */}
      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? 'Article'}
      >
        {activeArticle && (
          <div className="space-y-4">
            {sanitizeSafeUrl(activeArticle.cover_image_url) && (
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#111111]">
                <img
                  src={sanitizeSafeUrl(activeArticle.cover_image_url) ?? ''}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
              <span className="rounded-md bg-[#FCEEEF] px-2 py-0.5 font-medium text-[#C92F3A]">
                {categoryLabelMap.get(activeArticle.category_slug) ?? activeArticle.category_slug}
              </span>
              <span>{activeArticle.attribution}</span>
              <span>· Tier {activeArticle.min_tier} ({TIER_LABEL[activeArticle.min_tier]})</span>
              {activeArticle.published_at && (
                <span className="font-mono">· {activeArticle.published_at.slice(0, 10)}</span>
              )}
            </div>
            <p className="text-sm font-medium text-[#111111] leading-relaxed">
              {activeArticle.summary}
            </p>
            <div className="space-y-3 border-t border-[#E5E7EB] pt-3">
              {activeArticle.body.split(/\n{2,}/).map((para, idx) => (
                <p key={idx} className="text-sm text-[#374151] leading-relaxed whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>

            {reportStatus && (
              <p className="text-xs text-[#047857] font-medium" role="status">
                {reportStatus}
              </p>
            )}

            <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
              {user ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setReportOpen((v) => !v)}
                >
                  <Flag className="w-3.5 h-3.5" />
                  Report Issue
                </Button>
              ) : (
                <span className="text-[11px] text-[#6B7280]">
                  Sign in to sync read state across devices.
                </span>
              )}
              <Button size="sm" onClick={() => setActiveArticle(null)}>
                Close
              </Button>
            </div>

            {reportOpen && (
              <form onSubmit={handleSubmitReport} className="space-y-2.5 pt-2">
                <Textarea
                  rows={3}
                  placeholder="Describe the issue with this article or announcement..."
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setReportOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm">
                    Submit Report
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
