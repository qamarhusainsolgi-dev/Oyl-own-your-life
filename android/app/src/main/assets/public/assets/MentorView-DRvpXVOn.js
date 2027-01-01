import { E as useEvolve, Et as SectionHeader, Ht as Plus, O as playHabitCompleteChime, Zt as ArrowRight, en as require_react, jt as require_jsx_runtime, kt as Surface, q as triggerLightHaptic, qt as Check, st as getPastDateString, tn as __toESM, wt as PageContainer, yt as Button } from "./index-EdEQTjos.js";
// src/views/MentorView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var REFLECTION_PROMPTS = [
	"What was the most important action I took today, and what distracted me from it?",
	"Where did I choose comfort over steady discipline today?",
	"What is one concept or skill I understand better today than yesterday?",
	"If I repeated today for 90 days, where would my life realistically move?"
];
var HABIT_PACKS = [
	{
		id: "habit_morning_anchor",
		area: "Discipline",
		title: "Morning anchor before phone",
		tip: "Drink water, plan one priority, and avoid feeds for the first 20 minutes.",
		attributeKey: "discipline",
		category: "Routine",
		xpReward: 20,
		targetDaysPerWeek: 7
	},
	{
		id: "habit_active_notes",
		area: "Intelligence",
		title: "30m active study notes",
		tip: "Replace passive scrolling with concise notes on one concept you want to retain.",
		attributeKey: "intelligence",
		category: "Learning",
		xpReward: 25,
		targetDaysPerWeek: 5
	},
	{
		id: "habit_daily_walk",
		area: "Physical Fitness",
		title: "20m daily walk or mobility",
		tip: "Protect baseline movement and sleep rhythm alongside harder workouts.",
		attributeKey: "physical_fitness",
		category: "Health",
		xpReward: 20,
		targetDaysPerWeek: 6
	},
	{
		id: "habit_expense_check",
		area: "Financial Intelligence",
		title: "Log daily expenses",
		tip: "Capture spending in under two minutes to keep savings goals realistic.",
		attributeKey: "financial_intelligence",
		category: "Finance",
		xpReward: 15,
		targetDaysPerWeek: 7
	}
];
var SKILL_TRACK_STARTERS = [
	{
		id: "skill_deep_writing",
		name: "Clear Writing",
		category: "Communication",
		goal: "Write sharp, structured notes and essays without fluff.",
		roadmap: [
			"Draft 5 short daily notes (150 words each)",
			"Edit one essay strictly for clarity and cuts",
			"Publish or share one polished guide"
		]
	},
	{
		id: "skill_coding_practice",
		name: "Software Craft",
		category: "Technical",
		goal: "Build real tools through deliberate problem-solving.",
		roadmap: [
			"Complete 3 focused 25-minute coding blocks",
			"Ship one small end-to-end utility",
			"Refactor and add automated unit tests"
		]
	},
	{
		id: "skill_public_speaking",
		name: "Confident Speaking",
		category: "Social",
		goal: "Explain ideas clearly and calmly under pressure.",
		roadmap: [
			"Record a 2-minute summary of what you learned",
			"Practice pacing and pauses without filler words",
			"Present an idea to a friend or group"
		]
	}
];
var GOAL_TEMPLATES = [
	{
		id: "goal_skill_90",
		title: "90-Day Deep Skill Mastery",
		structure: "Outcome: Build 3 real projects · Daily: focused practice · Weekly: 1 review",
		timeframe: "long_term",
		category: "Skills",
		daysOut: 90,
		milestones: [
			"Define core curriculum & first mini-project",
			"Log 20 hours of timed deliberate practice",
			"Ship project #1 and gather feedback",
			"Ship final capstone project"
		]
	},
	{
		id: "goal_physical_30",
		title: "Physical Baseline Routine",
		structure: "Outcome: 4x/week training + daily steps + steady sleep for 30 days",
		timeframe: "monthly",
		category: "Fitness",
		daysOut: 30,
		milestones: [
			"Complete Week 1 without missing baseline walk",
			"Record 8 strength or cardio workouts",
			"Hit consistent sleep window 20+ nights"
		]
	},
	{
		id: "goal_finance_60",
		title: "Financial Runway Sprint",
		structure: "Outcome: Log every income & expense for 60 days and grow emergency reserve",
		timeframe: "monthly",
		category: "Finance",
		daysOut: 60,
		milestones: [
			"Audit all recurring subscriptions",
			"Log every expense for 30 consecutive days",
			"Transfer starter reserve into savings"
		]
	}
];
var MentorView = ({ onNavigate }) => {
	const { addHabit, addGoal, addSkill, data } = useEvolve();
	const [addedIds, setAddedIds] = import_react.useState({});
	const [statusMessage, setStatusMessage] = import_react.useState(null);
	const markAdded = (id, label) => {
		setAddedIds((prev) => ({
			...prev,
			[id]: true
		}));
		setStatusMessage(label);
		playHabitCompleteChime();
		triggerLightHaptic(14);
	};
	const handleAddHabit = (pack) => {
		if (addedIds[pack.id] || data.habits.some((h) => h.title === pack.title && !h.archived)) return;
		addHabit({
			title: pack.title,
			category: pack.category,
			attributeKey: pack.attributeKey,
			xpReward: pack.xpReward,
			targetDaysPerWeek: pack.targetDaysPerWeek
		});
		markAdded(pack.id, `Added “${pack.title}” to Habits.`);
	};
	const handleAddSkill = (track) => {
		if (addedIds[track.id] || data.skills.some((s) => s.name === track.name)) return;
		addSkill({
			name: track.name,
			category: track.category,
			proficiencyLevel: "beginner",
			learningGoal: track.goal,
			practiceMinutes: 0,
			roadmap: track.roadmap.map((title, idx) => ({
				id: `rm_${Date.now()}_${idx}`,
				title,
				completed: false
			})),
			projects: []
		});
		markAdded(track.id, `Added “${track.name}” to Skills.`);
	};
	const handleAddGoal = (tpl) => {
		if (addedIds[tpl.id] || data.goals.some((g) => g.title === tpl.title && !g.archived)) return;
		const targetDate = getPastDateString(-tpl.daysOut);
		addGoal({
			title: tpl.title,
			description: tpl.structure,
			timeframe: tpl.timeframe,
			category: tpl.category,
			targetDate,
			milestones: tpl.milestones
		});
		markAdded(tpl.id, `Created goal “${tpl.title}” with ${tpl.milestones.length} milestones.`);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(PageContainer, {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Templates & Starters",
				subtitle: "Add proven habits, skill roadmaps, and goal blueprints straight into your workspace with one tap."
			}),
			statusMessage && /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
				subtle: true,
				className: "px-4 py-2.5",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs font-medium text-[#047857]",
					role: "status",
					children: statusMessage
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-2 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, { title: "One-click habit starters" }), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: HABIT_PACKS.map((item) => {
							const exists = addedIds[item.id] || data.habits.some((h) => h.title === item.title && !h.archived);
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "p-4 flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1 min-w-0",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs text-[#6B7280]",
											children: [
												item.area,
												" · +",
												item.xpReward,
												" XP · ",
												item.targetDaysPerWeek,
												"d/wk"
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-sm font-semibold text-[#111111]",
											children: item.title
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-[#4B5563] leading-relaxed",
											children: item.tip
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: exists ? "secondary" : "outline",
									disabled: exists,
									onClick: () => handleAddHabit(item),
									className: "shrink-0 min-h-[40px] whitespace-nowrap",
									children: exists ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Added"] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add"] })
								})]
							}, item.id);
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Daily reflection prompts",
						action: onNavigate ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => onNavigate("mental"),
							className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
							children: "Write in Journal"
						}) : void 0
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: REFLECTION_PROMPTS.map((prompt, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-4 text-sm text-[#4B5563] flex gap-3 leading-relaxed",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0 pt-0.5",
								children: [
									"0",
									i + 1,
									"."
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: prompt })]
						}, i))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Skill track starters",
					subtitle: "Includes pre-built milestones ready for your Focus Practice Timer.",
					action: onNavigate ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onNavigate("skills"),
						className: "min-h-[36px] px-1 inline-flex items-center gap-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
						children: ["Open Skills", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
					}) : void 0
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid sm:grid-cols-3 gap-4",
					children: SKILL_TRACK_STARTERS.map((track) => {
						const exists = addedIds[track.id] || data.skills.some((s) => s.name === track.name);
						return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 flex flex-col justify-between gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280]",
										children: [
											track.category,
											" · ",
											track.roadmap.length,
											" milestones"
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold text-[#111111]",
										children: track.name
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] leading-relaxed",
										children: track.goal
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								variant: exists ? "secondary" : "outline",
								disabled: exists,
								onClick: () => handleAddSkill(track),
								className: "w-full min-h-[40px]",
								children: exists ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Tracked"] }) : "Track Skill"
							})]
						}, track.id);
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Goal blueprints",
					subtitle: "Creates the goal with realistic milestones directly inside Goals."
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid sm:grid-cols-3 gap-4",
					children: GOAL_TEMPLATES.map((tpl) => {
						const exists = addedIds[tpl.id] || data.goals.some((g) => g.title === tpl.title && !g.archived);
						return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 flex flex-col justify-between gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280]",
										children: [
											tpl.category,
											" · ",
											tpl.daysOut,
											" days · ",
											tpl.milestones.length,
											" milestones"
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold text-[#111111]",
										children: tpl.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] leading-relaxed",
										children: tpl.structure
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								variant: exists ? "secondary" : "outline",
								disabled: exists,
								onClick: () => handleAddGoal(tpl),
								className: "w-full min-h-[40px]",
								children: exists ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Created"] }) : "Create Goal"
							})]
						}, tpl.id);
					})
				})]
			})
		]
	});
};
export { MentorView };
