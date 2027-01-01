import { Et as EmptyState, Ft as Surface, It as Textarea, Kt as Snowflake, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, Xt as Plus, Zt as Flame, _t as ConfirmationDialog, dt as getAttributeName, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, lt as computeHabitStreak, nn as Check, pt as getPastDateString, sn as createLucideIcon, st as ATTRIBUTE_DEFINITIONS, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Archive } from "./archive-Bcayk3nb.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Ellipsis = createLucideIcon("ellipsis", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "1",
		key: "41hilf"
	}],
	["circle", {
		cx: "19",
		cy: "12",
		r: "1",
		key: "1wjl8i"
	}],
	["circle", {
		cx: "5",
		cy: "12",
		r: "1",
		key: "1pcz8c"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingDown = createLucideIcon("trending-down", [["path", {
	d: "M16 17h6v-6",
	key: "t6n2it"
}], ["path", {
	d: "m22 17-8.5-8.5-5 5L2 7",
	key: "x473p"
}]]);
// src/views/HabitsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var HabitsView = () => {
	const { data, addHabit, updateHabit, toggleHabitToday, markHabitSkipped, logHabitProgress, reduceHabitTarget, archiveHabit, deleteHabit, habitCelebrationKey, lastCelebratedHabitId, streak, streakFreeze, streakProtection, useStreakFreeze, toggleStreakFreezeAutoProtect, awardXp } = useEvolve();
	const summaryPulseClass = habitCelebrationKey > 0 ? habitCelebrationKey % 2 === 0 ? "oyl-celebrate-card-dark-a" : "oyl-celebrate-card-dark-b" : "";
	const [showArchived, setShowArchived] = import_react.useState(false);
	const [modalOpen, setModalOpen] = import_react.useState(false);
	const [editingHabit, setEditingHabit] = import_react.useState(null);
	const [confirmDelete, setConfirmDelete] = import_react.useState(null);
	const [openMenuHabitId, setOpenMenuHabitId] = import_react.useState(null);
	const [title, setTitle] = import_react.useState("");
	const [description, setDescription] = import_react.useState("");
	const [category, setCategory] = import_react.useState("Discipline");
	const [attributeKey, setAttributeKey] = import_react.useState("discipline");
	const [xpReward, setXpReward] = import_react.useState(20);
	const [targetDaysPerWeek, setTargetDaysPerWeek] = import_react.useState(5);
	const [trackingMode, setTrackingMode] = import_react.useState("completion");
	const [targetValue, setTargetValue] = import_react.useState(20);
	const [unit, setUnit] = import_react.useState("pages");
	import_react.useEffect(() => {
		if (!openMenuHabitId) return;
		const onDocClick = () => setOpenMenuHabitId(null);
		const onKey = (e) => {
			if (e.key === "Escape") setOpenMenuHabitId(null);
		};
		window.addEventListener("click", onDocClick);
		window.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("click", onDocClick);
			window.removeEventListener("keydown", onKey);
		};
	}, [openMenuHabitId]);
	const today = getTodayDateString();
	const last7 = Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i));
	const activeHabits = data.habits.filter((h) => !h.archived);
	const filtered = data.habits.filter((h) => Boolean(h.archived) === showArchived);
	const dailyCompletions = last7.map((dateStr) => activeHabits.filter((h) => data.habitLogs.some((l) => l.habitId === h.id && l.date === dateStr && l.completed)).length);
	const weeklyCompletedTotal = dailyCompletions.reduce((sum, n) => sum + n, 0);
	const weeklyTargetTotal = activeHabits.reduce((sum, h) => sum + Math.max(1, h.targetDaysPerWeek), 0);
	const overallConsistencyPct = weeklyTargetTotal > 0 ? Math.min(100, Math.round(weeklyCompletedTotal / weeklyTargetTotal * 100)) : 0;
	const maxDaily = Math.max(1, ...dailyCompletions);
	const sparklinePoints = dailyCompletions.map((val, idx) => {
		return `${Math.round(idx / Math.max(1, dailyCompletions.length - 1) * 112) + 4},${Math.round(32 - val / maxDaily * 24)}`;
	}).join(" ");
	const openCreate = () => {
		setEditingHabit(null);
		setTitle("");
		setDescription("");
		setCategory("Discipline");
		setAttributeKey("discipline");
		setXpReward(20);
		setTargetDaysPerWeek(5);
		setTrackingMode("completion");
		setTargetValue(20);
		setUnit("pages");
		setModalOpen(true);
	};
	const openEdit = (habit) => {
		setOpenMenuHabitId(null);
		setEditingHabit(habit);
		setTitle(habit.title);
		setDescription(habit.description ?? "");
		setCategory(habit.category);
		setAttributeKey(habit.attributeKey);
		setXpReward(habit.xpReward);
		setTargetDaysPerWeek(habit.targetDaysPerWeek);
		setTrackingMode(habit.trackingMode ?? "completion");
		setTargetValue(habit.targetValue ?? 20);
		setUnit(habit.unit ?? "pages");
		setModalOpen(true);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		if (editingHabit) updateHabit(editingHabit.id, {
			title,
			description,
			category,
			attributeKey,
			xpReward,
			targetDaysPerWeek,
			trackingMode,
			targetValue: trackingMode === "completion" ? void 0 : targetValue,
			unit: trackingMode === "quantity" ? unit : void 0
		});
		else addHabit({
			title,
			description,
			category,
			attributeKey,
			xpReward,
			targetDaysPerWeek,
			trackingMode,
			targetValue: trackingMode === "completion" ? void 0 : targetValue,
			unit: trackingMode === "quantity" ? unit : void 0
		});
		setEditingHabit(null);
		setModalOpen(false);
	};
	const renderMoreMenu = (habit, menuOpen, openMenuUpward, wrapperClassName = "relative shrink-0") => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: wrapperClassName,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			"aria-label": `More actions for ${habit.title}`,
			"aria-haspopup": "menu",
			"aria-expanded": menuOpen,
			onClick: (e) => {
				e.stopPropagation();
				setOpenMenuHabitId(menuOpen ? null : habit.id);
			},
			className: "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Ellipsis, { className: "w-4 h-4" })
		}), menuOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			role: "menu",
			onClick: (e) => e.stopPropagation(),
			className: `absolute right-0 z-40 w-48 rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-[0_12px_32px_rgba(17,17,17,0.14)] ${openMenuUpward ? "bottom-full mb-1.5" : "top-full mt-1.5"}`,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					role: "menuitem",
					onClick: () => openEdit(habit),
					className: "w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] text-left",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5 text-[#6B7280]" }), "Edit habit"]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					role: "menuitem",
					onClick: () => {
						setOpenMenuHabitId(null);
						reduceHabitTarget(habit.id);
					},
					className: "w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] text-left",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "w-3.5 h-3.5 text-[#6B7280]" }), "Ease target gently"]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					role: "menuitem",
					onClick: () => {
						setOpenMenuHabitId(null);
						archiveHabit(habit.id, !habit.archived);
					},
					className: "w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] text-left",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Archive, { className: "w-3.5 h-3.5 text-[#6B7280]" }), habit.archived ? "Restore habit" : "Archive habit"]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "my-1 border-t border-[#E5E7EB]" }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					role: "menuitem",
					onClick: () => {
						setOpenMenuHabitId(null);
						setConfirmDelete(habit);
					},
					className: "w-full flex items-center gap-2.5 px-3 min-h-[44px] rounded-lg text-xs font-medium text-[#C92F3A] hover:bg-[#FCEEEF] text-left",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), "Delete habit"]
				})
			]
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Habits & Discipline",
				subtitle: "Build steady routines at your own pace. Your next opportunity always starts today.",
				action: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					onClick: openCreate,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), "New Habit"]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Habit filter",
				value: showArchived ? "archived" : "active",
				onChange: (v) => setShowArchived(v === "archived"),
				items: [{
					id: "active",
					label: `Active (${data.habits.filter((h) => !h.archived).length})`
				}, {
					id: "archived",
					label: `Archived (${data.habits.filter((h) => h.archived).length})`
				}]
			}),
			!showArchived && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-4 sm:p-5 space-y-3.5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-5 h-5" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0 space-y-0.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-baseline gap-2 flex-wrap",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-sm font-semibold text-[#111111]",
										children: "Streak Freeze"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-mono tabular-nums text-[#1D4ED8]",
										children: [
											streakFreeze.available,
											"/",
											streakFreeze.maxCapacity,
											" ready"
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280] leading-relaxed",
									children: [
										"Protect your ",
										streak,
										"-day streak when life interrupts. ",
										streakProtection.nextMilestoneHint,
										"."
									]
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [
								streakProtection.canRescueYesterday && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									size: "sm",
									onClick: () => useStreakFreeze(streakProtection.yesterdayDate),
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-3.5 h-3.5" }),
										"Rescue Yesterday (",
										streakProtection.rescuableStreak,
										"d)"
									]
								}),
								!streakProtection.canRescueYesterday && streakProtection.isTodayFrozen && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-3.5 h-3.5" }), "Today protected"]
								}),
								!streakProtection.canRescueYesterday && !streakProtection.isTodayFrozen && streakProtection.canProtectToday && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => useStreakFreeze(streakProtection.todayDate),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-3.5 h-3.5 text-[#1D4ED8]" }), "Protect Today"]
								})
							]
						})]
					}),
					streakProtection.nextMilestoneProgressLabel && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[11px] text-[#6B7280]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Next freeze progress" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono tabular-nums text-[#111111]",
								children: streakProtection.nextMilestoneProgressLabel
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
							value: streakProtection.nextMilestonePercent,
							max: 100,
							heightClass: "h-1.5",
							accent: false
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5 min-w-0 flex-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								id: "streak-auto-freeze-label",
								className: "text-xs font-medium text-[#111111]",
								children: "Auto-use on missed day"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#6B7280]",
								children: "Automatically protects yesterday if you open OYL after missing a day while holding a freeze."
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							role: "switch",
							"aria-checked": streakProtection.armedForMissedDay,
							"aria-labelledby": "streak-auto-freeze-label",
							onClick: toggleStreakFreezeAutoProtect,
							className: `relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors before:content-[''] before:absolute before:-inset-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${streakProtection.armedForMissedDay ? "bg-[#1D4ED8]" : "bg-[#D1D5DB]"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${streakProtection.armedForMissedDay ? "translate-x-6" : "translate-x-1"}` })
						})]
					})
				]
			}),
			filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
				title: showArchived ? "No archived habits" : "No active habits yet",
				description: "Keep habits small and repeatable. You can lower targets gently anytime without losing progress.",
				action: !showArchived ? /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					size: "sm",
					onClick: openCreate,
					children: "Create First Habit"
				}) : void 0
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [filtered.map((habit, index) => {
					const todayLog = data.habitLogs.find((l) => l.habitId === habit.id && l.date === today);
					const doneToday = Boolean(todayLog?.completed);
					const skippedToday = Boolean(todayLog?.skipped);
					const weeklyDone = last7.filter((d) => data.habitLogs.some((l) => l.habitId === habit.id && l.date === d && l.completed)).length;
					const weeklySkipped = last7.filter((d) => data.habitLogs.some((l) => l.habitId === habit.id && l.date === d && l.skipped)).length;
					const habitStreak = computeHabitStreak(data.habitLogs, habit.id, streakProtection.frozenDates);
					const consistencyPct = Math.min(100, Math.round(weeklyDone / Math.max(1, habit.targetDaysPerWeek) * 100));
					const freqLabel = habit.targetDaysPerWeek === 7 ? "Daily (7/wk)" : `${habit.targetDaysPerWeek} days/wk`;
					const mode = habit.trackingMode ?? "completion";
					const menuOpen = openMenuHabitId === habit.id;
					const rescueKey = `habit_rescue_${habit.id}_${today}`;
					const rescued = data.xpEvents.some((ev) => ev.idempotencyKey === rescueKey);
					const openMenuUpward = filtered.length > 1 && index === filtered.length - 1;
					return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: `p-4 sm:p-5 space-y-4 relative ${menuOpen ? "z-30" : ""}`,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5 min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "text-base font-semibold leading-snug text-[#111111] break-words min-w-0",
											children: habit.title
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: `shrink-0 font-mono text-xs font-semibold tabular-nums px-1.5 py-0.5 -mx-1.5 rounded-md ${habitCelebrationKey > 0 && lastCelebratedHabitId === habit.id ? habitCelebrationKey % 2 === 0 ? "text-[#C92F3A] bg-[#FCEEEF] oyl-celebrate-badge-a" : "text-[#C92F3A] bg-[#FCEEEF] oyl-celebrate-badge-b" : "text-[#C92F3A]"}`,
											children: [
												"+",
												habit.xpReward,
												" XP"
											]
										})]
									}),
									habit.description && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] leading-relaxed break-words",
										children: habit.description
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] leading-relaxed break-words",
										children: (() => {
											const attrName = getAttributeName(habit.attributeKey);
											const showCategory = habit.category.trim().toLowerCase() !== attrName.trim().toLowerCase();
											return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
												showCategory && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: habit.category }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													"aria-hidden": "true",
													children: " · "
												})] }),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: attrName }),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													"aria-hidden": "true",
													children: " · "
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: freqLabel }),
												mode !== "completion" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													"aria-hidden": "true",
													children: " · "
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
													"Target ",
													habit.targetValue,
													" ",
													habit.unit ?? ""
												] })] })
											] });
										})()
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2.5 pt-3 border-t border-[#E8E6F0]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-mono font-semibold tabular-nums text-[#111111]",
											children: [consistencyPct, "%"]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[#6B7280] font-mono tabular-nums",
											children: [
												weeklyDone,
												"/",
												habit.targetDaysPerWeek,
												" this wk",
												weeklySkipped > 0 ? ` · ${weeklySkipped} skipped` : ""
											]
										})]
									}), habitStreak > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1 rounded-md bg-[#FCEEEF] px-1.5 py-0.5 text-[11px] font-mono font-semibold tabular-nums text-[#C92F3A] shrink-0",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Flame, {
												className: "w-3 h-3 shrink-0",
												"aria-hidden": "true"
											}),
											habitStreak,
											"d streak"
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "grid grid-cols-7 gap-1 sm:gap-1.5",
									children: last7.map((dateStr) => {
										const log = data.habitLogs.find((l) => l.habitId === habit.id && l.date === dateStr);
										const active = Boolean(log?.completed);
										const skipped = Boolean(log?.skipped);
										const frozen = !active && streakProtection.frozenDates.includes(dateStr);
										const parsed = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
										const dayInitial = Number.isNaN(parsed.getTime()) ? dateStr.slice(8) : [
											"S",
											"M",
											"T",
											"W",
											"T",
											"F",
											"S"
										][parsed.getDay()];
										return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => toggleHabitToday(habit.id, dateStr),
											"aria-label": `${habit.title} on ${dateStr}${active ? " (completed)" : frozen ? " (protected by Streak Freeze)" : skipped ? " (skipped)" : ""}`,
											title: `${dateStr}${active ? " (Completed)" : frozen ? " (Protected by Streak Freeze)" : skipped ? " (Skipped — no penalty)" : " (Open)"}`,
											className: "flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-lg hover:bg-[#FAFAFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[11px] font-mono tabular-nums transition-colors border ${active ? "bg-[#E5484D] border-[#E5484D] text-white" : frozen ? "bg-[#EFF6FF] border-[#93C5FD] text-[#1D4ED8]" : skipped ? "bg-[#F3F4F6] border-[#D1D5DB] text-[#4B5563] border-dashed" : dateStr === today ? "bg-[#FCEEEF]/50 border-[#E5484D] text-[#C92F3A]" : "bg-[#FAFAFA] border-[#E5E7EB] text-[#6B7280]"}`,
												children: active ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : frozen ? /* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-3.5 h-3.5" }) : skipped ? "—" : dateStr.slice(8)
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `text-[10px] font-medium leading-none ${dateStr === today ? "text-[#C92F3A]" : "text-[#6B7280]"}`,
												children: dayInitial
											})]
										}, dateStr);
									})
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "pt-3 border-t border-[#E8E6F0]",
								children: mode === "completion" ? doneToday ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										size: "sm",
										variant: "secondary",
										onClick: () => toggleHabitToday(habit.id),
										className: "min-h-[44px] flex-1 sm:flex-initial sm:min-w-[140px]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4" }), "Completed"]
									}), renderMoreMenu(habit, menuOpen, openMenuUpward)]
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col sm:flex-row sm:items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 flex-1 min-w-0 sm:contents",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
											size: "sm",
											variant: "primary",
											onClick: () => toggleHabitToday(habit.id),
											className: "min-h-[44px] flex-1 sm:flex-initial sm:min-w-[132px] whitespace-nowrap",
											children: "Mark Done"
										}), renderMoreMenu(habit, menuOpen, openMenuUpward, "relative shrink-0 sm:order-last sm:ml-auto")]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-2 sm:flex sm:items-center gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
											size: "sm",
											variant: rescued ? "secondary" : "outline",
											disabled: rescued,
											onClick: () => awardXp({
												sourceId: rescueKey,
												sourceType: "habit",
												sourceModule: "habits",
												idempotencyKey: rescueKey,
												amount: 5,
												reason: `2-min rescue rep: ${habit.title}`,
												attributeKey: habit.attributeKey
											}),
											className: "min-h-[44px] whitespace-nowrap",
											children: rescued ? "2m Saved" : "2-Min"
										}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
											size: "sm",
											variant: skippedToday ? "secondary" : "outline",
											onClick: () => markHabitSkipped(habit.id),
											className: "min-h-[44px] whitespace-nowrap",
											children: skippedToday ? "Skipped" : "Skip"
										})]
									})]
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center gap-2.5 min-w-0",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "w-24 shrink-0",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
													type: "number",
													min: 0,
													value: todayLog?.value ?? 0,
													onChange: (e) => logHabitProgress(habit.id, Math.max(0, Number(e.target.value) || 0)),
													className: "min-h-[44px] text-xs font-mono tabular-nums",
													"aria-label": `Today's ${habit.unit ?? "value"} for ${habit.title}`
												})
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xs font-medium text-[#6B7280]",
												children: habit.unit
											}),
											doneToday && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1 text-xs font-semibold text-[#C92F3A]",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Done"]
											})
										]
									}), renderMoreMenu(habit, menuOpen, openMenuUpward)]
								})
							})
						]
					}, habit.id);
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-[11px] text-[#6B7280] px-1",
					children: "Tap any day to toggle · Check = completed · Snowflake = Streak Freeze · Dashed — = skipped"
				})]
			}),
			!showArchived && activeHabits.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: `rounded-2xl border border-[#2C2C34] bg-gradient-to-br from-[#101426] via-[#15152A] to-[#231220] text-white p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_10px_28px_rgba(16,20,38,0.22)] ${summaryPulseClass}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-1 min-w-0",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-white/65",
							children: "Weekly consistency"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-3xl font-mono font-semibold tabular-nums",
							children: [overallConsistencyPct, "%"]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-white/70 font-mono tabular-nums",
							children: [
								weeklyCompletedTotal,
								" / ",
								weeklyTargetTotal,
								" completions (last 7 days)"
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
					width: "120",
					height: "40",
					viewBox: "0 0 120 40",
					className: "shrink-0",
					role: "img",
					"aria-label": "7-day habit completion trend",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("polyline", {
						fill: "none",
						stroke: "#E5484D",
						strokeWidth: "2.5",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						points: sparklinePoints
					}), dailyCompletions.map((val, idx) => {
						const cx = Math.round(idx / Math.max(1, dailyCompletions.length - 1) * 112) + 4;
						const cy = Math.round(32 - val / maxDaily * 24);
						return /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx,
							cy,
							r: "3",
							fill: val > 0 ? "#E5484D" : "#3F3F46"
						}, last7[idx]);
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: modalOpen,
				onClose: () => setModalOpen(false),
				title: editingHabit ? "Edit habit" : "Create new habit",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Habit title"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "e.g., Read 15 pages before sleep",
							value: title,
							onChange: (e) => setTitle(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Description (optional)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 2,
							placeholder: "Short cue or reminder, e.g., Keep book on pillow",
							value: description,
							onChange: (e) => setDescription(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-medium text-[#6B7280] mb-1",
								children: "Attribute"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Select, {
								value: attributeKey,
								onChange: (e) => setAttributeKey(e.target.value),
								children: ATTRIBUTE_DEFINITIONS.map((def) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: def.key,
									children: def.name
								}, def.key))
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-medium text-[#6B7280] mb-1",
								children: "Tracking mode"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: trackingMode,
								onChange: (e) => setTrackingMode(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "completion",
										children: "Done / not done"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "duration",
										children: "Duration (minutes)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "quantity",
										children: "Quantity (custom unit)"
									})
								]
							})] })]
						}),
						trackingMode !== "completion" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-medium text-[#6B7280] mb-1",
								children: "Daily target"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								min: 1,
								value: targetValue,
								onChange: (e) => setTargetValue(Number(e.target.value) || 1)
							})] }), trackingMode === "quantity" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-medium text-[#6B7280] mb-1",
								children: "Unit"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "pages, steps, reps",
								value: unit,
								onChange: (e) => setUnit(e.target.value)
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-medium text-[#6B7280] mb-1",
									children: "Days / wk"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 1,
									max: 7,
									value: targetDaysPerWeek,
									onChange: (e) => setTargetDaysPerWeek(Number(e.target.value) || 5)
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-medium text-[#6B7280] mb-1",
									children: "XP reward"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 5,
									max: 200,
									value: xpReward,
									onChange: (e) => setXpReward(Number(e.target.value) || 20)
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "col-span-2 sm:col-span-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs font-medium text-[#6B7280] mb-1",
										children: "Category"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										value: category,
										onChange: (e) => setCategory(e.target.value)
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							className: "w-full",
							children: editingHabit ? "Save Changes" : "Save Habit"
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ConfirmationDialog, {
				open: Boolean(confirmDelete),
				title: "Delete habit?",
				message: `Delete "${confirmDelete?.title ?? ""}"? Consider archiving instead to keep your list clean while preserving visibility. Past XP events will not be removed.`,
				confirmLabel: "Confirm Delete",
				onCancel: () => setConfirmDelete(null),
				onConfirm: () => {
					if (confirmDelete) deleteHabit(confirmDelete.id);
					setConfirmDelete(null);
				}
			})
		]
	});
};
export { HabitsView };
