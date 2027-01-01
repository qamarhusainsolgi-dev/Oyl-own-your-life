import { Ft as Surface, Gt as Sparkles, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Tt as Button, bt as ProgressRing, ht as getTodayDateString, it as getXpEventLocalDate, j as useEvolve, jt as ProgressBar, ln as require_react, p as getEquippedCosmetics, pt as getPastDateString, st as ATTRIBUTE_DEFINITIONS, un as __toESM, y as loadAetheriaProgress } from "./index-CJ8W4-bJ.js";
import { t as Download } from "./download-BUcPqfzv.js";
import { n as OylLineChart, t as OylBarChart } from "./Charts-DdL1HPqQ.js";
// src/utils/chronicleExport.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function drawRoundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + w - r, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + r);
	ctx.lineTo(x + w, y + h - r);
	ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	ctx.lineTo(x + r, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}
/**
* Generates an obsidian/crimson/gold 1080x1350 PNG Weekly Chronicle card
* completely offline using HTML5 Canvas — zero network dependencies.
*/
function exportWeeklyChroniclePng(card) {
	const width = 1080;
	const height = 1350;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const bg = ctx.createLinearGradient(0, 0, width, height);
	bg.addColorStop(0, "#0E1224");
	bg.addColorStop(.55, "#12101F");
	bg.addColorStop(1, "#26101B");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, width, height);
	const glow = ctx.createRadialGradient(width * .5, 180, 40, width * .5, 180, 520);
	glow.addColorStop(0, "rgba(229, 62, 77, 0.30)");
	glow.addColorStop(1, "rgba(229, 62, 77, 0)");
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, width, 680);
	ctx.strokeStyle = "rgba(252, 211, 77, 0.32)";
	ctx.lineWidth = 3;
	drawRoundedRect(ctx, 48, 48, 984, 1254, 36);
	ctx.stroke();
	ctx.fillStyle = "#FCD34D";
	ctx.font = "700 26px system-ui, -apple-system, sans-serif";
	ctx.fillText("OYL  ·  WEEKLY CHRONICLE", 100, 145);
	ctx.fillStyle = "rgba(255,255,255,0.65)";
	ctx.font = "500 24px ui-monospace, Menlo, monospace";
	ctx.fillText(card.weekLabel, 100, 188);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = "800 68px system-ui, -apple-system, sans-serif";
	ctx.fillText(card.displayName.slice(0, 20), 100, 305);
	ctx.fillStyle = "#FF7B80";
	ctx.font = "600 30px system-ui, -apple-system, sans-serif";
	ctx.fillText(`Level ${card.level}  ·  ${card.titleLabel}`, 100, 355);
	drawRoundedRect(ctx, 100, 420, 880, 210, 28);
	ctx.fillStyle = "rgba(255,255,255,0.06)";
	ctx.fill();
	ctx.strokeStyle = "rgba(255,255,255,0.12)";
	ctx.lineWidth = 2;
	ctx.stroke();
	ctx.fillStyle = "rgba(255,255,255,0.65)";
	ctx.font = "600 24px system-ui, -apple-system, sans-serif";
	ctx.fillText("XP EARNED THIS WEEK", 148, 486);
	ctx.fillStyle = "#FCD34D";
	ctx.font = "800 88px ui-monospace, Menlo, monospace";
	ctx.fillText(`+${card.weeklyXp.toLocaleString()} XP`, 148, 582);
	const stats = [
		{
			label: "ACTIVE DAYS",
			value: `${card.activeDays} / 7`
		},
		{
			label: "CURRENT STREAK",
			value: `${card.streak} d`
		},
		{
			label: "HABITS DONE",
			value: `${card.habitsCompleted}`
		},
		{
			label: "SKILL MINUTES",
			value: `${card.skillMinutes}m`
		}
	];
	const cardW = 424;
	const cardH = 185;
	stats.forEach((stat, idx) => {
		const col = idx % 2;
		const row = Math.floor(idx / 2);
		const x = 100 + col * 456;
		const y = 668 + row * 213;
		drawRoundedRect(ctx, x, y, cardW, cardH, 24);
		ctx.fillStyle = "rgba(255,255,255,0.05)";
		ctx.fill();
		ctx.strokeStyle = "rgba(255,255,255,0.10)";
		ctx.stroke();
		ctx.fillStyle = "rgba(255,255,255,0.6)";
		ctx.font = "600 22px system-ui, -apple-system, sans-serif";
		ctx.fillText(stat.label, x + 36, y + 66);
		ctx.fillStyle = "#FFFFFF";
		ctx.font = "700 58px ui-monospace, Menlo, monospace";
		ctx.fillText(stat.value, x + 36, y + 140);
	});
	drawRoundedRect(ctx, 100, 1098, 880, 118, 24);
	ctx.fillStyle = "rgba(229, 62, 77, 0.16)";
	ctx.fill();
	ctx.strokeStyle = "rgba(229, 62, 77, 0.45)";
	ctx.stroke();
	ctx.fillStyle = "#FDE68A";
	ctx.font = "700 24px system-ui, -apple-system, sans-serif";
	ctx.fillText("AETHERIA  ·  GREYWATCH MARCH", 142, 1148);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = "600 28px ui-monospace, Menlo, monospace";
	ctx.fillText(`${card.aetheriaStanding} Standing   ·   ${card.aetheriaMarks} M Purse`, 142, 1190);
	ctx.fillStyle = "rgba(255,255,255,0.45)";
	ctx.font = "500 22px system-ui, -apple-system, sans-serif";
	ctx.fillText("Plan. Progress. Level Up.  —  Own Your Life", 100, 1272);
	const link = document.createElement("a");
	link.download = `oyl-chronicle-${card.weekLabel.replace(/[^0-9-]/g, "") || "week"}.png`;
	link.href = canvas.toDataURL("image/png");
	link.click();
}
// src/views/AnalyticsView.tsx
var import_jsx_runtime = require_jsx_runtime();
var RANGE_META = {
	"7d": {
		days: 7,
		label: "7 days",
		shortLabel: "7D"
	},
	"30d": {
		days: 30,
		label: "30 days",
		shortLabel: "30D"
	},
	"90d": {
		days: 90,
		label: "90 days",
		shortLabel: "90D"
	},
	"1y": {
		days: 365,
		label: "1 year",
		shortLabel: "1Y"
	}
};
function bucketSeries(dates, valueByDate, range) {
	if (range === "7d") return dates.map((d) => ({
		label: d.slice(5),
		value: valueByDate.get(d) ?? 0
	}));
	if (range === "1y") {
		const monthTotals = /* @__PURE__ */ new Map();
		for (const d of dates) {
			const m = d.slice(0, 7);
			monthTotals.set(m, (monthTotals.get(m) ?? 0) + (valueByDate.get(d) ?? 0));
		}
		return Array.from(monthTotals.entries()).map(([m, value]) => ({
			label: m.slice(5),
			value
		}));
	}
	const bucketCount = range === "30d" ? 10 : 12;
	const bucketSize = Math.ceil(dates.length / bucketCount);
	const buckets = [];
	for (let i = 0; i < dates.length; i += bucketSize) {
		const slice = dates.slice(i, i + bucketSize);
		const sum = slice.reduce((acc, d) => acc + (valueByDate.get(d) ?? 0), 0);
		buckets.push({
			label: slice[0].slice(5),
			value: sum
		});
	}
	return buckets;
}
var AnalyticsView = () => {
	const { data, totalXp, streak, levelInfo } = useEvolve();
	const [range, setRange] = import_react.useState("7d");
	const currency = data.preferences.currencySymbol || "$";
	const currentMonth = getTodayDateString().slice(0, 7);
	const rangeMeta = RANGE_META[range];
	const { rangeDates, prevRangeDates } = import_react.useMemo(() => {
		const total = rangeMeta.days;
		return {
			rangeDates: Array.from({ length: total }, (_, i) => getPastDateString(total - 1 - i)),
			prevRangeDates: Array.from({ length: total }, (_, i) => getPastDateString(total * 2 - 1 - i))
		};
	}, [rangeMeta.days]);
	const xpByDate = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const ev of data.xpEvents) {
			const d = getXpEventLocalDate(ev);
			map.set(d, (map.get(d) ?? 0) + ev.amount);
		}
		return map;
	}, [data.xpEvents]);
	const activityByDate = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		const bump = (d) => map.set(d, (map.get(d) ?? 0) + 1);
		for (const l of data.habitLogs) if (l.completed) bump(l.date);
		for (const t of data.dailyPlanTasks) if (t.completed) bump(t.date);
		for (const s of data.studySessions) bump(s.date);
		for (const w of data.workouts) bump(w.date);
		for (const j of data.journalEntries) bump(j.date);
		return map;
	}, [
		data.habitLogs,
		data.dailyPlanTasks,
		data.studySessions,
		data.workouts,
		data.journalEntries
	]);
	const rangeXpSeries = import_react.useMemo(() => bucketSeries(rangeDates, xpByDate, range), [
		rangeDates,
		xpByDate,
		range
	]);
	const rangeActivitySeries = import_react.useMemo(() => bucketSeries(rangeDates, activityByDate, range), [
		rangeDates,
		activityByDate,
		range
	]);
	const rangeXpTotals = import_react.useMemo(() => {
		const currentSum = rangeDates.reduce((sum, d) => sum + (xpByDate.get(d) ?? 0), 0);
		const prevSum = prevRangeDates.reduce((sum, d) => sum + (xpByDate.get(d) ?? 0), 0);
		return {
			currentSum,
			prevSum,
			growthPercent: prevSum > 0 ? Math.round((currentSum - prevSum) / prevSum * 100) : null
		};
	}, [
		rangeDates,
		prevRangeDates,
		xpByDate
	]);
	const attrBars = import_react.useMemo(() => {
		return ATTRIBUTE_DEFINITIONS.map((def) => {
			const found = data.attributes.find((a) => a.key === def.key);
			return {
				label: def.shortName,
				value: found?.score ?? 0
			};
		});
	}, [data.attributes]);
	const metrics = import_react.useMemo(() => {
		const activeHabits = data.habits.filter((h) => !h.archived);
		const dateSet = new Set(rangeDates);
		const weeksInRange = Math.max(1, rangeMeta.days / 7);
		const periodTargetTotal = Math.round(activeHabits.reduce((sum, h) => sum + h.targetDaysPerWeek, 0) * weeksInRange);
		const periodHabitCompletions = data.habitLogs.filter((l) => l.completed && dateSet.has(l.date) && activeHabits.some((h) => h.id === l.habitId)).length;
		const habitRate = periodTargetTotal > 0 ? Math.min(100, Math.round(periodHabitCompletions / periodTargetTotal * 100)) : null;
		const avgGoalProgress = data.goals.length > 0 ? Math.round(data.goals.reduce((sum, g) => sum + g.progress, 0) / data.goals.length) : null;
		const completedMissions = data.missions.filter((m) => m.completed).length;
		const missionRate = data.missions.length > 0 ? Math.round(completedMissions / data.missions.length * 100) : null;
		const completedTasks = data.dailyPlanTasks.filter((t) => t.completed).length;
		const plannerRate = data.dailyPlanTasks.length > 0 ? Math.round(completedTasks / data.dailyPlanTasks.length * 100) : null;
		const periodStudy = data.studySessions.filter((s) => dateSet.has(s.date));
		const periodLearningMinutes = periodStudy.reduce((sum, s) => sum + s.durationMinutes, 0);
		const periodWorkouts = data.workouts.filter((w) => dateSet.has(w.date));
		const periodWorkoutMinutes = periodWorkouts.reduce((sum, w) => sum + w.durationMinutes, 0);
		const periodTasksCompleted = data.dailyPlanTasks.filter((t) => t.completed && dateSet.has(t.date)).length;
		const periodReflections = data.journalEntries.filter((j) => dateSet.has(j.date)).length;
		const learningObjectives = data.learningObjectives ?? [];
		const learningRate = learningObjectives.length > 0 ? Math.round(learningObjectives.filter((o) => o.completed).length / learningObjectives.length * 100) : periodStudy.length > 0 ? Math.min(100, Math.round(periodLearningMinutes / Math.max(60, rangeMeta.days * 15) * 100)) : null;
		const fitnessRate = periodWorkouts.length > 0 ? Math.min(100, Math.round(periodWorkouts.length / Math.max(3, Math.round(weeksInRange * 3)) * 100)) : null;
		const totalLearningMinutes = data.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0);
		const totalSkillMinutes = data.skills.reduce((sum, s) => sum + s.practiceMinutes, 0);
		const totalWorkoutMinutes = data.workouts.reduce((sum, w) => sum + w.durationMinutes, 0);
		const monthEntries = data.financeEntries.filter((e) => e.date.startsWith(currentMonth));
		const monthIncome = monthEntries.filter((e) => e.type === "income").reduce((sum, e) => sum + e.amount, 0);
		const monthExpense = monthEntries.filter((e) => e.type === "expense").reduce((sum, e) => sum + e.amount, 0);
		return {
			weeklyHabitCompletions: periodHabitCompletions,
			weeklyTargetTotal: periodTargetTotal,
			habitRate,
			avgGoalProgress,
			completedMissions,
			missionRate,
			completedTasks,
			plannerRate,
			learningRate,
			fitnessRate,
			weeklyLearningMinutes: periodLearningMinutes,
			weeklyStudySessions: periodStudy.length,
			weeklyWorkoutMinutes: periodWorkoutMinutes,
			weeklyWorkoutCount: periodWorkouts.length,
			weeklyTasksCompleted: periodTasksCompleted,
			weeklyReflections: periodReflections,
			totalLearningMinutes,
			totalSkillMinutes,
			totalWorkoutMinutes,
			monthIncome,
			monthExpense,
			monthNet: monthIncome - monthExpense,
			monthEntryCount: monthEntries.length
		};
	}, [
		data,
		rangeDates,
		rangeMeta.days,
		currentMonth
	]);
	const completedGoals = data.goals.filter((g) => g.completed).length;
	const completedHabits = data.habitLogs.filter((l) => l.completed).length;
	const activeCategoryRates = [
		{
			label: "Goals",
			value: metrics.avgGoalProgress,
			color: "text-[#4338CA]"
		},
		{
			label: "Habits",
			value: metrics.habitRate,
			color: "text-[#C92F3A]"
		},
		{
			label: "Learning",
			value: metrics.learningRate,
			color: "text-[#6D28D9]"
		},
		{
			label: "Fitness",
			value: metrics.fitnessRate,
			color: "text-[#059669]"
		}
	];
	const validRates = activeCategoryRates.map((item) => item.value).filter((v) => v !== null);
	const overallPercent = validRates.length > 0 ? Math.round(validRates.reduce((sum, n) => sum + n, 0) / validRates.length) : null;
	const aetheriaProgress = import_react.useMemo(() => loadAetheriaProgress(), []);
	const cosmetics = import_react.useMemo(() => getEquippedCosmetics(aetheriaProgress), [aetheriaProgress]);
	const weekDates = import_react.useMemo(() => Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i)), []);
	const weekDateSet = import_react.useMemo(() => new Set(weekDates), [weekDates]);
	const weeklyChronicle = import_react.useMemo(() => {
		const weeklyXp = weekDates.reduce((sum, d) => sum + (xpByDate.get(d) ?? 0), 0);
		const activeDays = weekDates.filter((d) => (activityByDate.get(d) ?? 0) > 0 || (xpByDate.get(d) ?? 0) > 0).length;
		const habitsCompleted = data.habitLogs.filter((l) => l.completed && weekDateSet.has(l.date)).length;
		const skillMinutes = data.skills.reduce((sum, s) => sum + s.practiceMinutes, 0);
		return {
			displayName: data.preferences.displayName,
			titleLabel: cosmetics.title?.titleLabel ?? levelInfo.rankTitle,
			level: levelInfo.level,
			weekLabel: `${weekDates[0]} → ${weekDates[6]}`,
			weeklyXp,
			activeDays,
			habitsCompleted,
			skillMinutes,
			streak,
			aetheriaStanding: aetheriaProgress.standing,
			aetheriaMarks: aetheriaProgress.marks
		};
	}, [
		weekDates,
		weekDateSet,
		xpByDate,
		activityByDate,
		data.habitLogs,
		data.skills,
		data.preferences.displayName,
		cosmetics.title?.titleLabel,
		levelInfo.rankTitle,
		levelInfo.level,
		streak,
		aetheriaProgress.standing,
		aetheriaProgress.marks
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Analytics & Charts",
				subtitle: "Derived strictly from your saved activity ledger and module records."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-[#FCD34D]/25 bg-gradient-to-br from-[#0E1224] via-[#151428] to-[#28111E] text-white p-5 sm:p-6 shadow-[0_12px_32px_rgba(14,18,36,0.22)] space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FCD34D]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3.5 h-3.5" }), "Weekly Chronicle"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
								className: "text-xl sm:text-2xl font-semibold tracking-tight",
								children: [
									weeklyChronicle.displayName,
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-sm font-normal text-white/65",
										children: [
											"· Lv. ",
											weeklyChronicle.level,
											" ",
											weeklyChronicle.titleLabel
										]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-mono text-xs tabular-nums text-white/65",
								children: weeklyChronicle.weekLabel
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						size: "sm",
						variant: "secondary",
						onClick: () => exportWeeklyChroniclePng(weeklyChronicle),
						className: "shrink-0 bg-white/12 border-white/25 text-white hover:bg-white/22 rounded-full px-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" }), "Save Card (PNG)"]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/65",
								children: "Weekly XP"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-mono text-xl font-semibold tabular-nums text-[#FCD34D]",
								children: ["+", weeklyChronicle.weeklyXp]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/65",
								children: "Active days"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-mono text-xl font-semibold tabular-nums",
								children: [weeklyChronicle.activeDays, "/7"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/65",
								children: "Habits done"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-mono text-xl font-semibold tabular-nums",
								children: weeklyChronicle.habitsCompleted
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-white/6 border border-white/10 p-3 space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/65",
								children: "Standing · Purse"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-mono text-lg font-semibold tabular-nums",
								children: [
									weeklyChronicle.aetheriaStanding,
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs text-[#FDE68A]",
										children: [
											"· ",
											weeklyChronicle.aetheriaMarks,
											" M"
										]
									})
								]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Analytics timeframe",
				value: range,
				onChange: setRange,
				items: [
					{
						id: "7d",
						label: "7D"
					},
					{
						id: "30d",
						label: "30D"
					},
					{
						id: "90d",
						label: "90D"
					},
					{
						id: "1y",
						label: "1Y"
					}
				]
			}),
			overallPercent !== null && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-4 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ProgressRing, {
						percent: overallPercent,
						size: 104,
						strokeWidth: 10,
						label: `${overallPercent}%`,
						sublabel: "Overall"
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex-1 grid grid-cols-2 gap-x-6 gap-y-3 min-w-0",
					children: activeCategoryRates.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-medium text-[#4B5563]",
								children: item.label
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `font-mono font-semibold tabular-nums ${item.value !== null ? "text-[#111111]" : "text-[#9CA3AF]"}`,
								children: item.value !== null ? `${item.value}%` : "—"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
							value: item.value ?? 0,
							max: 100,
							heightClass: "h-1.5"
						})]
					}, item.label))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280]",
								children: [
									"XP (",
									rangeMeta.shortLabel,
									")"
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-2xl font-mono font-semibold tabular-nums text-[#111111]",
								children: rangeXpTotals.currentSum.toLocaleString()
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: rangeXpTotals.growthPercent !== null ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: rangeXpTotals.growthPercent >= 0 ? "font-mono font-medium text-[#059669]" : "font-mono font-medium text-[#C92F3A]",
									children: [
										rangeXpTotals.growthPercent >= 0 ? "+" : "",
										rangeXpTotals.growthPercent,
										"% vs prev"
									]
								}) : `Total ${totalXp.toLocaleString()} XP`
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Habit check-ins"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-2xl font-mono font-semibold tabular-nums text-[#111111]",
								children: completedHabits
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280]",
								children: [
									"Streak: ",
									streak,
									" days"
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Quests completed"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-2xl font-mono font-semibold tabular-nums text-[#111111]",
								children: metrics.completedMissions
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280]",
								children: [
									data.missions.length,
									" total · Lv. ",
									levelInfo.level
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Goals completed"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-2xl font-mono font-semibold tabular-nums text-[#111111]",
								children: completedGoals
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280]",
								children: [data.journalEntries.length, " reflections"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Execution rates",
					subtitle: "Real completion percentages calculated from your saved records."
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280]",
										children: [
											"Habits (",
											rangeMeta.shortLabel,
											")"
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-sm font-semibold tabular-nums text-[#111111]",
										children: metrics.habitRate !== null ? `${metrics.habitRate}%` : "—"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
									value: metrics.habitRate ?? 0,
									max: 100,
									heightClass: "h-1.5"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: metrics.weeklyTargetTotal > 0 ? `${metrics.weeklyHabitCompletions} / ${metrics.weeklyTargetTotal} targets` : "No active habits"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: "Avg goal progress"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-sm font-semibold tabular-nums text-[#111111]",
										children: metrics.avgGoalProgress !== null ? `${metrics.avgGoalProgress}%` : "—"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
									value: metrics.avgGoalProgress ?? 0,
									max: 100,
									heightClass: "h-1.5"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: data.goals.length > 0 ? `${data.goals.length} total goals` : "No goals added"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: "Quest completion"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-sm font-semibold tabular-nums text-[#111111]",
										children: metrics.missionRate !== null ? `${metrics.missionRate}%` : "—"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
									value: metrics.missionRate ?? 0,
									max: 100,
									heightClass: "h-1.5"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: data.missions.length > 0 ? `${metrics.completedMissions} / ${data.missions.length} quests` : "No quests created"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: "Planner tasks"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-sm font-semibold tabular-nums text-[#111111]",
										children: metrics.plannerRate !== null ? `${metrics.plannerRate}%` : "—"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
									value: metrics.plannerRate ?? 0,
									max: 100,
									heightClass: "h-1.5"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: data.dailyPlanTasks.length > 0 ? `${metrics.completedTasks} / ${data.dailyPlanTasks.length} tasks` : "No tasks scheduled"
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Personal development activity",
					subtitle: `Real records logged during the past ${rangeMeta.label}.`
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280]",
									children: [
										"Learning (",
										rangeMeta.shortLabel,
										")"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
									children: [
										metrics.weeklyLearningMinutes,
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-xs font-sans font-normal text-[#6B7280]",
											children: "min"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: [
										metrics.weeklyStudySessions,
										" ",
										metrics.weeklyStudySessions === 1 ? "session" : "sessions"
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280]",
									children: [
										"Physical activity (",
										rangeMeta.shortLabel,
										")"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
									children: [
										metrics.weeklyWorkoutMinutes,
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-xs font-sans font-normal text-[#6B7280]",
											children: "min"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: [
										metrics.weeklyWorkoutCount,
										" ",
										metrics.weeklyWorkoutCount === 1 ? "workout" : "workouts"
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280]",
									children: [
										"Tasks completed (",
										rangeMeta.shortLabel,
										")"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
									children: metrics.weeklyTasksCompleted
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: [
										data.skills.length,
										" ",
										data.skills.length === 1 ? "skill" : "skills",
										" tracked"
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-4 space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280]",
									children: [
										"Reflections (",
										rangeMeta.shortLabel,
										")"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
									children: metrics.weeklyReflections
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: [data.learningObjectives?.length ?? 0, " learning objectives"]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "lg:col-span-6 p-6 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-base font-semibold text-[#111111]",
						children: "Recorded focus time"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "Cumulative minutes logged across Learning, Skills, and Fitness."
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-3 gap-2.5 sm:gap-4 pt-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] truncate",
										children: "Learning"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#111111]",
										children: metrics.totalLearningMinutes
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: "min"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] truncate",
										children: "Skills"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#111111]",
										children: metrics.totalSkillMinutes
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: "min"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] truncate",
										children: "Workouts"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#111111]",
										children: metrics.totalWorkoutMinutes
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: "min"
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "lg:col-span-6 p-6 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "text-base font-semibold text-[#111111]",
						children: [
							"Monthly cashflow (",
							currentMonth,
							")"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: metrics.monthEntryCount > 0 ? `${metrics.monthEntryCount} recorded ledger entries this month.` : "No financial entries recorded for this month yet."
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Income"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-lg font-mono font-semibold tabular-nums text-[#111111]",
								children: [currency, metrics.monthIncome.toLocaleString(void 0, { maximumFractionDigits: 2 })]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Expenses"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-lg font-mono font-semibold tabular-nums text-[#111111]",
								children: [currency, metrics.monthExpense.toLocaleString(void 0, { maximumFractionDigits: 2 })]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Net"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: `text-lg font-mono font-semibold tabular-nums ${metrics.monthNet < 0 ? "text-[#C92F3A]" : "text-[#111111]"}`,
								children: [
									metrics.monthNet < 0 ? "-" : "",
									currency,
									Math.abs(metrics.monthNet).toLocaleString(void 0, { maximumFractionDigits: 2 })
								]
							})] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-2 gap-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-6 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "text-base font-semibold text-[#111111]",
							children: [
								"XP Growth (",
								rangeMeta.shortLabel,
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-[#6B7280]",
							children: [
								"Ledger totals across the past ",
								rangeMeta.label,
								"."
							]
						})] }), rangeXpTotals.growthPercent !== null && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: `font-mono text-xs font-semibold tabular-nums shrink-0 ${rangeXpTotals.growthPercent >= 0 ? "text-[#059669]" : "text-[#C92F3A]"}`,
							children: [
								rangeXpTotals.growthPercent >= 0 ? "+" : "",
								rangeXpTotals.growthPercent,
								"%"
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(OylLineChart, { points: rangeXpSeries })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-6 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "text-base font-semibold text-[#111111]",
						children: [
							"Activity volume (",
							rangeMeta.shortLabel,
							")"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "Completed habits, tasks, study sessions, workouts, and reflections."
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx(OylBarChart, { data: rangeActivitySeries })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-6 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "text-base font-semibold text-[#111111]",
					children: "Attribute distribution"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-[#6B7280]",
					children: "Points earned across all ten life dimensions."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsx(OylBarChart, { data: attrBars })]
			})
		]
	});
};
export { AnalyticsView };
