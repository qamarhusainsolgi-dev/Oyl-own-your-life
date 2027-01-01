import { At as PageContainer, Ft as Surface, Lt as require_jsx_runtime, Mt as SectionHeader, Ot as Input, Tt as Button, a as OYL_RANKS, ct as DIFFICULTY_XP, ft as getLevelInfo, ln as require_react, on as ArrowRight, rt as FIXED_REWARD_XP, sn as createLucideIcon, st as ATTRIBUTE_DEFINITIONS, un as __toESM } from "./index-CJ8W4-bJ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
// src/views/GuideView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var GETTING_STARTED_STEPS = [
	{
		step: "01",
		title: "Set up your profile",
		description: "Choose a display name, personal motto, daily XP target, and currency symbol. Everything saves privately on your device.",
		actionLabel: "Profile & Backup",
		target: "profile"
	},
	{
		step: "02",
		title: "Define meaningful goals",
		description: "Create daily, weekly, monthly, or long-term goals and break them into clear milestones you can check off over time.",
		actionLabel: "Open Goals",
		target: "goals"
	},
	{
		step: "03",
		title: "Build adaptable habits",
		description: "Track routines with weekly targets. Skipping a day never removes XP or breaks your progress—just pick up again when ready.",
		actionLabel: "Open Habits",
		target: "habits"
	},
	{
		step: "04",
		title: "Use daily tasks and quests",
		description: "Plan focused tasks in Daily Planner or take on Easy, Medium, Hard, and Elite quests that turn real effort into steady momentum.",
		actionLabel: "Daily Planner",
		target: "planner"
	},
	{
		step: "05",
		title: "Review your progress",
		description: "Check your attributes, earned achievements, XP history, and 7-day trends to see what is working—using only your real logged activity.",
		actionLabel: "View Progress",
		target: "attributes"
	}
];
var XP_REWARD_ROWS = [
	{
		activity: "Daily task completed",
		reward: `+${FIXED_REWARD_XP.dailyTask.xp} XP`
	},
	{
		activity: "Quest completed (Easy / Medium / Hard / Elite)",
		reward: `${DIFFICULTY_XP.easy} / ${DIFFICULTY_XP.medium} / ${DIFFICULTY_XP.hard} / ${DIFFICULTY_XP.elite} XP`
	},
	{
		activity: "Goal milestone completed",
		reward: `+${FIXED_REWARD_XP.goalMilestone.xp} XP`
	},
	{
		activity: "Goal completed (short / monthly / long-term)",
		reward: "60 / 120 / 200 XP"
	},
	{
		activity: "Learning milestone completed",
		reward: `+${FIXED_REWARD_XP.learningMilestone.xp} XP`
	},
	{
		activity: "Reading item finished",
		reward: `+${FIXED_REWARD_XP.readingCompleted.xp} XP`
	},
	{
		activity: "Study session logged (5+ min)",
		reward: "15–120 XP (duration-based)"
	},
	{
		activity: "Skill milestone completed",
		reward: `+${FIXED_REWARD_XP.skillMilestone.xp} XP`
	},
	{
		activity: "Skill practice logged (5+ min)",
		reward: "15–100 XP (duration-based)"
	},
	{
		activity: "Workout logged (light / moderate / high)",
		reward: "25 / 40 / 60 XP"
	},
	{
		activity: "Journal reflection saved",
		reward: `+${FIXED_REWARD_XP.journalEntry.xp} XP`
	},
	{
		activity: "Weekly review saved",
		reward: `+${FIXED_REWARD_XP.weeklyReview.xp} XP`
	},
	{
		activity: "Personal challenge finished",
		reward: `+${FIXED_REWARD_XP.challengeCompleted.xp} XP`
	}
];
var FAQ_ITEMS = [
	{
		question: "Where do I find all modules on mobile?",
		answer: "Use the bottom navigation bar for Home, Habits, Explore, Progress, and Profile. Tap Explore—or the menu icon in the top header—to open every module, including Planner, Goals, Quests, Learning, Fitness, Skills, Finance, Templates, and the Aetheria preview."
	},
	{
		question: "What if I see a storage load or save error banner?",
		answer: "If local storage cannot be read, automatic saving pauses so existing records stay protected—tap Retry Load. If a save fails, your latest changes stay in memory: tap Retry Save or export a JSON backup from Profile & Backup before closing the app."
	},
	{
		question: "Why was my backup file rejected during restore?",
		answer: "OYL validates every backup file before making changes. Make sure the file is an unmodified JSON export created by OYL. If validation fails, your existing records remain completely untouched."
	},
	{
		question: "Do missed days cost XP?",
		answer: "Never. OYL does not penalize missed or skipped habit days. You can also earn Streak Freezes through consistency milestones and activate one (or enable auto-protect) to keep your daily streak intact when taking a rest day."
	},
	{
		question: "Does OYL work offline?",
		answer: "Yes. Core tracking, planning, progression, reflections, templates, and backups run locally on your device with no account or internet connection required."
	}
];
var COMING_TO_OYL = [
	{
		title: "Aetheria expansion chapters",
		description: "Play Greywatch March today—future chapters expand the frontier map, dispatches, and canon lore powered strictly by your real-life consistency."
	},
	{
		title: "Deeper progression tools",
		description: "Richer milestone pathways, broader personal development options, and expanded ways to reflect on long-term growth."
	},
	{
		title: "Optional smart guidance",
		description: "Future opt-in mentorship features that help turn reflections and goals into realistic next steps—always optional and under your control."
	},
	{
		title: "Expanded insights & optional sync",
		description: "More detailed personal analytics and potential future cloud backup options, while preserving local-first privacy."
	}
];
var GuideView = ({ onNavigate }) => {
	const [simXp, setSimXp] = import_react.useState(1250);
	const [openFaq, setOpenFaq] = import_react.useState(0);
	const simInfo = getLevelInfo(simXp);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(PageContainer, {
		className: "space-y-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2 max-w-2xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium uppercase tracking-[0.12em] text-[#C92F3A]",
							children: "Help & Guide"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]",
							children: "Welcome to OYL — Own Your Life"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm sm:text-base text-[#4B5563] leading-relaxed",
							children: "OYL is your personal life organizer. It brings goals, habits, daily planning, learning, fitness, skills, finances, and reflection together in one calm, private space—turning consistent real-life effort into clear XP, levels, and achievements."
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid sm:grid-cols-3 gap-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 space-y-1.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-mono text-xs text-[#C92F3A]",
									children: "01 · Plan"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-semibold text-[#111111]",
									children: "Focus on what matters"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "Set realistic goals, schedule daily priorities, and organize habits that fit your actual routine."
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 space-y-1.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-mono text-xs text-[#C92F3A]",
									children: "02 · Progress"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-semibold text-[#111111]",
									children: "Build steady momentum"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "Log real actions across study, workouts, skills, reflection, and finances with zero punishment for missed days."
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 space-y-1.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-mono text-xs text-[#C92F3A]",
									children: "03 · Level Up"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-semibold text-[#111111]",
									children: "See growth clearly"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "Earn transparent XP once per completed action, grow ten personal attributes, and unlock achievements over time."
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Getting Started",
					subtitle: "Five simple steps to get comfortable with OYL."
				}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "divide-y divide-[#E5E7EB]",
					children: GETTING_STARTED_STEPS.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1 max-w-2xl",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "font-mono text-xs tabular-nums text-[#6B7280]",
									children: ["Step ", item.step]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm sm:text-base font-semibold text-[#111111]",
									children: item.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: item.description
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => onNavigate(item.target),
							className: "self-start sm:self-center",
							children: [item.actionLabel, /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
						})]
					}, item.step))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Understanding Progression",
						subtitle: "XP rewards completed effort once per event. Total XP needed for Level L equals 50 × L × (L − 1)."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid lg:grid-cols-12 gap-5 items-start",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "lg:col-span-7 overflow-hidden",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "px-4 py-3 border-b border-[#E5E7EB]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold text-[#111111]",
									children: "XP rewards by activity"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("table", {
									className: "w-full text-sm",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
										className: "divide-y divide-[#E5E7EB]",
										children: XP_REWARD_ROWS.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 px-4 text-[#374151]",
											children: row.activity
										}), /* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 px-4 text-right font-mono text-xs tabular-nums text-[#111111] whitespace-nowrap",
											children: row.reward
										})] }, row.activity))
									})
								})
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "lg:col-span-5 space-y-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-5 space-y-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "text-sm font-semibold text-[#111111]",
											children: "Level calculator"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-[#6B7280]",
											children: "Enter any XP total to see the exact level and rank it reaches."
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										htmlFor: "guide-xp-calc",
										className: "block text-xs text-[#6B7280] mb-1",
										children: "Total XP"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										id: "guide-xp-calc",
										type: "number",
										min: 0,
										step: 50,
										value: simXp,
										onChange: (e) => setSimXp(Math.max(0, Number(e.target.value) || 0)),
										className: "font-mono tabular-nums"
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "pt-3 border-t border-[#E5E7EB] space-y-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xl font-semibold tabular-nums text-[#111111]",
											children: [
												"Level ",
												simInfo.level,
												" · ",
												simInfo.rankTitle
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs font-mono tabular-nums text-[#6B7280]",
											children: [
												simInfo.xpIntoLevel,
												" / ",
												simInfo.xpForNextLevel,
												" XP to Level ",
												simInfo.level + 1,
												" (",
												simInfo.progressPercent,
												"%)"
											]
										})]
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "overflow-hidden",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "px-4 py-3 border-b border-[#E5E7EB]",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-sm font-semibold text-[#111111]",
										children: "Rank tiers"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsx("table", {
									className: "w-full text-sm",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
										className: "divide-y divide-[#E5E7EB]",
										children: OYL_RANKS.map((rank) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "py-2 px-4 font-medium text-[#111111]",
												children: rank.title
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "py-2 px-4 text-xs text-[#6B7280]",
												children: rank.range
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
												className: "py-2 px-4 text-right font-mono text-xs tabular-nums text-[#111111]",
												children: [rank.minXp.toLocaleString(), " XP"]
											})
										] }, rank.title))
									})
								})]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						subtle: true,
						className: "p-5 space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm font-semibold text-[#111111]",
								children: "How achievements & progress indicators work"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#4B5563] leading-relaxed",
								children: "Every percentage ring, bar, and streak in OYL comes directly from your saved activity. Achievements unlock automatically when you reach verified milestones—such as completing habits consistently, finishing goals, logging study sessions, or reaching level thresholds—and never unlock early or get revoked. Habits also use custom XP rewards you choose when creating each habit."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280] pt-1",
								children: [
									"Personal attributes tracked:",
									" ",
									ATTRIBUTE_DEFINITIONS.map((attr) => attr.name).join(" · "),
									"."
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Managing Your Data",
						subtitle: "Everything you save stays locally on your device—no account required."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-5 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold text-[#111111]",
									children: "Local storage"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "Your profile, goals, habits, planner tasks, notes, workouts, finances, and XP ledger are saved locally in your browser or device storage. Clearing browser data or uninstalling the app can erase local records, so keep periodic backups."
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-5 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold text-[#111111]",
									children: "Exporting a backup"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "Open Profile & Backup and tap Export Backup to save a complete JSON copy of your OYL records to your device. Save copies regularly before changing phones or browsers."
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-5 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold text-[#111111]",
									children: "Restoring safely"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "When importing a backup, OYL checks the file first and opens a Restore Preview showing exact record counts before anything is replaced. Your current data stays untouched unless you confirm the restore."
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-5 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold text-[#111111]",
									children: "Before you restore"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#4B5563] leading-relaxed",
									children: "Confirming a restore replaces the records currently on this device with the selected backup. Export a fresh copy of your current data first if you might want it later."
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => onNavigate("profile"),
						children: ["Open Profile & Backup", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
					}) })
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Help & Troubleshooting",
						subtitle: "Answers to common questions about navigation, saving, and backups."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: FAQ_ITEMS.map((item, idx) => {
							const expanded = openFaq === idx;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								"aria-expanded": expanded,
								onClick: () => setOpenFaq(expanded ? null : idx),
								className: "w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F9FAFB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5484D]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-sm font-medium text-[#111111]",
									children: item.question
								}), expanded ? /* @__PURE__ */ import_jsx_runtime.jsx(ChevronUp, { className: "w-4 h-4 text-[#6B7280] shrink-0" }) : /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, { className: "w-4 h-4 text-[#6B7280] shrink-0" })]
							}), expanded && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "px-5 pb-4 text-sm text-[#4B5563] leading-relaxed",
								children: item.answer
							})] }, item.question);
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
						href: "https://github.com/qamarhusainsolgi-dev/evolve-os/issues",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg border border-[#E5E7EB] bg-white text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] transition-colors",
						children: ["Send Feedback / Report a Problem", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5 text-[#6B7280]" })]
					}) })
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Coming to OYL",
					subtitle: "A look at future ideas in plain language. No release dates are guaranteed yet."
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid sm:grid-cols-2 gap-4",
					children: COMING_TO_OYL.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						subtle: true,
						className: "p-5 space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-[#111111]",
							children: item.title
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-[#4B5563] leading-relaxed",
							children: item.description
						})]
					}, item.title))
				})]
			})
		]
	});
};
export { GuideView };
