import { At as PageContainer, Bt as WifiOff, C as AETHERIA_KINGDOMS, E as useOnline, Ft as Surface, Gt as Sparkles, It as Textarea, Lt as require_jsx_runtime, N as playHabitCompleteChime, Nt as SegmentedTabs, O as TIER_LABEL, Q as triggerLightHaptic, Qt as Flag, S as AETHERIA_CODEX, T as GREYWATCH_MARCH_NODES, Tt as Button, _ as isCodexUnlocked, b as purchaseMarketItem, c as claimDailyAetherContract, d as evaluateDailyAetherContract, dt as getAttributeName, en as Crown, f as formatConcordCurrency, g as getUnlockedCodexCount, h as getTopAlignedKingdom, ht as getTodayDateString, i as MEDIA_ASSETS, in as BookOpen, it as getXpEventLocalDate, j as useEvolve, jt as ProgressBar, k as sanitizeSafeUrl, kt as Modal, l as computeAetherResonance, ln as require_react, m as getKingdomAlignment, nn as Check, on as ArrowRight, p as getEquippedCosmetics, pt as getPastDateString, qt as Shield, s as applyDispatchChoice, sn as createLucideIcon, t as computeConsistencyInsights, tn as Compass, u as equipMarketItem, un as __toESM, v as isNodeUnlocked, w as AETHERIA_MARKET_ITEMS, x as saveAetheriaProgress, y as loadAetheriaProgress } from "./index-CJ8W4-bJ.js";
import { t as Lock } from "./lock-Dn-x95tm.js";
import { t as Bell } from "./bell-BtHb2k_M.js";
import { n as CircleCheck, t as RefreshCw } from "./refresh-cw-DY3lCLX-.js";
import { t as Pin } from "./pin-BwSATrkx.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
// src/components/AetheriaNewsHub.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_CATEGORIES = [
	{
		slug: "all",
		label: "All"
	},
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
		label: "Academy"
	},
	{
		slug: "guild-announcements",
		label: "Guild"
	},
	{
		slug: "special-events",
		label: "Events"
	},
	{
		slug: "lore-discoveries",
		label: "Lore"
	},
	{
		slug: "system-announcements",
		label: "System"
	}
];
var AetheriaNewsHub = ({ onNavigate }) => {
	const { isOnline, connection, user, checkFeature, eligibility, eligibilityRules, categories, articles, articlesLoading, articlesError, readArticleIds, refreshArticles, markArticleRead, submitReport } = useOnline();
	const [selectedCategory, setSelectedCategory] = import_react.useState("all");
	const [activeArticle, setActiveArticle] = import_react.useState(null);
	const [reportOpen, setReportOpen] = import_react.useState(false);
	const [reportReason, setReportReason] = import_react.useState("");
	const [reportStatus, setReportStatus] = import_react.useState(null);
	const newsFlag = checkFeature("aetheria_news");
	const categoryTabs = import_react.useMemo(() => {
		if (categories.length === 0) return FALLBACK_CATEGORIES;
		return [{
			slug: "all",
			label: "All"
		}, ...categories.map((c) => ({
			slug: c.slug,
			label: c.label
		}))];
	}, [categories]);
	const categoryLabelMap = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const c of FALLBACK_CATEGORIES) map.set(c.slug, c.label);
		for (const c of categories) map.set(c.slug, c.label);
		return map;
	}, [categories]);
	const filteredArticles = import_react.useMemo(() => {
		return selectedCategory === "all" ? articles : articles.filter((a) => a.category_slug === selectedCategory);
	}, [articles, selectedCategory]);
	const featuredArticle = import_react.useMemo(() => articles.find((a) => a.is_featured) ?? articles[0] ?? null, [articles]);
	const unreadCount = import_react.useMemo(() => articles.filter((a) => !readArticleIds.has(a.id)).length, [articles, readArticleIds]);
	const handleOpenArticle = (article) => {
		setActiveArticle(article);
		setReportOpen(false);
		setReportReason("");
		setReportStatus(null);
		markArticleRead(article.id);
	};
	const handleSubmitReport = async (e) => {
		e.preventDefault();
		if (!activeArticle) return;
		const res = await submitReport("article", activeArticle.id, reportReason);
		setReportStatus(res.message);
		if (res.ok) {
			setReportReason("");
			setReportOpen(false);
		}
	};
	if (!newsFlag.available) return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
		className: "p-6 text-center space-y-2",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Shield, { className: "w-6 h-6 text-[#6B7280] mx-auto" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm font-semibold text-[#111111]",
				children: "Aetheria News Hub Paused"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#6B7280] max-w-md mx-auto leading-relaxed",
				children: newsFlag.reason
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-5 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1 min-w-0 flex-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C92F3A]",
								children: "Aetheria — The World Beyond Your Journey"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "text-lg font-semibold text-[#111111]",
										children: [
											"Tier ",
											eligibility.effectiveTier,
											" · ",
											eligibility.tierLabel
										]
									}),
									eligibility.grandfathered && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-medium text-[#1D4ED8]",
										children: "Access Preserved"
									}),
									unreadCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "rounded-md bg-[#FCEEEF] px-2 py-0.5 text-[11px] font-mono font-medium text-[#C92F3A]",
										children: [unreadCount, " unread"]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280] leading-relaxed",
								children: eligibility.effectiveTier === 0 ? "Complete the requirements below to unlock Initiate access to Aetheria world news." : eligibility.nextTier ? `Next unlock: Tier ${eligibility.nextTier} (${eligibility.nextTierLabel}).` : "Highest Chronicle clearance achieved."
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => void refreshArticles(),
						disabled: articlesLoading || !isOnline,
						className: "shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: `w-3.5 h-3.5 ${articlesLoading ? "animate-spin" : ""}` }), "Refresh"]
					})]
				}), eligibility.nextTier && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-3 pt-2 border-t border-[#E5E7EB]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between text-xs gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-[#374151] font-medium",
								children: ["Progress to ", eligibility.nextTierLabel]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono tabular-nums text-[#6B7280]",
								children: [eligibility.progressPercent, "%"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
							value: eligibility.progressPercent,
							max: 100,
							heightClass: "h-1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: eligibility.checksForNextTier.map((check) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${check.met ? "border-[#A7F3D0] bg-[#ECFDF5]/60 text-[#065F46]" : "border-[#E5E7EB] bg-[#FAFAFA] text-[#374151]"}`,
								children: [
									check.met ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 shrink-0 text-[#059669]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-3.5 h-3.5 shrink-0 text-[#9CA3AF]" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "min-w-0 flex-1 truncate",
										children: check.label
									}),
									typeof check.current === "number" && typeof check.required === "number" && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-[11px] tabular-nums shrink-0 opacity-80",
										children: [
											Math.min(check.current, check.required),
											"/",
											check.required
										]
									})
								]
							}, check.id))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#6B7280]",
							children: eligibilityRules.policyNote
						}),
						onNavigate && eligibility.effectiveTier === 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								onClick: () => onNavigate("habits"),
								children: "Complete a Habit"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => onNavigate("goals"),
								children: "Open Goals"
							})]
						})
					]
				})]
			}),
			!isOnline && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				subtle: true,
				className: "p-4 flex items-start gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-semibold text-[#111111]",
						children: "Offline mode"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "Reconnect to fetch the latest online Aetheria Chronicle articles. Your Map, Kingdoms, Codex, and Market remain playable offline."
					})]
				})]
			}),
			isOnline && !connection.schemaReady && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				subtle: true,
				className: "p-4 space-y-1.5 border-[#FDE68A] bg-[#FFFBEB]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs font-semibold text-[#92400E]",
					children: "Online News Pending Setup"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs text-[#78350F] leading-relaxed break-words",
					children: [
						"Connected to Supabase project, but the SQL migration (",
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-mono break-all",
							children: "supabase/migrations/20270101000000_oyl_initial_schema.sql"
						}),
						") has not been pushed yet. Once applied, live articles, announcements, and server-enforced eligibility tiers load here automatically."
					]
				})]
			}),
			articlesError && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-4 border-[#F3C6C8] bg-[#FCEEEF] text-xs text-[#7F1D1D]",
				children: ["Could not load news: ", articlesError]
			}),
			featuredArticle && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => handleOpenArticle(featuredArticle),
				className: "w-full text-left rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white hover:border-[#D1D5DB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
				children: [sanitizeSafeUrl(featuredArticle.cover_image_url) && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "aspect-[16/8] sm:aspect-[16/6] w-full overflow-hidden bg-[#111111]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: sanitizeSafeUrl(featuredArticle.cover_image_url) ?? "",
						alt: featuredArticle.title,
						referrerPolicy: "no-referrer",
						className: "w-full h-full object-cover"
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "p-5 space-y-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2 text-[11px]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1 rounded-md bg-[#FCEEEF] px-2 py-0.5 font-semibold text-[#C92F3A]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3 h-3" }), "Featured"]
								}),
								featuredArticle.is_pinned && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1 rounded-md bg-[#F3F4F6] px-2 py-0.5 font-medium text-[#374151]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pin, { className: "w-3 h-3" }), "Pinned"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[#6B7280]",
									children: categoryLabelMap.get(featuredArticle.category_slug) ?? featuredArticle.category_slug
								}),
								!readArticleIds.has(featuredArticle.id) && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "h-2 w-2 rounded-full bg-[#E5484D]",
									"aria-label": "Unread"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-lg font-semibold text-[#111111] leading-snug",
							children: featuredArticle.title
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm text-[#4B5563] leading-relaxed",
							children: featuredArticle.summary
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] font-mono text-[#6B7280]",
							children: [
								featuredArticle.attribution,
								" · Tier ",
								featuredArticle.min_tier,
								" (",
								TIER_LABEL[featuredArticle.min_tier],
								")",
								featuredArticle.published_at ? ` · ${featuredArticle.published_at.slice(0, 10)}` : ""
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1",
				children: categoryTabs.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setSelectedCategory(cat.slug),
					className: `shrink-0 min-h-[38px] px-3 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${selectedCategory === cat.slug ? "border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]"}`,
					children: cat.label
				}, cat.slug))
			}),
			filteredArticles.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				subtle: true,
				className: "p-6 text-center space-y-2",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-6 h-6 text-[#9CA3AF] mx-auto" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-medium text-[#111111]",
						children: connection.schemaReady ? "No published articles in this category yet" : "Waiting for Supabase migration"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280] max-w-sm mx-auto",
						children: connection.schemaReady ? "Administrators can publish World News, Kingdom dispatches, and Announcements from the Admin Panel. Higher tiers unlock additional chronicles." : "Push the SQL migration in supabase/migrations/ to load Aetheria News articles."
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
				children: filteredArticles.map((article) => {
					const isRead = readArticleIds.has(article.id);
					const safeCover = sanitizeSafeUrl(article.cover_image_url);
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => handleOpenArticle(article),
						className: "text-left rounded-xl border border-[#E5E7EB] bg-white p-4 flex flex-col gap-2.5 hover:border-[#D1D5DB] transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
						children: [
							safeCover && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "aspect-[16/9] w-full rounded-lg overflow-hidden bg-[#F3F4F6]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: safeCover,
									alt: article.title,
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 text-[11px]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1.5 text-[#6B7280] min-w-0 truncate",
									children: [
										article.is_announcement && /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-3 h-3 text-[#C92F3A] shrink-0" }),
										article.is_pinned && /* @__PURE__ */ import_jsx_runtime.jsx(Pin, { className: "w-3 h-3 text-[#374151] shrink-0" }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "truncate",
											children: categoryLabelMap.get(article.category_slug) ?? article.category_slug
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "shrink-0 inline-flex items-center gap-1 font-mono text-[10px]",
									children: isRead ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3 text-[#059669]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#6B7280]",
										children: "Read"
									})] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-2 w-2 rounded-full bg-[#E5484D]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#C92F3A] font-semibold",
										children: "New"
									})] })
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm font-semibold text-[#111111] leading-snug break-words",
								children: article.title
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#4B5563] line-clamp-3 leading-relaxed",
								children: article.summary
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-auto pt-2 border-t border-[#F3F4F6] flex items-center justify-between gap-2 text-[11px] text-[#6B7280]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "truncate",
									children: article.attribution
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono shrink-0",
									children: article.published_at ? article.published_at.slice(0, 10) : "Draft"
								})]
							})
						]
					}, article.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(activeArticle),
				onClose: () => setActiveArticle(null),
				title: activeArticle?.title ?? "Article",
				children: activeArticle && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-4",
					children: [
						sanitizeSafeUrl(activeArticle.cover_image_url) && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#111111]",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: sanitizeSafeUrl(activeArticle.cover_image_url) ?? "",
								alt: activeArticle.title,
								referrerPolicy: "no-referrer",
								className: "w-full h-full object-cover"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-[#6B7280]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "rounded-md bg-[#FCEEEF] px-2 py-0.5 font-medium text-[#C92F3A]",
									children: categoryLabelMap.get(activeArticle.category_slug) ?? activeArticle.category_slug
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: activeArticle.attribution }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
									"· Tier ",
									activeArticle.min_tier,
									" (",
									TIER_LABEL[activeArticle.min_tier],
									")"
								] }),
								activeArticle.published_at && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono",
									children: ["· ", activeArticle.published_at.slice(0, 10)]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-medium text-[#111111] leading-relaxed",
							children: activeArticle.summary
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-3 border-t border-[#E5E7EB] pt-3",
							children: activeArticle.body.split(/\n{2,}/).map((para, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#374151] leading-relaxed whitespace-pre-line",
								children: para
							}, idx))
						}),
						reportStatus && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#047857] font-medium",
							role: "status",
							children: reportStatus
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2",
							children: [user ? /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setReportOpen((v) => !v),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "w-3.5 h-3.5" }), "Report Issue"]
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] text-[#6B7280]",
								children: "Sign in to sync read state across devices."
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								onClick: () => setActiveArticle(null),
								children: "Close"
							})]
						}),
						reportOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
							onSubmit: handleSubmitReport,
							className: "space-y-2.5 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 3,
								placeholder: "Describe the issue with this article or announcement...",
								value: reportReason,
								onChange: (e) => setReportReason(e.target.value)
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									onClick: () => setReportOpen(false),
									children: "Cancel"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									type: "submit",
									size: "sm",
									children: "Submit Report"
								})]
							})]
						})
					]
				})
			})
		]
	});
};
// src/views/AetheriaView.tsx
var CODEX_FILTERS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "history",
		label: "History"
	},
	{
		id: "magic",
		label: "Magic"
	},
	{
		id: "kingdoms",
		label: "Kingdoms"
	},
	{
		id: "economy",
		label: "Economy"
	},
	{
		id: "people",
		label: "People"
	}
];
var AetheriaView = ({ onNavigate }) => {
	const { data, totalXp, streak } = useEvolve();
	const [tab, setTab] = import_react.useState("news");
	const [selectedNodeId, setSelectedNodeId] = import_react.useState(GREYWATCH_MARCH_NODES[0].id);
	const [codexFilter, setCodexFilter] = import_react.useState("all");
	const [progress, setProgress] = import_react.useState(() => loadAetheriaProgress());
	const [dispatchFeedback, setDispatchFeedback] = import_react.useState(null);
	const [contractFeedback, setContractFeedback] = import_react.useState(null);
	const [marketFeedback, setMarketFeedback] = import_react.useState(null);
	const mapPalette = import_react.useMemo(() => getEquippedCosmetics(progress), [progress]).mapTheme.mapPalette ?? {
		glowCenter: "#2A303D",
		glowEdge: "#0E1015",
		river: "#3B82F6",
		forest: "#1F3A32",
		beacon: "#FCD34D",
		accentRoad: "#E5484D"
	};
	const activeDaysLast7 = import_react.useMemo(() => {
		let count = 0;
		for (let i = 0; i < 7; i++) {
			const d = getPastDateString(i);
			if (data.habitLogs.some((l) => l.date === d && l.completed) || data.xpEvents.some((e) => getXpEventLocalDate(e) === d && e.amount > 0)) count += 1;
		}
		return count;
	}, [data.habitLogs, data.xpEvents]);
	const fogOpacity = Math.max(.06, (7 - activeDaysLast7) * .08);
	const today = getTodayDateString();
	const completedHabitToday = data.habitLogs.some((l) => l.date === today && l.completed);
	const focusedEffortDoneToday = data.xpEvents.some((e) => getXpEventLocalDate(e) === today && (e.sourceType === "skill" || e.sourceType === "study" || e.sourceType === "workout" || e.sourceType === "mission"));
	const dailyContract = evaluateDailyAetherContract({
		today,
		completedHabitToday,
		focusedEffortDoneToday,
		progress
	});
	const insights = import_react.useMemo(() => computeConsistencyInsights(data), [data]);
	const resonanceSummary = import_react.useMemo(() => computeAetherResonance({
		totalXp,
		streak,
		totalSkillMinutes: insights.totalSkillMinutes,
		activeDaysLast30: insights.activeDaysLast30
	}), [
		totalXp,
		streak,
		insights.totalSkillMinutes,
		insights.activeDaysLast30
	]);
	const unlockStats = import_react.useMemo(() => ({
		resonance: resonanceSummary.resonance,
		totalSkillMinutes: insights.totalSkillMinutes,
		streak,
		activeDaysLast30: insights.activeDaysLast30
	}), [
		resonanceSummary.resonance,
		insights.totalSkillMinutes,
		streak,
		insights.activeDaysLast30
	]);
	const topKingdom = import_react.useMemo(() => getTopAlignedKingdom(data.attributes), [data.attributes]);
	const pledgedKingdom = import_react.useMemo(() => AETHERIA_KINGDOMS.find((k) => k.id === progress.pledgedKingdomId) ?? AETHERIA_KINGDOMS[0], [progress.pledgedKingdomId]);
	const unlockedCodexCount = import_react.useMemo(() => getUnlockedCodexCount(progress, {
		resonance: resonanceSummary.resonance,
		totalSkillMinutes: insights.totalSkillMinutes,
		streak
	}), [
		progress,
		resonanceSummary.resonance,
		insights.totalSkillMinutes,
		streak
	]);
	const completedNodeCount = Object.keys(progress.completedDispatches).length;
	const totalDispatchNodes = GREYWATCH_MARCH_NODES.filter((n) => Boolean(n.dispatch)).length;
	const selectedNode = import_react.useMemo(() => GREYWATCH_MARCH_NODES.find((n) => n.id === selectedNodeId) ?? GREYWATCH_MARCH_NODES[0], [selectedNodeId]);
	const selectedUnlocked = isNodeUnlocked(selectedNode, unlockStats);
	const selectedChoiceId = progress.completedDispatches[selectedNode.id];
	const selectedChoice = selectedNode.dispatch?.choices.find((c) => c.id === selectedChoiceId);
	const filteredCodex = import_react.useMemo(() => codexFilter === "all" ? AETHERIA_CODEX : AETHERIA_CODEX.filter((entry) => entry.category === codexFilter), [codexFilter]);
	const handleDispatchChoice = (nodeId, choiceId) => {
		const result = applyDispatchChoice(progress, nodeId, choiceId);
		if (!result.applied) return;
		setProgress(result.nextProgress);
		saveAetheriaProgress(result.nextProgress);
		playHabitCompleteChime();
		triggerLightHaptic(18);
		setDispatchFeedback(`Dispatch recorded · +${result.rewardMarks} Marks · +${result.standingDelta} House Valemont Standing`);
	};
	const handlePledgeKingdom = (kingdomId) => {
		const next = {
			...progress,
			pledgedKingdomId: kingdomId
		};
		setProgress(next);
		saveAetheriaProgress(next);
		triggerLightHaptic(12);
	};
	const handleClaimContract = () => {
		const result = claimDailyAetherContract(progress, {
			today,
			completedHabitToday,
			focusedEffortDoneToday
		});
		if (!result.applied) return;
		setProgress(result.nextProgress);
		saveAetheriaProgress(result.nextProgress);
		playHabitCompleteChime();
		triggerLightHaptic(22);
		setContractFeedback(`Contract sealed · +${result.rewardMarks} Marks · +${result.standingDelta} Valemont Standing`);
	};
	const handleBuyOrEquip = (item) => {
		if (item.defaultUnlocked || (progress.unlockedItems ?? []).includes(item.id)) {
			const isEquipped = item.kind === "frame" && progress.equippedFrameId === item.id || item.kind === "title" && progress.equippedTitleId === item.id || item.kind === "map_theme" && progress.equippedMapThemeId === item.id;
			const next = item.kind === "title" && isEquipped ? equipMarketItem(progress, null, "title") : equipMarketItem(progress, item.id, item.kind);
			setProgress(next);
			saveAetheriaProgress(next);
			triggerLightHaptic(10);
			setMarketFeedback(item.kind === "title" && isEquipped ? `Removed title “${item.name}”.` : `Equipped ${item.name}.`);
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
	const chronicleEntries = import_react.useMemo(() => {
		return Object.entries(progress.completedDispatches).map(([nodeId, choiceId]) => {
			const node = GREYWATCH_MARCH_NODES.find((n) => n.id === nodeId);
			const choice = node?.dispatch?.choices.find((c) => c.id === choiceId);
			if (!node || !choice) return null;
			return {
				nodeId,
				nodeName: node.name,
				choice
			};
		}).filter((item) => item !== null);
	}, [progress.completedDispatches]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(PageContainer, {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative rounded-2xl overflow-hidden border border-[#2C2C34] bg-[#0B0A10] min-h-[260px] sm:min-h-[300px] flex items-end shadow-[0_12px_32px_rgba(11,10,16,0.2)]",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: MEDIA_ASSETS.greywatchBanner,
						alt: "Greywatch March landscape overlooking Valewatch in Aetheria",
						referrerPolicy: "no-referrer",
						className: "absolute inset-0 w-full h-full object-cover opacity-80"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/20" }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative z-10 p-5 sm:p-8 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "max-w-2xl text-white space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] font-medium tracking-[0.14em] uppercase text-white/80",
									children: [
										"Greywatch March · ",
										pledgedKingdom.name,
										" Charter"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
									className: "font-fantasy text-3xl sm:text-4xl font-semibold tracking-wide",
									children: "Aetheria"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-white/85 leading-relaxed",
									children: "Your real-life consistency powers Aether Resonance—unlocking frontier dispatches, House Valemont standing, and sealed canon lore without idle grinding."
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3 shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: MEDIA_ASSETS.valemontCrest,
								alt: "House Valemont crest",
								className: "h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover border border-white/25 bg-black/40"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-white space-y-0.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-[11px] text-white/70",
										children: ["World Tier ", resonanceSummary.tier]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "font-fantasy text-lg font-semibold leading-tight",
										children: resonanceSummary.tierName
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "font-mono text-xs tabular-nums text-white/85",
										children: [resonanceSummary.resonance, " Resonance"]
									})
								]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-4 sm:p-5 space-y-3.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Resonance"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
								children: resonanceSummary.resonance
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Valemont standing"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
								children: progress.standing
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Concord purse"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
								children: formatConcordCurrency(progress.marks)
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Dispatches · Codex"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
								children: [
									completedNodeCount,
									"/",
									totalDispatchNodes,
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-sans font-normal text-[#6B7280]",
										children: [
											"· ",
											unlockedCodexCount,
											"/",
											AETHERIA_CODEX.length,
											" lore"
										]
									})
								]
							})]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-1.5 pt-2 border-t border-[#E5E7EB]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#4B5563]",
								children: resonanceSummary.nextTierName ? `Progress to ${resonanceSummary.nextTierName} (Tier ${resonanceSummary.tier + 1})` : "Maximum World Tier reached"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono tabular-nums text-[#6B7280]",
								children: [resonanceSummary.progressPercent, "%"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
							value: resonanceSummary.progressPercent,
							max: 100,
							heightClass: "h-1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] text-[#6B7280]",
							children: [
								"Real XP (",
								totalXp,
								") + ",
								streak,
								"d streak (×15) + ",
								insights.totalSkillMinutes,
								"m skill practice (×1.5) + ",
								insights.activeDaysLast30,
								" active",
								" ",
								insights.activeDaysLast30 === 1 ? "day" : "days",
								" last 30d (×10)."
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: `rounded-2xl p-4 sm:p-5 border transition-colors ${dailyContract.claimed ? "border-[#A7F3D0] bg-[#ECFDF5]" : "border-[#2C2C34] bg-gradient-to-br from-[#111526] via-[#17162A] to-[#261220] text-white shadow-[0_10px_28px_rgba(16,20,38,0.18)]"}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 sm:gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2 min-w-0 flex-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `text-[11px] font-semibold tracking-[0.08em] uppercase ${dailyContract.claimed ? "text-[#047857]" : "text-[#FCD34D]"}`,
								children: "Daily Aether Contract"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: `font-mono text-xs tabular-nums ${dailyContract.claimed ? "text-[#047857]" : "text-white/75"}`,
								children: [
									"+",
									dailyContract.rewardMarks,
									" M · +",
									dailyContract.standingDelta,
									" Standing"
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium border ${dailyContract.habitDone ? dailyContract.claimed ? "border-[#047857]/30 bg-white/70 text-[#047857]" : "border-[#6EE7B7]/40 bg-[#047857]/25 text-[#A7F3D0]" : "border-white/15 bg-white/8 text-white/80"}`,
								children: [dailyContract.habitDone && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 shrink-0" }), "1 Habit today"]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium border ${dailyContract.focusedEffortDone ? dailyContract.claimed ? "border-[#047857]/30 bg-white/70 text-[#047857]" : "border-[#6EE7B7]/40 bg-[#047857]/25 text-[#A7F3D0]" : "border-white/15 bg-white/8 text-white/80"}`,
								children: [dailyContract.focusedEffortDone && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 shrink-0" }), "1 Skill, study, workout, or quest"]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "shrink-0 w-full sm:w-auto",
						children: dailyContract.claimed ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-[#047857] text-white px-4 py-2 text-xs font-semibold",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Sealed Today"]
						}) : dailyContract.ready ? /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							size: "sm",
							onClick: handleClaimContract,
							className: "w-full sm:w-auto rounded-full px-5 shadow-[0_6px_18px_rgba(229,62,77,0.35)]",
							children: "Claim Reward"
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [!dailyContract.habitDone && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("habits"),
								className: "flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/18 text-xs font-medium text-white transition-colors whitespace-nowrap",
								children: "Open Habits"
							}), !dailyContract.focusedEffortDone && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("skills"),
								className: "flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-full bg-[#E53E4D] hover:bg-[#C92F3A] text-xs font-semibold text-white transition-colors whitespace-nowrap",
								children: "Focus Timer"
							})]
						})
					})]
				}), contractFeedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					role: "status",
					className: `text-xs font-medium mt-2.5 ${dailyContract.claimed ? "text-[#047857]" : "text-[#FCD34D]"}`,
					children: contractFeedback
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "overflow-x-auto pb-1 -mx-1 px-1",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
					ariaLabel: "Aetheria sections",
					value: tab,
					onChange: (next) => {
						setTab(next);
						setDispatchFeedback(null);
						setMarketFeedback(null);
					},
					items: [
						{
							id: "news",
							label: "News"
						},
						{
							id: "map",
							label: "Map"
						},
						{
							id: "kingdoms",
							label: "Kingdoms"
						},
						{
							id: "codex",
							label: "Codex"
						},
						{
							id: "market",
							label: "Market"
						}
					]
				})
			}),
			tab === "news" && /* @__PURE__ */ import_jsx_runtime.jsx(AetheriaNewsHub, { onNavigate }),
			tab === "map" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-5 items-start",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-7 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden border border-[#2C2C34] bg-[#14171D]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
								viewBox: "0 0 100 78",
								preserveAspectRatio: "xMidYMid slice",
								className: "w-full h-full",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
										id: "gwGlow",
										cx: "46%",
										cy: "54%",
										r: "60%",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "0%",
											stopColor: mapPalette.glowCenter,
											stopOpacity: "0.96"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "100%",
											stopColor: mapPalette.glowEdge,
											stopOpacity: "1"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
										id: "beaconGlow",
										cx: "50%",
										cy: "50%",
										r: "50%",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "0%",
											stopColor: mapPalette.beacon,
											stopOpacity: "0.85"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "100%",
											stopColor: mapPalette.beacon,
											stopOpacity: "0"
										})]
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
										width: "100",
										height: "78",
										fill: "url(#gwGlow)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M5 18 Q25 10 48 16 T96 14",
										fill: "none",
										stroke: "#374151",
										strokeWidth: "0.35",
										strokeDasharray: "1.5 1.5"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M4 32 Q28 24 52 28 T96 24",
										fill: "none",
										stroke: "#374151",
										strokeWidth: "0.35",
										opacity: "0.7"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M6 64 Q36 58 68 62 T96 58",
										fill: "none",
										stroke: "#374151",
										strokeWidth: "0.35",
										opacity: "0.55"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
										fill: mapPalette.forest,
										opacity: "0.85",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "80",
												cy: "40",
												r: "4.5"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "85",
												cy: "45",
												r: "5"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "77",
												cy: "48",
												r: "4"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "82",
												cy: "52",
												r: "4.5"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "88",
												cy: "39",
												r: "3.5"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "72",
												cy: "38",
												r: "3.2"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
										fill: "none",
										stroke: "#6B7280",
										strokeWidth: "0.55",
										opacity: "0.65",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M32 22 L38 15 L44 22" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M40 20 L46 12 L52 20" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M64 19 L71 10 L78 19" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M72 22 L78 14 L84 22" })
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M12 22 C16 32, 18 42, 24 52 C28 60, 34 62, 46 58 C56 55, 64 62, 66 78",
										fill: "none",
										stroke: mapPalette.river,
										strokeWidth: "1.6",
										strokeOpacity: "0.68",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M12 22 C16 32, 18 42, 24 52 C28 60, 34 62, 46 58 C56 55, 64 62, 66 78",
										fill: "none",
										stroke: "#E0F2FE",
										strokeWidth: "0.45",
										strokeOpacity: "0.45"
									}),
									[
										{
											cx: 18,
											cy: 36
										},
										{
											cx: 25,
											cy: 52
										},
										{
											cx: 36,
											cy: 56
										},
										{
											cx: 46,
											cy: 46
										},
										{
											cx: 56,
											cy: 58
										},
										{
											cx: 64,
											cy: 66
										},
										{
											cx: 44,
											cy: 26
										}
									].map((b, i) => {
										return i < activeDaysLast7 ? /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
											cx: b.cx,
											cy: b.cy,
											r: "4.8",
											fill: "url(#beaconGlow)"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
											cx: b.cx,
											cy: b.cy,
											r: "0.9",
											fill: "#FFFFFF"
										})] }, i) : /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
											cx: b.cx,
											cy: b.cy,
											r: "0.7",
											fill: "#6B7280",
											opacity: "0.45"
										}, i);
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M25 62 L46 54 L64 68",
										fill: "none",
										stroke: "#D1D5DB",
										strokeWidth: "0.6",
										strokeDasharray: "1.8 1.2",
										strokeOpacity: "0.55"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M46 54 L76 44",
										fill: "none",
										stroke: "#D1D5DB",
										strokeWidth: "0.55",
										strokeDasharray: "1.8 1.2",
										strokeOpacity: "0.5"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M46 54 L42 24 L74 20",
										fill: "none",
										stroke: mapPalette.accentRoad,
										strokeWidth: "0.55",
										strokeDasharray: "1.5 1.5",
										strokeOpacity: "0.6"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: "M46 54 L20 36",
										fill: "none",
										stroke: "#93C5FD",
										strokeWidth: "0.5",
										strokeDasharray: "1.4 1.4",
										strokeOpacity: "0.5"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
										width: "100",
										height: "78",
										fill: "#CBD5E1",
										opacity: fogOpacity
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("text", {
										x: "80",
										y: "60",
										fill: "#86EFAC",
										fontSize: "2.7",
										opacity: "0.7",
										textAnchor: "middle",
										children: "GREYWOOD"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("text", {
										x: "45",
										y: "10",
										fill: "#9CA3AF",
										fontSize: "2.6",
										opacity: "0.7",
										textAnchor: "middle",
										children: "WATCH HILLS"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("text", {
										x: "15",
										y: "54",
										fill: "#93C5FD",
										fontSize: "2.5",
										opacity: "0.72",
										textAnchor: "middle",
										children: "Vale River"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
										transform: "translate(90, 68)",
										opacity: "0.65",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "0",
												cy: "0",
												r: "4.8",
												fill: "none",
												stroke: "#9CA3AF",
												strokeWidth: "0.35"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", {
												d: "M0 -4 L1 0 L0 4 L-1 0 Z",
												fill: "#E5484D"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("text", {
												x: "0",
												y: "-5.6",
												fill: "#D1D5DB",
												fontSize: "2.4",
												textAnchor: "middle",
												children: "N"
											})
										]
									})
								]
							}), GREYWATCH_MARCH_NODES.map((node) => {
								const unlocked = isNodeUnlocked(node, unlockStats);
								const done = Boolean(progress.completedDispatches[node.id]);
								const isSelected = node.id === selectedNode.id;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										setSelectedNodeId(node.id);
										setDispatchFeedback(null);
									},
									style: {
										left: `${node.coordinates.x}%`,
										top: `${node.coordinates.y}%`
									},
									"aria-label": `${node.name}: ${done ? "completed" : unlocked ? "unlocked" : "locked"}`,
									"aria-pressed": isSelected,
									className: `absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg p-1 ${isSelected ? "z-20" : "z-10"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 transition-transform ${isSelected ? "scale-115 shadow-lg" : "group-hover:scale-105"} ${done ? "bg-[#047857] border-[#A7F3D0] text-white" : unlocked ? node.kind === "restricted" ? "bg-[#B45309] border-[#FDE68A] text-white" : "bg-[#E5484D] border-white text-white" : "bg-[#1F2937]/95 border-[#4B5563] text-[#9CA3AF]"}`,
										children: done ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4" }) : unlocked ? node.kind === "exploration" ? /* @__PURE__ */ import_jsx_runtime.jsx(Compass, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `px-1.5 py-0.5 rounded text-[9px] sm:text-[11px] font-medium whitespace-nowrap shadow max-w-[78px] sm:max-w-none truncate ${isSelected ? "bg-white text-[#111111]" : "bg-black/75 text-white/90"}`,
										children: node.name.replace("Old Northwatch Ruin", "Northwatch").replace("Flooded Survey Vault", "Survey Vault")
									})]
								}, node.id);
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#686B7B] px-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center gap-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-[#E53E4D]" }), " Ready dispatch"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-[#047857]" }), " Completed"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-[#4B5563]" }), " Locked"]
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "inline-flex items-center gap-1.5 font-mono tabular-nums text-[#B45309] font-medium",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-2 w-2 rounded-full bg-[#F59E0B]" }),
									"Watchfires: ",
									activeDaysLast7,
									"/7 lit"
								]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "lg:col-span-5 p-5 sm:p-6 space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280] capitalize",
									children: [
										selectedNode.kind,
										" · ",
										selectedNode.travelNote
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "font-fantasy text-2xl font-semibold text-[#111111]",
									children: selectedNode.name
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#374151] leading-relaxed",
								children: selectedNode.summary
							}),
							!selectedUnlocked ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-[#E5E7EB] space-y-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs font-semibold text-[#111111]",
												children: "Unlock through real effort"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-[#6B7280]",
												children: selectedNode.requirement.label
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "text-[11px] font-mono tabular-nums text-[#6B7280]",
												children: [
													"Current: ",
													resonanceSummary.resonance,
													"/",
													selectedNode.requirement.minResonance,
													" ",
													"Res",
													selectedNode.requirement.minSkillMinutes ? ` · ${insights.totalSkillMinutes}/${selectedNode.requirement.minSkillMinutes}m skill` : "",
													selectedNode.requirement.minStreak ? ` · ${streak}/${selectedNode.requirement.minStreak}d streak` : "",
													selectedNode.requirement.minActiveDays ? ` · ${insights.activeDaysLast30}/${selectedNode.requirement.minActiveDays} active days` : ""
												]
											})
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										size: "sm",
										onClick: () => onNavigate("habits"),
										children: ["Open Habits", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => onNavigate("skills"),
										children: "Start Focus Timer"
									})]
								})]
							}) : selectedNode.dispatch ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-[#E5E7EB] space-y-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-xs font-semibold text-[#C92F3A]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Field Dispatch" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm text-[#111111] leading-relaxed",
										children: selectedNode.dispatch.prompt
									}),
									selectedChoice ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-4 space-y-1.5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "text-xs font-semibold text-[#047857]",
												children: ["Resolved: ", selectedChoice.label]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-[#111111] leading-relaxed",
												children: selectedChoice.outcome
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "text-[11px] font-mono tabular-nums text-[#047857] pt-0.5",
												children: [
													"+",
													selectedChoice.rewardMarks,
													" Marks · +",
													selectedChoice.standingDelta,
													" Standing"
												]
											})
										]
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "space-y-2.5",
										children: selectedNode.dispatch.choices.map((choice) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => handleDispatchChoice(selectedNode.id, choice.id),
											className: "w-full min-h-[56px] rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-left hover:border-[#E5484D] hover:bg-[#FCEEEF]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-sm font-medium text-[#111111]",
												children: choice.label
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "text-[11px] font-mono tabular-nums text-[#6B7280] mt-0.5",
												children: [
													"Reward: +",
													choice.rewardMarks,
													" M · +",
													choice.standingDelta,
													" Standing",
													choice.codexUnlockId ? " · Unlocks Codex lore" : ""
												]
											})]
										}, choice.id))
									}),
									dispatchFeedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs font-medium text-[#047857]",
										role: "status",
										children: dispatchFeedback
									})
								]
							}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-[#E5E7EB] space-y-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-semibold text-[#B45309]",
									children: "Restricted Frontier Site"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#4B5563] leading-relaxed",
									children: "You have earned clearance to survey the Veil-scar ridge. Future Greywatch chapters will continue directly from your standing and unlocked Codex records here."
								})]
							})
						]
					}),
					chronicleEntries.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "lg:col-span-12 p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-fantasy text-lg font-semibold text-[#12131A]",
								children: "Field Chronicle"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono text-xs tabular-nums text-[#686B7B]",
								children: [chronicleEntries.length, " recorded"]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "divide-y divide-[#E8E6F0]",
							children: chronicleEntries.map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "py-3 first:pt-1 last:pb-1 flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 space-y-0.5 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-sm font-semibold text-[#12131A]",
										children: [
											entry.nodeName,
											" · ",
											entry.choice.label
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#686B7B] leading-relaxed",
										children: entry.choice.outcome
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono text-xs font-semibold tabular-nums text-[#047857] shrink-0",
									children: [
										"+",
										entry.choice.rewardMarks,
										" M · +",
										entry.choice.standingDelta,
										" St"
									]
								})]
							}, entry.nodeId))
						})]
					})
				]
			}),
			tab === "kingdoms" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: AETHERIA_KINGDOMS.map((kingdom) => {
					const alignment = getKingdomAlignment(kingdom, data.attributes);
					const isTopAligned = kingdom.id === topKingdom.id && alignment > 0;
					const isPledged = kingdom.id === progress.pledgedKingdomId;
					return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-0.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs text-[#6B7280]",
											children: [kingdom.epithet, isTopAligned ? " · Best match" : ""]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "font-fantasy text-xl font-semibold text-[#111111]",
											children: kingdom.name
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${kingdom.badgeBg} ${kingdom.badgeText}`,
										children: isPledged ? /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Shield, { className: "w-4 h-4" })
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#4B5563] leading-relaxed",
									children: kingdom.summary
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pt-2 border-t border-[#E5E7EB] space-y-1 text-xs text-[#6B7280]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
											"Capital: ",
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[#111111] font-medium",
												children: kingdom.capital
											}),
											" ",
											"· ",
											kingdom.dynasty
										] }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "truncate",
											children: ["Academy: ", kingdom.academy]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
											"Affinity:",
											" ",
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[#111111] font-medium",
												children: kingdom.affinityAttributes.map((k) => getAttributeName(k)).join(" & ")
											}),
											" ",
											"· ",
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "font-mono tabular-nums",
												children: [alignment, " pts"]
											})
										] })
									]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							size: "sm",
							variant: isPledged ? "secondary" : "outline",
							disabled: isPledged,
							onClick: () => handlePledgeKingdom(kingdom.id),
							className: "w-full min-h-[44px]",
							children: isPledged ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4" }), "Pledged Charter"] }) : `Pledge to ${kingdom.name}`
						})]
					}, kingdom.id);
				})
			}),
			tab === "codex" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap gap-2",
					children: CODEX_FILTERS.map((opt) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setCodexFilter(opt.id),
						className: `min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${codexFilter === opt.id ? "border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]"}`,
						children: opt.label
					}, opt.id))
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid sm:grid-cols-2 gap-4",
					children: filteredCodex.map((entry) => {
						const unlocked = isCodexUnlocked(entry, progress, {
							resonance: resonanceSummary.resonance,
							totalSkillMinutes: insights.totalSkillMinutes,
							streak
						});
						return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 space-y-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-0.5 min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-[11px] text-[#6B7280] capitalize",
										children: [
											entry.category,
											" · ",
											entry.status
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base font-semibold text-[#111111]",
										children: entry.title
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "shrink-0 text-[#6B7280]",
									children: unlocked ? /* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4 text-[#C92F3A]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-4 h-4" })
								})]
							}), unlocked ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#374151] leading-relaxed",
								children: entry.summary
							}) : /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280] leading-relaxed",
								children: [
									"Sealed entry — ",
									entry.unlockRequirementLabel,
									"."
								]
							})]
						}, entry.id);
					})
				})]
			}),
			tab === "market" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl border border-[#2C2C34] bg-gradient-to-r from-[#111526] to-[#261220] text-white p-5 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FCD34D]",
								children: "Concord Market · Trophy Exchange"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-white/85",
								children: "Spend Marks earned from real habits, contracts, and dispatches on frames, titles, and map charts."
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-mono text-xl font-semibold tabular-nums text-[#FCD34D] shrink-0",
							children: formatConcordCurrency(progress.marks)
						})]
					}),
					marketFeedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						role: "status",
						className: "text-xs font-medium text-[#047857] px-1",
						children: marketFeedback
					}),
					[
						"frame",
						"title",
						"map_theme"
					].map((kind) => {
						const label = kind === "frame" ? "Profile Frames" : kind === "title" ? "Earned Titles" : "Greywatch Map Charts";
						const group = AETHERIA_MARKET_ITEMS.filter((i) => i.kind === kind);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-sm font-semibold text-[#12131A]",
								children: label
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
								children: group.map((item) => {
									const owned = item.defaultUnlocked || (progress.unlockedItems ?? []).includes(item.id);
									const equipped = kind === "frame" && progress.equippedFrameId === item.id || kind === "title" && progress.equippedTitleId === item.id || kind === "map_theme" && progress.equippedMapThemeId === item.id;
									const canAfford = progress.marks >= item.costMarks;
									return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
										className: "p-4 flex flex-col justify-between gap-3.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "space-y-2",
											children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-start justify-between gap-2",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
															className: "text-sm font-semibold text-[#12131A]",
															children: item.name
														}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-xs text-[#686B7B] leading-relaxed mt-0.5",
															children: item.description
														})]
													}),
													kind === "frame" && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: `h-8 w-8 rounded-full bg-[#12131A] shrink-0 ${item.ringClass}`,
														"aria-hidden": "true"
													}),
													kind === "map_theme" && item.mapPalette && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "h-8 w-8 rounded-lg border border-[#2C2C34] shrink-0",
														style: { background: `radial-gradient(circle at 35% 35%, ${item.mapPalette.river}, ${item.mapPalette.glowEdge})` },
														"aria-hidden": "true"
													})
												]
											})
										}), !owned && !canAfford ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											disabled: true,
											className: "w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D5D2E0] bg-[#EFEEF5] px-3.5 text-xs font-semibold text-[#686B7B] cursor-not-allowed whitespace-nowrap",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-3.5 h-3.5 shrink-0" }),
												item.costMarks,
												" M · Locked"
											]
										}) : /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
											size: "sm",
											variant: equipped ? "secondary" : owned ? "outline" : "primary",
											onClick: () => handleBuyOrEquip(item),
											className: "w-full min-h-[42px]",
											children: equipped ? kind === "title" ? "Equipped (Tap to clear)" : "Equipped" : owned ? "Equip" : `${item.costMarks} M · Unlock`
										})]
									}, item.id);
								})
							})]
						}, kind);
					})
				]
			})
		]
	});
};
export { AetheriaView };
