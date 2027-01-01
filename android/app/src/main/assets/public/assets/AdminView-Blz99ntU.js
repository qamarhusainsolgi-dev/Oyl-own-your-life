import { A as getSupabaseClient, At as PageContainer, D as ROLE_LABEL, E as useOnline, Ft as Surface, Gt as Sparkles, It as Textarea, Jt as ShieldCheck, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, O as TIER_LABEL, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, jt as ProgressBar, k as sanitizeSafeUrl, kt as Modal, ln as require_react, sn as createLucideIcon, un as __toESM } from "./index-CJ8W4-bJ.js";
import { n as CircleCheck, t as RefreshCw } from "./refresh-cw-DY3lCLX-.js";
import { t as Lock } from "./lock-Dn-x95tm.js";
import { t as Pin } from "./pin-BwSATrkx.js";
import { t as Search } from "./search-DSZGfynm.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FilePlus2 = createLucideIcon("file-plus-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M3 15h6",
		key: "4e2qda"
	}],
	["path", {
		d: "M6 12v6",
		key: "1u72j0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PenLine = createLucideIcon("pen-line", [["path", {
	d: "M13 21h8",
	key: "1jsn5i"
}], ["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
// src/views/AdminView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_CATEGORIES = [
	{
		slug: "world-news",
		label: "World News"
	},
	{
		slug: "kingdom-news",
		label: "Kingdom News"
	},
	{
		slug: "academy-updates",
		label: "Academy Updates"
	},
	{
		slug: "guild-announcements",
		label: "Guild Announcements"
	},
	{
		slug: "special-events",
		label: "Special Events"
	},
	{
		slug: "lore-discoveries",
		label: "Lore & Discoveries"
	},
	{
		slug: "system-announcements",
		label: "System Announcements"
	}
];
var AdminView = () => {
	const { user, role, isStaff, isAdmin, connection, featureFlags, eligibilityRules, refreshPublicConfig, refreshArticles } = useOnline();
	const [tab, setTab] = import_react.useState("overview");
	const [busy, setBusy] = import_react.useState(false);
	const [notice, setNotice] = import_react.useState(null);
	const [stats, setStats] = import_react.useState(null);
	const [users, setUsers] = import_react.useState([]);
	const [userSearch, setUserSearch] = import_react.useState("");
	const [allArticles, setAllArticles] = import_react.useState([]);
	const [reports, setReports] = import_react.useState([]);
	const [auditLogs, setAuditLogs] = import_react.useState([]);
	const [rulesDraft, setRulesDraft] = import_react.useState(eligibilityRules);
	const [editorOpen, setEditorOpen] = import_react.useState(false);
	const [editingId, setEditingId] = import_react.useState(null);
	const [artTitle, setArtTitle] = import_react.useState("");
	const [artSlug, setArtSlug] = import_react.useState("");
	const [artSummary, setArtSummary] = import_react.useState("");
	const [artBody, setArtBody] = import_react.useState("");
	const [artCover, setArtCover] = import_react.useState("");
	const [artCategory, setArtCategory] = import_react.useState("world-news");
	const [artAttribution, setArtAttribution] = import_react.useState("Aetheria Chronicle");
	const [artMinTier, setArtMinTier] = import_react.useState(0);
	const [artStatus, setArtStatus] = import_react.useState("draft");
	const [artScheduled, setArtScheduled] = import_react.useState("");
	const [artFeatured, setArtFeatured] = import_react.useState(false);
	const [artPinned, setArtPinned] = import_react.useState(false);
	const [artAnnouncement, setArtAnnouncement] = import_react.useState(false);
	import_react.useEffect(() => {
		setRulesDraft(eligibilityRules);
	}, [eligibilityRules]);
	const showNotice = (ok, text) => {
		setNotice({
			ok,
			text
		});
	};
	const logAction = import_react.useCallback(async (action, targetType, targetId, details = {}) => {
		const client = getSupabaseClient();
		if (!client) return;
		try {
			await client.rpc("log_admin_action", {
				p_action: action,
				p_target_type: targetType,
				p_target_id: targetId,
				p_details: details
			});
		} catch {}
	}, []);
	const loadAdminData = import_react.useCallback(async () => {
		const client = getSupabaseClient();
		if (!client || !user || !isStaff || !connection.schemaReady) return;
		setBusy(true);
		try {
			const [statsRes, usersRes, articlesRes, reportsRes, logsRes] = await Promise.all([
				client.rpc("get_admin_dashboard_stats"),
				client.from("profiles").select("id, username, display_name, avatar_url, role, account_status, online_features_enabled, xp, level, habits_completed, goals_completed, activity_days, onboarding_completed, email_verified, eligibility_tier, eligibility_grandfathered_tier, eligibility_updated_at, created_at, updated_at").order("updated_at", { ascending: false }).limit(100),
				client.from("aetheria_articles").select("*").order("updated_at", { ascending: false }).limit(100),
				client.from("moderation_reports").select("*").order("created_at", { ascending: false }).limit(100),
				isAdmin ? client.from("admin_audit_logs").select("*").order("created_at", { ascending: false }).limit(60) : Promise.resolve({
					data: [],
					error: null
				})
			]);
			if (!statsRes.error && statsRes.data) setStats(statsRes.data);
			if (!usersRes.error && Array.isArray(usersRes.data)) setUsers(usersRes.data);
			if (!articlesRes.error && Array.isArray(articlesRes.data)) setAllArticles(articlesRes.data);
			if (!reportsRes.error && Array.isArray(reportsRes.data)) setReports(reportsRes.data);
			if (!logsRes.error && Array.isArray(logsRes.data)) setAuditLogs(logsRes.data);
		} catch (err) {
			showNotice(false, err instanceof Error ? err.message : "Failed to load admin data.");
		} finally {
			setBusy(false);
		}
	}, [
		connection.schemaReady,
		isAdmin,
		isStaff,
		user
	]);
	import_react.useEffect(() => {
		loadAdminData();
	}, [loadAdminData]);
	const filteredUsers = import_react.useMemo(() => {
		const q = userSearch.trim().toLowerCase();
		if (!q) return users;
		return users.filter((u) => u.display_name.toLowerCase().includes(q) || (u.username ?? "").toLowerCase().includes(q) || u.role.toLowerCase().includes(q));
	}, [userSearch, users]);
	if (!user || !isStaff) return /* @__PURE__ */ import_jsx_runtime.jsx(PageContainer, {
		className: "space-y-6",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
			className: "p-8 text-center space-y-3 max-w-lg mx-auto",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex h-12 w-12 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A] mx-auto",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-6 h-6" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-xl font-semibold text-[#111111]",
					children: "Administrator Access Required"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-[#6B7280] leading-relaxed",
					children: "This console is restricted to verified Moderator, Admin, and Super Admin accounts. Access is enforced server-side by Supabase Row Level Security policies."
				}),
				!user && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-[#6B7280]",
					children: "Sign in under Profile → Account & Cloud Sync with an authorized staff account."
				})
			]
		})
	});
	if (!connection.schemaReady) return /* @__PURE__ */ import_jsx_runtime.jsxs(PageContainer, {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
			as: "h1",
			title: "Admin Panel",
			subtitle: "Waiting for Supabase database schema."
		}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
			className: "p-6 border-[#FDE68A] bg-[#FFFBEB] space-y-2",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm font-semibold text-[#92400E]",
				children: "Migration Required"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#78350F] leading-relaxed",
				children: "Push `supabase/migrations/20270101000000_oyl_initial_schema.sql` to your Supabase project to activate admin KPIs, user management, Aetheria publishing, eligibility rules, and feature flags."
			})]
		})]
	});
	const handleUpdateUser = async (target, patch, actionLabel) => {
		const client = getSupabaseClient();
		if (!client) return;
		setBusy(true);
		try {
			const { error } = await client.from("profiles").update(patch).eq("id", target.id);
			if (error) {
				showNotice(false, error.message);
				return;
			}
			await logAction(actionLabel, "profile", target.id, patch);
			showNotice(true, `Updated ${target.display_name}.`);
			await loadAdminData();
		} finally {
			setBusy(false);
		}
	};
	const openNewArticle = () => {
		setEditingId(null);
		setArtTitle("");
		setArtSlug("");
		setArtSummary("");
		setArtBody("");
		setArtCover("");
		setArtCategory("world-news");
		setArtAttribution("Aetheria Chronicle");
		setArtMinTier(0);
		setArtStatus("draft");
		setArtScheduled("");
		setArtFeatured(false);
		setArtPinned(false);
		setArtAnnouncement(false);
		setEditorOpen(true);
	};
	const openEditArticle = (article) => {
		setEditingId(article.id);
		setArtTitle(article.title);
		setArtSlug(article.slug);
		setArtSummary(article.summary);
		setArtBody(article.body);
		setArtCover(article.cover_image_url ?? "");
		setArtCategory(article.category_slug);
		setArtAttribution(article.attribution);
		setArtMinTier(article.min_tier);
		setArtStatus(article.status);
		setArtScheduled(article.scheduled_for ? article.scheduled_for.slice(0, 16) : "");
		setArtFeatured(article.is_featured);
		setArtPinned(article.is_pinned);
		setArtAnnouncement(article.is_announcement);
		setEditorOpen(true);
	};
	const handleSaveArticle = async (e) => {
		e.preventDefault();
		const client = getSupabaseClient();
		if (!client) return;
		const cleanSlug = (artSlug.trim() || artTitle).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120);
		const safeCover = artCover.trim() ? sanitizeSafeUrl(artCover.trim()) : null;
		if (artCover.trim() && !safeCover) {
			showNotice(false, "Cover image must be an https:// URL or local /assets/ path.");
			return;
		}
		const payload = {
			title: artTitle.trim().slice(0, 160),
			slug: cleanSlug,
			summary: artSummary.trim().slice(0, 400),
			body: artBody.trim().slice(0, 2e4),
			cover_image_url: safeCover,
			category_slug: artCategory,
			attribution: artAttribution.trim().slice(0, 80) || "Aetheria Chronicle",
			min_tier: artMinTier,
			status: artStatus,
			published_at: artStatus === "published" ? (/* @__PURE__ */ new Date()).toISOString() : null,
			scheduled_for: artStatus === "scheduled" && artScheduled ? new Date(artScheduled).toISOString() : null,
			is_featured: artFeatured,
			is_pinned: artPinned,
			is_announcement: artAnnouncement,
			author_id: user.id,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		setBusy(true);
		try {
			const { error } = editingId ? await client.from("aetheria_articles").update(payload).eq("id", editingId) : await client.from("aetheria_articles").insert(payload);
			if (error) {
				showNotice(false, error.message);
				return;
			}
			await logAction(editingId ? "article_updated" : "article_created", "aetheria_article", editingId ?? cleanSlug, {
				status: artStatus,
				min_tier: artMinTier
			});
			setEditorOpen(false);
			showNotice(true, `Article saved (${artStatus}).`);
			await Promise.all([loadAdminData(), refreshArticles()]);
		} finally {
			setBusy(false);
		}
	};
	const handleDeleteArticle = async (article) => {
		const client = getSupabaseClient();
		if (!client) return;
		setBusy(true);
		try {
			const { error } = await client.from("aetheria_articles").delete().eq("id", article.id);
			if (error) {
				showNotice(false, error.message);
				return;
			}
			await logAction("article_deleted", "aetheria_article", article.id, { title: article.title });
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
			const { error } = await client.from("eligibility_rules").update({
				grandfather_existing_users: rulesDraft.grandfatherExistingUsers,
				policy_note: rulesDraft.policyNote.trim(),
				tiers: rulesDraft.tiers,
				updated_by: user.id,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("id", "default");
			if (error) {
				showNotice(false, error.message);
				return;
			}
			await logAction("eligibility_rules_updated", "eligibility_rules", "default", { grandfather: rulesDraft.grandfatherExistingUsers });
			await Promise.all([refreshPublicConfig(), loadAdminData()]);
			showNotice(true, "Eligibility rules saved and logged.");
		} finally {
			setBusy(false);
		}
	};
	const handleUpdateFlag = async (flag, patch) => {
		const client = getSupabaseClient();
		if (!client) return;
		setBusy(true);
		try {
			const { error } = await client.from("feature_flags").update({
				...patch,
				updated_by: user.id,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("key", flag.key);
			if (error) {
				showNotice(false, error.message);
				return;
			}
			await logAction("feature_flag_updated", "feature_flag", flag.key, patch);
			await Promise.all([refreshPublicConfig(), loadAdminData()]);
			showNotice(true, `Updated flag “${flag.label}”.`);
		} finally {
			setBusy(false);
		}
	};
	const handleResolveReport = async (report, status) => {
		const client = getSupabaseClient();
		if (!client) return;
		setBusy(true);
		try {
			const { error } = await client.from("moderation_reports").update({
				status,
				reviewed_by: user.id,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("id", report.id);
			if (error) {
				showNotice(false, error.message);
				return;
			}
			await logAction(`report_${status}`, "moderation_report", report.id);
			showNotice(true, `Report marked ${status}.`);
			await loadAdminData();
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(PageContainer, {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Admin Console",
				subtitle: `Signed in as ${ROLE_LABEL[role]} · Server-enforced permissions & audit logging.`,
				action: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => void loadAdminData(),
					disabled: busy,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: `w-3.5 h-3.5 ${busy ? "animate-spin" : ""}` }), "Refresh"]
				})
			}),
			notice && /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
				className: `px-4 py-3 text-xs font-medium ${notice.ok ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]" : "border-[#F3C6C8] bg-[#FCEEEF] text-[#7F1D1D]"}`,
				children: notice.text
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "overflow-x-auto pb-1 -mx-1 px-1",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
					ariaLabel: "Admin sections",
					value: tab,
					onChange: setTab,
					items: [
						{
							id: "overview",
							label: "Overview"
						},
						{
							id: "users",
							label: "Users"
						},
						{
							id: "news",
							label: "Aetheria"
						},
						{
							id: "eligibility",
							label: "Eligibility"
						},
						{
							id: "flags",
							label: "Flags"
						},
						{
							id: "logs",
							label: "Logs"
						}
					]
				})
			}),
			tab === "overview" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
						children: [
							{
								label: "Total Users",
								value: stats?.total_users ?? 0
							},
							{
								label: "Active (7d)",
								value: stats?.active_users_7d ?? 0
							},
							{
								label: "New (7d)",
								value: stats?.new_users_7d ?? 0
							},
							{
								label: "Pending Reports",
								value: stats?.pending_reports ?? 0
							},
							{
								label: "Published News",
								value: stats?.published_articles ?? 0
							},
							{
								label: "Drafts / Sched.",
								value: stats?.draft_articles ?? 0
							},
							{
								label: "Suspended",
								value: stats?.suspended_users ?? 0
							},
							{
								label: "Flags Enabled",
								value: `${stats?.enabled_flags ?? 0}/${stats?.total_flags ?? 0}`
							}
						].map((kpi) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#6B7280]",
								children: kpi.label
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-mono text-2xl font-semibold tabular-nums text-[#111111]",
								children: kpi.value
							})]
						}, kpi.label))
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-semibold text-[#111111]",
							children: "Aetheria Eligibility Distribution"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-2.5",
							children: [
								0,
								1,
								2,
								3
							].map((tier) => {
								const count = tier === 0 ? stats?.tier_0 ?? 0 : tier === 1 ? stats?.tier_1 ?? 0 : tier === 2 ? stats?.tier_2 ?? 0 : stats?.tier_3 ?? 0;
								const total = Math.max(1, stats?.total_users ?? 1);
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[#374151]",
											children: [
												"Tier ",
												tier,
												" · ",
												TIER_LABEL[tier]
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-mono tabular-nums text-[#6B7280]",
											children: count
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
										value: count,
										max: total,
										heightClass: "h-1.5"
									})]
								}, tier);
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						subtle: true,
						className: "p-4 flex items-start gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-5 h-5 text-[#047857] shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5 text-xs text-[#374151]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-semibold text-[#111111]",
								children: "Privacy boundary active"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Administrators can manage roles, access flags, and public content only. Private user journal entries, notes, and cloud backups are strictly isolated to each user." })]
						})]
					})
				]
			}),
			tab === "users" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
						className: "pl-9",
						placeholder: "Search display name, username, or role...",
						value: userSearch,
						onChange: (e) => setUserSearch(e.target.value)
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-3",
					children: filteredUsers.map((u) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-start justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0 space-y-0.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-sm font-semibold text-[#111111] truncate",
									children: [
										u.display_name,
										" ",
										u.username ? `(@${u.username})` : ""
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono text-[#6B7280]",
									children: [
										"Lv. ",
										u.level,
										" · ",
										u.xp.toLocaleString(),
										" XP · Tier",
										" ",
										Math.max(u.eligibility_tier, u.eligibility_grandfathered_tier)
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-medium text-[#374151]",
									children: ROLE_LABEL[u.role]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `rounded-md px-2 py-0.5 text-[11px] font-medium ${u.account_status === "active" ? "bg-[#ECFDF5] text-[#047857]" : "bg-[#FCEEEF] text-[#C92F3A]"}`,
									children: u.account_status
								})]
							})]
						}), isAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-2 border-t border-[#F3F4F6] flex flex-col sm:flex-row sm:items-center gap-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-full sm:w-44",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										"aria-label": `Role for ${u.display_name}`,
										value: u.role,
										onChange: (e) => void handleUpdateUser(u, { role: e.target.value }, "user_role_changed"),
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "user",
												children: "User"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "moderator",
												children: "Moderator"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "admin",
												children: "Admin"
											}),
											role === "super_admin" && /* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "super_admin",
												children: "Super Admin"
											})
										]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void handleUpdateUser(u, { account_status: u.account_status === "active" ? "suspended" : "active" }, u.account_status === "active" ? "user_suspended" : "user_reactivated"),
									children: u.account_status === "active" ? "Suspend" : "Reactivate"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void handleUpdateUser(u, { online_features_enabled: !u.online_features_enabled }, "user_online_access_toggled"),
									children: u.online_features_enabled ? "Pause Online" : "Enable Online"
								})
							]
						})]
					}, u.id))
				})]
			}),
			tab === "news" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [isAdmin && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex justify-end",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						size: "sm",
						onClick: openNewArticle,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(FilePlus2, { className: "w-4 h-4" }), "New Article"]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-3",
					children: allArticles.map((art) => /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "p-4 space-y-2.5",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-start justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0 flex-1 space-y-0.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center gap-1.5 text-[11px]",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `rounded-md px-2 py-0.5 font-medium capitalize ${art.status === "published" ? "bg-[#ECFDF5] text-[#047857]" : art.status === "scheduled" ? "bg-[#EFF6FF] text-[#1D4ED8]" : "bg-[#F3F4F6] text-[#4B5563]"}`,
												children: art.status
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "font-mono text-[#6B7280]",
												children: [
													"Tier ",
													art.min_tier,
													"+"
												]
											}),
											art.is_featured && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1 text-[#C92F3A]",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3 h-3" }), "Featured"]
											}),
											art.is_pinned && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1 text-[#374151]",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pin, { className: "w-3 h-3" }), "Pinned"]
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-sm font-semibold text-[#111111] break-words",
										children: art.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] line-clamp-2",
										children: art.summary
									})
								]
							}), isAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => openEditArticle(art),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "w-3.5 h-3.5" }), "Edit"]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "danger",
									onClick: () => void handleDeleteArticle(art),
									"aria-label": `Delete ${art.title}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})]
						})
					}, art.id))
				})]
			}),
			tab === "eligibility" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "flex items-start justify-between gap-3 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111]",
									children: "Grandfather existing unlocked users"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280]",
									children: "Prevents revoking access if you raise thresholds later."
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "checkbox",
								checked: rulesDraft.grandfatherExistingUsers,
								disabled: !isAdmin,
								onChange: (e) => setRulesDraft((prev) => ({
									...prev,
									grandfatherExistingUsers: e.target.checked
								})),
								className: "h-5 w-5 accent-[#E5484D] mt-0.5"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							htmlFor: "elig-policy-note",
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Policy explanation shown to users"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							id: "elig-policy-note",
							disabled: !isAdmin,
							value: rulesDraft.policyNote,
							onChange: (e) => setRulesDraft((prev) => ({
								...prev,
								policyNote: e.target.value
							}))
						})] })]
					}),
					rulesDraft.tiers.map((tierRule, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-5 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: [
									"Tier ",
									tierRule.tier,
									" — ",
									tierRule.name
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: tierRule.description
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
								children: [
									["minAccountAgeDays", "Min age (days)"],
									["minLevel", "Min level"],
									["minXp", "Min XP"],
									["minHabitsCompleted", "Habits done"],
									["minGoalsCompleted", "Goals done"],
									["minActivityDays", "Active days"]
								].map(([field, label]) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-[11px] text-[#6B7280] mb-1",
									children: label
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: field === "minLevel" ? 1 : 0,
									disabled: !isAdmin,
									value: tierRule[field],
									onChange: (e) => {
										const val = Math.max(field === "minLevel" ? 1 : 0, Number(e.target.value) || 0);
										setRulesDraft((prev) => ({
											...prev,
											tiers: prev.tiers.map((t, i) => i === idx ? {
												...t,
												[field]: val
											} : t)
										}));
									},
									className: "font-mono tabular-nums"
								})] }, field))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap gap-4 pt-1 text-xs text-[#374151]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										disabled: !isAdmin,
										checked: tierRule.requireOnboarding,
										onChange: (e) => setRulesDraft((prev) => ({
											...prev,
											tiers: prev.tiers.map((t, i) => i === idx ? {
												...t,
												requireOnboarding: e.target.checked
											} : t)
										})),
										className: "accent-[#E5484D]"
									}), "Require onboarding"]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										disabled: !isAdmin,
										checked: tierRule.requireVerifiedEmail,
										onChange: (e) => setRulesDraft((prev) => ({
											...prev,
											tiers: prev.tiers.map((t, i) => i === idx ? {
												...t,
												requireVerifiedEmail: e.target.checked
											} : t)
										})),
										className: "accent-[#E5484D]"
									}), "Require verified email"]
								})]
							})
						]
					}, tierRule.tier)),
					isAdmin && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						onClick: () => void handleSaveEligibility(),
						disabled: busy,
						children: "Save Eligibility Rules"
					})
				]
			}),
			tab === "flags" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-3",
				children: featureFlags.map((flag) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-4 space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0 space-y-0.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111]",
									children: flag.label
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280]",
									children: flag.description
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[10px] font-mono text-[#9CA3AF]",
									children: flag.key
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							role: "switch",
							disabled: !isAdmin || busy,
							"aria-checked": flag.enabled,
							"aria-label": `Toggle ${flag.label}`,
							onClick: () => void handleUpdateFlag(flag, { enabled: !flag.enabled }),
							className: `relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${flag.enabled ? "border-[#E5484D] bg-[#E5484D]" : "border-[#D1D5DB] bg-[#E5E7EB]"} ${!isAdmin ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${flag.enabled ? "translate-x-6" : "translate-x-0.5"}` })
						})]
					}), isAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#F3F4F6]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-[11px] text-[#6B7280] mb-1",
							children: "Min Role"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: flag.min_role,
							onChange: (e) => void handleUpdateFlag(flag, { min_role: e.target.value }),
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "user",
									children: "User"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "moderator",
									children: "Moderator"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "admin",
									children: "Admin"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "super_admin",
									children: "Super Admin"
								})
							]
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-[11px] text-[#6B7280] mb-1",
							children: "Min Aetheria Tier"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: String(flag.min_eligibility_tier),
							onChange: (e) => void handleUpdateFlag(flag, { min_eligibility_tier: Number(e.target.value) }),
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "0",
									children: "Tier 0 (All)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "1",
									children: "Tier 1 (Initiate)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "2",
									children: "Tier 2 (Member)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "3",
									children: "Tier 3 (Established)"
								})
							]
						})] })]
					})]
				}, flag.key))
			}),
			tab === "logs" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-sm font-semibold text-[#111111]",
						children: [
							"Moderation Reports (",
							reports.length,
							")"
						]
					}), reports.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						subtle: true,
						className: "p-4 text-xs text-[#6B7280]",
						children: "No moderation reports submitted."
					}) : reports.map((rep) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1.5 font-medium text-[#111111]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "w-3.5 h-3.5 text-[#C92F3A]" }),
										rep.target_type,
										" · ",
										rep.target_id
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] capitalize text-[#374151]",
									children: rep.status
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#4B5563]",
								children: rep.reason
							}),
							rep.status === "pending" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex gap-2 pt-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									size: "sm",
									onClick: () => void handleResolveReport(rep, "resolved"),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5" }), "Resolve"]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void handleResolveReport(rep, "dismissed"),
									children: "Dismiss"
								})]
							})
						]
					}, rep.id))]
				}), isAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-sm font-semibold text-[#111111]",
						children: [
							"Admin Activity Log (",
							auditLogs.length,
							")"
						]
					}), auditLogs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						subtle: true,
						className: "p-4 text-xs text-[#6B7280]",
						children: "No administrative actions recorded yet."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: auditLogs.map((log) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-4 py-3 text-xs space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono font-semibold text-[#111111]",
									children: log.action
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-[10px] text-[#6B7280]",
									children: log.created_at.slice(0, 16).replace("T", " ")
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[#6B7280]",
								children: [
									log.actor_role ?? "staff",
									" → ",
									log.target_type,
									log.target_id ? ` (${log.target_id})` : ""
								]
							})]
						}, log.id))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: editorOpen,
				onClose: () => setEditorOpen(false),
				title: editingId ? "Edit Aetheria Article" : "New Aetheria Article",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveArticle,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Title"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							minLength: 3,
							maxLength: 160,
							value: artTitle,
							onChange: (e) => setArtTitle(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Category"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Select, {
								value: artCategory,
								onChange: (e) => setArtCategory(e.target.value),
								children: DEFAULT_CATEGORIES.map((c) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: c.slug,
									children: c.label
								}, c.slug))
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Status"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: artStatus,
								onChange: (e) => setArtStatus(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "draft",
										children: "Draft"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "scheduled",
										children: "Scheduled"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "published",
										children: "Published"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "archived",
										children: "Archived"
									})
								]
							})] })]
						}),
						artStatus === "scheduled" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Publish date/time"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "datetime-local",
							value: artScheduled,
							onChange: (e) => setArtScheduled(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Min Aetheria Tier"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: String(artMinTier),
								onChange: (e) => setArtMinTier(Number(e.target.value)),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "0",
										children: "Tier 0 (Locked Preview / Public)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "1",
										children: "Tier 1 (Initiate)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "2",
										children: "Tier 2 (Member)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "3",
										children: "Tier 3 (Established Member)"
									})
								]
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Attribution"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								maxLength: 80,
								value: artAttribution,
								onChange: (e) => setArtAttribution(e.target.value)
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Cover image URL (optional, https:// or /assets/)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							value: artCover,
							onChange: (e) => setArtCover(e.target.value),
							placeholder: "/src/assets/images/oyl_greywatch_banner.jpg"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Summary"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							required: true,
							minLength: 5,
							maxLength: 400,
							rows: 2,
							value: artSummary,
							onChange: (e) => setArtSummary(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Full Article Body"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							required: true,
							minLength: 10,
							rows: 5,
							value: artBody,
							onChange: (e) => setArtBody(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-4 text-xs text-[#374151]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: artFeatured,
										onChange: (e) => setArtFeatured(e.target.checked),
										className: "accent-[#E5484D]"
									}), "Featured"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: artPinned,
										onChange: (e) => setArtPinned(e.target.checked),
										className: "accent-[#E5484D]"
									}), "Pinned"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: artAnnouncement,
										onChange: (e) => setArtAnnouncement(e.target.checked),
										className: "accent-[#E5484D]"
									}), "Announcement"]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "outline",
								onClick: () => setEditorOpen(false),
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								disabled: busy,
								children: "Save Article"
							})]
						})
					]
				})
			})
		]
	});
};
export { AdminView };
