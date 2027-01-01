import { $t as Dumbbell, Ft as Surface, Gt as Sparkles, Ht as Trophy, Kt as Snowflake, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, St as XPProgressBar, Tt as Button, Wt as Star, Yt as ScrollText, Zt as Flame, an as Award, bt as ProgressRing, dt as getAttributeName, en as Crown, gt as AchievementCard, in as BookOpen, it as getXpEventLocalDate, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, nt as ACHIEVEMENT_CATEGORY_LABELS, qt as Shield, st as ATTRIBUTE_DEFINITIONS, t as computeConsistencyInsights, tn as Compass, un as __toESM, ut as getAttributeLevelInfo, vt as LevelBadge, zt as Wrench } from "./index-CJ8W4-bJ.js";
import { t as Target } from "./target-BD4oeEZu.js";
// src/components/ConsistencyHeatmap.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatSkillDuration(minutes) {
	const safe = Math.max(0, Math.round(minutes));
	if (safe < 60) return `${safe}m`;
	const hrs = Math.floor(safe / 60);
	const rem = safe % 60;
	return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}
function getCellClass(day) {
	if (day.isFrozen) return "oyl-heat-frozen";
	switch (day.level) {
		case 4: return "oyl-heat-4";
		case 3: return "oyl-heat-3";
		case 2: return "oyl-heat-2";
		case 1: return "oyl-heat-1";
		default: return "oyl-heat-0";
	}
}
var ConsistencyHeatmap = ({ insights }) => {
	const defaultSelected = import_react.useMemo(() => {
		return insights.heatmap.find((d) => d.isToday) ?? insights.heatmap[insights.heatmap.length - 1] ?? null;
	}, [insights.heatmap]);
	const [selectedDate, setSelectedDate] = import_react.useState(defaultSelected?.date ?? null);
	const selectedDay = import_react.useMemo(() => insights.heatmap.find((d) => d.date === selectedDate) ?? defaultSelected, [
		insights.heatmap,
		selectedDate,
		defaultSelected
	]);
	const weeks = import_react.useMemo(() => {
		const cols = [];
		for (let i = 0; i < insights.heatmap.length; i += 7) cols.push(insights.heatmap.slice(i, i + 7));
		return cols;
	}, [insights.heatmap]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
		className: "p-5 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-base font-semibold text-[#111111]",
						children: "12-Week Consistency"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "Tap any day to inspect earned XP, activity count, or Streak Freeze protection."
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-[#6B7280]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-3.5 h-3.5 text-[#C92F3A]" }),
						insights.activeDaysLast84,
						" / ",
						insights.heatmap.length,
						" active days"
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Best streak ever"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
							children: [
								insights.bestStreakEver,
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-sans font-normal text-[#6B7280]",
									children: insights.bestStreakEver === 1 ? "day" : "days"
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Active last 30d"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
							children: [
								insights.activeDaysLast30,
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-sans font-normal text-[#6B7280]",
									children: "/ 30"
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Skill practice"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-mono text-lg font-semibold tabular-nums text-[#111111]",
							children: formatSkillDuration(insights.totalSkillMinutes)
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-0.5 min-w-0",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Focus opportunity"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111] truncate pt-0.5",
								children: insights.focusOpportunity.name
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] font-mono tabular-nums text-[#6B7280]",
								children: [insights.focusOpportunity.score, " pts"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "overflow-x-auto pb-1",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "inline-grid grid-flow-col gap-1.5 min-w-max",
					role: "grid",
					"aria-label": "84-day consistency heatmap",
					children: weeks.map((week, wIdx) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-rows-7 gap-1.5",
						role: "row",
						children: week.map((day) => {
							const isSelected = selectedDay?.date === day.date;
							const label = day.isFrozen ? `${day.date}: Protected by Streak Freeze` : day.count > 0 ? `${day.date}: ${day.xpEarned} XP from ${day.count} ${day.count === 1 ? "action" : "actions"}` : `${day.date}: No activity recorded`;
							return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedDate(day.date),
								"aria-label": label,
								"aria-pressed": isSelected,
								title: label,
								className: `h-5 w-5 sm:h-6 sm:w-6 rounded-[5px] transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${getCellClass(day)} ${isSelected ? "ring-2 ring-[#111111] ring-offset-1 ring-offset-white" : day.isToday ? "ring-1 ring-[#E5484D]" : ""}`
							}, day.date);
						})
					}, wIdx))
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 text-xs",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-2 min-w-0 text-[#374151]",
					"aria-live": "polite",
					children: selectedDay ? selectedDay.isFrozen ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-3.5 h-3.5 text-[#1D4ED8] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-mono tabular-nums font-medium text-[#111111]",
							children: selectedDay.date
						}),
						" ",
						"· Protected by Streak Freeze"
					] })] }) : /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-mono tabular-nums font-medium text-[#111111]",
							children: selectedDay.date
						}),
						selectedDay.isToday ? " (Today)" : "",
						" ·",
						" ",
						selectedDay.count > 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono tabular-nums font-medium text-[#C92F3A]",
								children: [
									"+",
									selectedDay.xpEarned,
									" XP"
								]
							}),
							" ",
							"· ",
							selectedDay.count,
							" ",
							selectedDay.count === 1 ? "activity" : "activities"
						] }) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[#6B7280]",
							children: "No activity recorded"
						})
					] }) : null
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1.5 text-[11px] text-[#6B7280] shrink-0",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Less" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "h-3 w-3 rounded-[3px] oyl-heat-0",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "h-3 w-3 rounded-[3px] oyl-heat-1",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "h-3 w-3 rounded-[3px] oyl-heat-2",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "h-3 w-3 rounded-[3px] oyl-heat-3",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "h-3 w-3 rounded-[3px] oyl-heat-4",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "pl-1",
							children: "More"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "ml-2 h-3 w-3 rounded-[3px] oyl-heat-frozen",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Freeze" })
					]
				})]
			})
		]
	});
};
// src/views/AttributesView.tsx
var ACHIEVEMENT_ICONS = {
	sparkles: Sparkles,
	flame: Flame,
	shield: Shield,
	award: Award,
	book: BookOpen,
	dumbbell: Dumbbell,
	wrench: Wrench,
	scroll: ScrollText,
	target: Target,
	compass: Compass
};
var AttributesView = () => {
	const { data, levelInfo, totalXp, dailyProgress, achievementCollection, progressionHistory, adjustAttributeManually } = useEvolve();
	const [tab, setTab] = import_react.useState("overview");
	const [selectedKey, setSelectedKey] = import_react.useState(null);
	const [inspectKey, setInspectKey] = import_react.useState(null);
	const [delta, setDelta] = import_react.useState(10);
	const [reason, setReason] = import_react.useState("");
	const [achCategory, setAchCategory] = import_react.useState("all");
	const [historyFilter, setHistoryFilter] = import_react.useState("all");
	const unlockedCount = achievementCollection.filter((a) => a.unlocked).length;
	const consistencyInsights = import_react.useMemo(() => computeConsistencyInsights(data), [data]);
	const filteredAchievements = import_react.useMemo(() => achCategory === "all" ? achievementCollection : achievementCollection.filter((a) => a.category === achCategory), [achievementCollection, achCategory]);
	const filteredHistory = import_react.useMemo(() => historyFilter === "all" ? progressionHistory : progressionHistory.filter((item) => item.kind === historyFilter), [progressionHistory, historyFilter]);
	const inspectedAttrEvents = import_react.useMemo(() => {
		if (!inspectKey) return [];
		return data.xpEvents.filter((ev) => ev.attributeKey === inspectKey).slice(0, 10);
	}, [data.xpEvents, inspectKey]);
	const inspectedAttrHistory = import_react.useMemo(() => {
		if (!inspectKey) return [];
		return data.attributeHistory.filter((h) => h.attributeKey === inspectKey).slice(0, 10);
	}, [data.attributeHistory, inspectKey]);
	const handleAdjust = (e) => {
		e.preventDefault();
		if (!selectedKey || !reason.trim() || delta === 0) return;
		adjustAttributeManually(selectedKey, delta, reason);
		setReason("");
		setDelta(10);
		setSelectedKey(null);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Progress & Achievements",
				subtitle: "Every small action moves you forward. Missed days never deduct XP or achievements."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "lg:col-span-7 min-w-0 p-6 space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-start justify-between gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(LevelBadge, {
									level: levelInfo.level,
									rankTitle: levelInfo.rankTitle
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
									className: "text-3xl font-semibold tabular-nums text-[#111111]",
									children: ["Level ", levelInfo.level]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-left sm:text-right",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280]",
									children: "Lifetime XP"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
									children: [totalXp.toLocaleString(), " XP"]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(XPProgressBar, {
							current: levelInfo.xpIntoLevel,
							max: levelInfo.xpForNextLevel,
							label: `${levelInfo.progressPercent}% to Level ${levelInfo.level + 1}`,
							sublabel: `${levelInfo.xpIntoLevel} / ${levelInfo.xpForNextLevel} XP`,
							heightClass: "h-2.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280] leading-relaxed",
							children: "XP uses the established OYL curve (50 × L × (L − 1)). Missed days never reduce XP, levels, or unlocked achievements."
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "lg:col-span-5 min-w-0 p-6 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1 min-w-0 flex-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280]",
									children: [
										"Today (",
										dailyProgress.date,
										")"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-2xl font-mono font-semibold tabular-nums text-[#111111]",
									children: [
										dailyProgress.earnedToday,
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-sm font-normal text-[#6B7280]",
											children: [
												"/ ",
												dailyProgress.dailyTarget,
												" XP"
											]
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280]",
									children: dailyProgress.remainingXp > 0 ? `${dailyProgress.remainingXp} XP to optional daily target.` : "Daily target reached."
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressRing, {
							percent: dailyProgress.progressPercent,
							size: 76,
							strokeWidth: 7,
							label: `${dailyProgress.progressPercent}%`
						})]
					}), dailyProgress.contributingEvents.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "pt-2 border-t border-[#E5E7EB] space-y-1.5 max-h-24 overflow-y-auto",
						children: dailyProgress.contributingEvents.slice(0, 4).map((ev) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#4B5563] truncate min-w-0 flex-1",
								children: ev.reason
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono tabular-nums text-[#111111] shrink-0",
								children: [
									"+",
									ev.amount,
									" XP"
								]
							})]
						}, ev.id))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Progress sections",
				value: tab,
				onChange: setTab,
				items: [
					{
						id: "overview",
						label: "10 Attributes"
					},
					{
						id: "achievements",
						label: `Achievements (${unlockedCount}/${achievementCollection.length})`
					},
					{
						id: "history",
						label: `History (${progressionHistory.length})`
					}
				]
			}),
			tab === "overview" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(ConsistencyHeatmap, { insights: consistencyInsights }),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid sm:grid-cols-2 gap-4",
						children: ATTRIBUTE_DEFINITIONS.map((def) => {
							const state = data.attributes.find((a) => a.key === def.key);
							const info = getAttributeLevelInfo(state?.score ?? 0);
							const eventCount = data.xpEvents.filter((ev) => ev.attributeKey === def.key).length;
							return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-5 space-y-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1 min-w-0",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "font-mono text-xs text-[#C92F3A]",
												children: [
													def.shortName,
													" · Lv. ",
													info.level
												]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
												className: "text-base font-semibold text-[#111111]",
												children: def.name
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-[#6B7280] leading-relaxed",
												children: def.description
											})
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-sm font-semibold tabular-nums text-[#111111] shrink-0",
										children: [info.score, " pts"]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
										value: info.intoLevel,
										max: info.needed,
										heightClass: "h-1.5"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-[#6B7280]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
											info.intoLevel,
											" / ",
											info.needed,
											" to Lv. ",
											info.level + 1,
											" · ",
											eventCount,
											" XP events"
										] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-3 font-sans",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => setInspectKey(def.key),
												className: "text-[#4B5563] hover:text-[#111111] font-medium",
												children: "Details"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => setSelectedKey(def.key),
												className: "text-[#C92F3A] hover:underline font-medium",
												children: "Adjust"
											})]
										})]
									})]
								})]
							}, def.key);
						})
					}),
					(data.levelHistory ?? []).length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Level-up milestones",
						subtitle: "Recorded character level increases from verified XP events."
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: (data.levelHistory ?? []).slice(0, 10).map((lh) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-4 px-4 py-3 text-sm",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "font-medium text-[#111111]",
									children: [
										"Level ",
										lh.previousLevel,
										" → Level ",
										lh.newLevel,
										" (",
										lh.rankTitle,
										")"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280] truncate",
									children: lh.triggerReason
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0",
								children: lh.localDate
							})]
						}, lh.id))
					})] })
				]
			}),
			tab === "achievements" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-6 text-center space-y-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-3xl font-mono font-semibold tabular-nums text-[#111111]",
									children: [
										unlockedCount,
										" / ",
										achievementCollection.length
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-medium text-[#6B7280]",
									children: "Unlocked"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex items-center justify-center gap-4 sm:gap-6",
								children: [
									{
										Icon: Crown,
										ring: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]",
										label: "Milestone"
									},
									{
										Icon: Star,
										ring: "bg-[#EDE9FE] text-[#6D28D9] border-[#DDD6FE]",
										label: "Consistency"
									},
									{
										Icon: Trophy,
										ring: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]",
										label: "Mastery"
									}
								].map(({ Icon, ring, label }, idx) => {
									return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform ${unlockedCount > idx ? `${ring} scale-105 shadow-sm` : "bg-[#F3F4F6] text-[#9CA3AF] border-[#E5E7EB]"}`,
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-7 h-7" })
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[11px] text-[#6B7280]",
											children: label
										})]
									}, label);
								})
							}),
							(() => {
								const spotlight = achievementCollection.find((a) => !a.unlocked) ?? achievementCollection.find((a) => a.unlocked);
								if (!spotlight) return null;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3.5 max-w-md mx-auto space-y-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[11px] font-medium text-[#C92F3A]",
											children: spotlight.unlocked ? "Featured Achievement" : "Next Milestone"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-sm font-semibold text-[#111111]",
											children: spotlight.title
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-[#6B7280]",
											children: spotlight.conditionLabel
										})
									]
								});
							})()
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setAchCategory("all"),
							className: `px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${achCategory === "all" ? "border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]"}`,
							children: [
								"All (",
								achievementCollection.length,
								")"
							]
						}), Object.keys(ACHIEVEMENT_CATEGORY_LABELS).map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setAchCategory(cat),
							className: `px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${achCategory === cat ? "border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]"}`,
							children: ACHIEVEMENT_CATEGORY_LABELS[cat]
						}, cat))]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
						children: filteredAchievements.map((ach) => {
							const Icon = ACHIEVEMENT_ICONS[ach.iconKey] ?? Award;
							const rarity = ach.category === "personal_development" ? "legendary" : ach.category === "consistency" ? "epic" : ach.category === "goals" || ach.category === "missions" || ach.category === "skills" ? "rare" : "common";
							return /* @__PURE__ */ import_jsx_runtime.jsx(AchievementCard, {
								title: ach.title,
								description: ach.description,
								conditionLabel: `${ACHIEVEMENT_CATEGORY_LABELS[ach.category]} · ${ach.conditionLabel}`,
								unlocked: ach.unlocked,
								unlockedAt: ach.unlockedAt,
								rarity,
								icon: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-5 h-5" })
							}, ach.id);
						})
					})
				]
			}),
			tab === "history" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap gap-2",
					children: [
						{
							id: "all",
							label: "All Events"
						},
						{
							id: "xp",
							label: "XP Earned"
						},
						{
							id: "level_up",
							label: "Level-Ups"
						},
						{
							id: "achievement",
							label: "Achievements"
						},
						{
							id: "milestone",
							label: "Milestones"
						},
						{
							id: "attribute",
							label: "Manual Adjustments"
						}
					].map((opt) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setHistoryFilter(opt.id),
						className: `px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${historyFilter === opt.id ? "border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]"}`,
						children: opt.label
					}, opt.id))
				}), filteredHistory.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					subtle: true,
					className: "p-6 text-center text-xs text-[#6B7280]",
					children: "No recorded events in this category yet. Complete real activities to build your auditable progression ledger."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "divide-y divide-[#E5E7EB]",
					children: filteredHistory.slice(0, 60).map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-4 px-4 py-3 text-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[#111111] font-medium truncate",
								children: item.title
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280] truncate",
								children: [
									item.detail,
									" ·",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono tabular-nums",
										children: item.localDate
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: `font-mono text-xs font-semibold tabular-nums shrink-0 ${item.kind === "level_up" || item.kind === "achievement" ? "text-[#C92F3A]" : "text-[#111111]"}`,
							children: item.badgeText
						})]
					}, item.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(inspectKey),
				onClose: () => setInspectKey(null),
				title: inspectKey ? `${getAttributeName(inspectKey)} Ledger` : "Attribute Details",
				children: inspectKey && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#6B7280]",
							children: "Related XP events"
						}), inspectedAttrEvents.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "No XP events linked to this attribute yet."
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-lg",
							children: inspectedAttrEvents.map((ev) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-3 px-3 py-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[#111111] truncate",
										children: ev.reason
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "font-mono text-[#6B7280]",
										children: getXpEventLocalDate(ev)
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono font-semibold text-[#C92F3A] shrink-0",
									children: [
										"+",
										ev.amount,
										" XP"
									]
								})]
							}, ev.id))
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#6B7280]",
							children: "Attribute point history"
						}), inspectedAttrHistory.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "No point changes recorded yet."
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-lg",
							children: inspectedAttrHistory.map((h) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-3 px-3 py-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[#111111] truncate",
										children: h.reason
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-[#6B7280] capitalize",
										children: [
											h.source,
											" · ",
											h.timestamp.slice(0, 10)
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono font-medium text-[#111111] shrink-0",
									children: [h.delta > 0 ? `+${h.delta}` : h.delta, " pts"]
								})]
							}, h.id))
						})]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(selectedKey),
				onClose: () => setSelectedKey(null),
				title: selectedKey ? `Adjust ${getAttributeName(selectedKey)}` : "Adjust attribute",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleAdjust,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Point adjustment (positive or negative)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							required: true,
							value: delta,
							onChange: (e) => setDelta(Number(e.target.value) || 0),
							className: "font-mono tabular-nums"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Reason (logged to audit history)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "e.g., Completed offline certification exam",
							value: reason,
							onChange: (e) => setReason(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							className: "w-full",
							children: "Save Adjustment"
						})
					]
				})
			})
		]
	});
};
export { AttributesView };
