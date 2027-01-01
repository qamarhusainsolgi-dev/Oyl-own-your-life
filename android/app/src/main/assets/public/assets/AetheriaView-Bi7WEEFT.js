import { $ as getXpEventLocalDate, Bt as Shield, C as AETHERIA_KINGDOMS, Dt as SegmentedTabs, E as useEvolve, Gt as Crown, Kt as Compass, O as playHabitCompleteChime, Qt as createLucideIcon, Rt as Sparkles, S as AETHERIA_CODEX, T as GREYWATCH_MARCH_NODES, Tt as ProgressBar, Yt as BookOpen, Zt as ArrowRight, _ as isCodexUnlocked, at as getAttributeName, b as purchaseMarketItem, c as claimDailyAetherContract, d as evaluateDailyAetherContract, en as require_react, f as formatConcordCurrency, g as getUnlockedCodexCount, h as getTopAlignedKingdom, i as MEDIA_ASSETS, jt as require_jsx_runtime, kt as Surface, l as computeAetherResonance, lt as getTodayDateString, m as getKingdomAlignment, p as getEquippedCosmetics, q as triggerLightHaptic, qt as Check, s as applyDispatchChoice, st as getPastDateString, t as computeConsistencyInsights, tn as __toESM, u as equipMarketItem, v as isNodeUnlocked, w as AETHERIA_MARKET_ITEMS, wt as PageContainer, x as saveAetheriaProgress, y as loadAetheriaProgress, yt as Button } from "./index-EdEQTjos.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lock = createLucideIcon("lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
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
// src/views/AetheriaView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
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
	const [tab, setTab] = import_react.useState("map");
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
					className: "flex flex-wrap items-start justify-between gap-4",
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
								children: [dailyContract.habitDone && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "1 Habit today"]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium border ${dailyContract.focusedEffortDone ? dailyContract.claimed ? "border-[#047857]/30 bg-white/70 text-[#047857]" : "border-[#6EE7B7]/40 bg-[#047857]/25 text-[#A7F3D0]" : "border-white/15 bg-white/8 text-white/80"}`,
								children: [dailyContract.focusedEffortDone && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "1 Skill, study, workout, or quest"]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "shrink-0",
						children: dailyContract.claimed ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-[#047857] text-white px-4 py-2 text-xs font-semibold",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Sealed Today"]
						}) : dailyContract.ready ? /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							size: "sm",
							onClick: handleClaimContract,
							className: "rounded-full px-5 shadow-[0_6px_18px_rgba(229,62,77,0.35)]",
							children: "Claim Reward"
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [!dailyContract.habitDone && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("habits"),
								className: "min-h-[38px] px-3.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/18 text-xs font-medium text-white transition-colors",
								children: "Open Habits"
							}), !dailyContract.focusedEffortDone && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("skills"),
								className: "min-h-[38px] px-3.5 rounded-full bg-[#E53E4D] hover:bg-[#C92F3A] text-xs font-semibold text-white transition-colors",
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
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Aetheria sections",
				value: tab,
				onChange: (next) => {
					setTab(next);
					setDispatchFeedback(null);
					setMarketFeedback(null);
				},
				items: [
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
						label: `Codex`
					},
					{
						id: "market",
						label: "Market"
					}
				]
			}),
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
