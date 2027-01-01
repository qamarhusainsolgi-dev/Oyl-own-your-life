import { Dt as IconButton, Et as EmptyState, Ft as Surface, It as Textarea, Lt as require_jsx_runtime, Mt as SectionHeader, N as playHabitCompleteChime, Ot as Input, Pt as Select, Q as triggerLightHaptic, Tt as Button, Ut as Trash2, Xt as Plus, _t as ConfirmationDialog, j as useEvolve, kt as Modal, ln as require_react, nn as Check, r as computeSkillMasteryTree, sn as createLucideIcon, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
import { n as Pause, t as Play } from "./play-BWuoYvZI.js";
import { t as RotateCcw } from "./rotate-ccw-BErMP0wV.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Timer = createLucideIcon("timer", [
	["line", {
		x1: "10",
		x2: "14",
		y1: "2",
		y2: "2",
		key: "14vaq8"
	}],
	["line", {
		x1: "12",
		x2: "15",
		y1: "14",
		y2: "11",
		key: "17fdiu"
	}],
	["circle", {
		cx: "12",
		cy: "14",
		r: "8",
		key: "1e1u0o"
	}]
]);
// src/components/FocusPracticeTimer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DURATION_PRESETS = [
	15,
	25,
	45,
	60
];
function formatClock(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
var FocusPracticeTimer = ({ skills, onLogPractice, initialSkillId }) => {
	const [selectedSkillId, setSelectedSkillId] = import_react.useState(() => initialSkillId ?? skills[0]?.id ?? "");
	const [durationMinutes, setDurationMinutes] = import_react.useState(25);
	const [customDraft, setCustomDraft] = import_react.useState("");
	const [remainingSeconds, setRemainingSeconds] = import_react.useState(1500);
	const [running, setRunning] = import_react.useState(false);
	const [started, setStarted] = import_react.useState(false);
	const [lastLogged, setLastLogged] = import_react.useState(null);
	const originalTitleRef = import_react.useRef("");
	import_react.useEffect(() => {
		if (skills.length === 0) {
			setSelectedSkillId("");
			setRunning(false);
			return;
		}
		if (!skills.some((s) => s.id === selectedSkillId)) setSelectedSkillId(initialSkillId && skills.some((s) => s.id === initialSkillId) ? initialSkillId : skills[0].id);
	}, [
		skills,
		selectedSkillId,
		initialSkillId
	]);
	const activeSkill = import_react.useMemo(() => skills.find((s) => s.id === selectedSkillId) ?? skills[0] ?? null, [skills, selectedSkillId]);
	const totalSeconds = Math.max(60, durationMinutes * 60);
	const elapsedSeconds = Math.max(0, totalSeconds - remainingSeconds);
	const progress = Math.min(1, Math.max(0, elapsedSeconds / totalSeconds));
	const ringSize = 140;
	const strokeWidth = 8;
	const radius = 66;
	const circumference = 2 * Math.PI * radius;
	const dashOffset = circumference * (1 - progress);
	const finishSession = (minutesToLog) => {
		if (!activeSkill || minutesToLog < 1) return;
		setRunning(false);
		setStarted(false);
		setRemainingSeconds(durationMinutes * 60);
		onLogPractice(activeSkill.id, minutesToLog);
		setLastLogged({
			skillName: activeSkill.name,
			minutes: minutesToLog
		});
		playHabitCompleteChime();
		triggerLightHaptic(20);
	};
	import_react.useEffect(() => {
		if (!running) return;
		const id = window.setInterval(() => {
			setRemainingSeconds((prev) => {
				if (prev <= 1) return 0;
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [running]);
	import_react.useEffect(() => {
		if (running && remainingSeconds === 0) finishSession(durationMinutes);
	}, [
		running,
		remainingSeconds,
		durationMinutes
	]);
	import_react.useEffect(() => {
		if (typeof document === "undefined") return;
		if (running) {
			if (!originalTitleRef.current) originalTitleRef.current = document.title;
			document.title = `${formatClock(remainingSeconds)} · ${activeSkill?.name ?? "Focus"} — OYL`;
		} else if (originalTitleRef.current) {
			document.title = originalTitleRef.current;
			originalTitleRef.current = "";
		}
	}, [
		running,
		remainingSeconds,
		activeSkill?.name
	]);
	import_react.useEffect(() => {
		return () => {
			if (typeof document !== "undefined" && originalTitleRef.current) {
				document.title = originalTitleRef.current;
				originalTitleRef.current = "";
			}
		};
	}, []);
	const applyDuration = (mins) => {
		const safe = Math.min(180, Math.max(1, Math.round(mins)));
		setRunning(false);
		setStarted(false);
		setDurationMinutes(safe);
		setRemainingSeconds(safe * 60);
		setLastLogged(null);
	};
	const handleStartPause = () => {
		if (!activeSkill) return;
		setLastLogged(null);
		if (!started) setStarted(true);
		setRunning((prev) => !prev);
	};
	const handleReset = () => {
		setRunning(false);
		setStarted(false);
		setRemainingSeconds(durationMinutes * 60);
		setLastLogged(null);
	};
	const handleCompleteEarly = () => {
		const loggedMins = Math.max(1, Math.round(elapsedSeconds / 60));
		finishSession(loggedMins);
	};
	const handleCustomSubmit = (e) => {
		e.preventDefault();
		const parsed = Number(customDraft);
		if (!Number.isFinite(parsed) || parsed < 1) return;
		applyDuration(parsed);
		setCustomDraft("");
	};
	if (skills.length === 0) return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
		className: "p-5 flex items-start gap-3.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Timer, { className: "w-5 h-5" })
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-1",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "text-sm font-semibold text-[#111111]",
				children: "Focus Practice Timer"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#6B7280] leading-relaxed",
				children: "Add your first skill below to launch timed deliberate-practice sessions that automatically award XP, grow your skill stats, and charge Aether Resonance."
			})]
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
		className: "p-5 sm:p-6",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col md:flex-row items-center md:items-start gap-6",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative flex items-center justify-center shrink-0",
				style: {
					width: ringSize,
					height: ringSize
				},
				role: "timer",
				"aria-live": "off",
				"aria-label": `Practice timer ${formatClock(remainingSeconds)} remaining`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
					width: ringSize,
					height: ringSize,
					className: "-rotate-90",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: ringSize / 2,
						cy: ringSize / 2,
						r: radius,
						fill: "none",
						stroke: "#E5E7EB",
						strokeWidth
					}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: ringSize / 2,
						cy: ringSize / 2,
						r: radius,
						fill: "none",
						stroke: "#E5484D",
						strokeWidth,
						strokeLinecap: "round",
						strokeDasharray: circumference,
						strokeDashoffset: dashOffset,
						className: "transition-[stroke-dashoffset] duration-300 ease-linear"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "absolute inset-0 flex flex-col items-center justify-center text-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-mono text-2xl font-semibold tabular-nums text-[#111111]",
						children: formatClock(remainingSeconds)
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] text-[#6B7280] mt-0.5",
						children: running ? "Focusing" : started ? "Paused" : `${durationMinutes}m block`
					})]
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex-1 w-full min-w-0 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-start justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-base font-semibold text-[#111111]",
								children: "Focus Practice Timer"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Verified deliberate practice awards XP and boosts Aether Resonance."
							})]
						}), activeSkill && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 shrink-0 flex-wrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] px-2 py-0.5 text-[11px] font-mono font-semibold tabular-nums text-[#6D28D9]",
								children: [
									"+",
									Math.round(durationMinutes * 1.5),
									" Resonance"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs font-mono tabular-nums text-[#686B7B]",
								children: [activeSkill.practiceMinutes, "m logged"]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							htmlFor: "focus-skill-select",
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Active skill"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Select, {
							id: "focus-skill-select",
							value: selectedSkillId,
							disabled: running,
							onChange: (e) => {
								setSelectedSkillId(e.target.value);
								setLastLogged(null);
							},
							className: "min-h-[44px]",
							children: skills.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
								value: s.id,
								children: [
									s.name,
									" (",
									s.category,
									")"
								]
							}, s.id))
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Session length"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5 flex-wrap",
							children: [DURATION_PRESETS.map((mins) => {
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: running,
									onClick: () => applyDuration(mins),
									className: `min-h-[44px] min-w-[48px] px-2.5 rounded-lg border font-mono text-xs font-medium tabular-nums transition-colors disabled:opacity-50 ${durationMinutes === mins ? "border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]" : "border-[#E5E7EB] bg-white text-[#4B5563] hover:text-[#111111]"}`,
									children: [mins, "m"]
								}, mins);
							}), /* @__PURE__ */ import_jsx_runtime.jsx("form", {
								onSubmit: handleCustomSubmit,
								className: "flex items-center gap-1",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 1,
									max: 180,
									disabled: running,
									value: customDraft,
									onChange: (e) => setCustomDraft(e.target.value),
									placeholder: "Min",
									"aria-label": "Custom practice minutes",
									className: "w-16 min-h-[44px] text-xs font-mono tabular-nums px-2"
								})
							})]
						})] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2 pt-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								onClick: handleStartPause,
								className: "min-h-[44px] px-5 whitespace-nowrap",
								children: running ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-4 h-4" }), "Pause"] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-4 h-4" }), started ? "Resume" : "Start Focus"] })
							}),
							started && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								size: "sm",
								variant: "outline",
								onClick: handleCompleteEarly,
								className: "min-h-[44px] whitespace-nowrap",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4" }),
									"Finish & Log (",
									Math.max(1, Math.round(elapsedSeconds / 60)),
									"m)"
								]
							}),
							(started || remainingSeconds !== durationMinutes * 60) && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								size: "sm",
								variant: "ghost",
								onClick: handleReset,
								className: "min-h-[44px] whitespace-nowrap",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" }), "Reset"]
							})
						]
					}),
					lastLogged && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs font-medium text-[#047857] pt-1",
						role: "status",
						children: [
							"Logged ",
							lastLogged.minutes,
							" min of ",
							lastLogged.skillName,
							" — XP earned and Aether Resonance updated."
						]
					})
				]
			})]
		})
	});
};
// src/views/SkillsView.tsx
var PROFICIENCY_LABELS = {
	beginner: "Beginner",
	developing: "Intermediate",
	proficient: "Proficient",
	advanced: "Advanced"
};
var SkillsView = () => {
	const { data, addSkill, updateSkill, deleteSkill, logSkillPractice, toggleSkillMilestone, addSkillProject } = useEvolve();
	const [modalOpen, setModalOpen] = import_react.useState(false);
	const [name, setName] = import_react.useState("");
	const [category, setCategory] = import_react.useState("Technical");
	const [proficiencyLevel, setProficiencyLevel] = import_react.useState("beginner");
	const [learningGoal, setLearningGoal] = import_react.useState("");
	const [skillNotes, setSkillNotes] = import_react.useState("");
	const [roadmapText, setRoadmapText] = import_react.useState("");
	const [editingSkill, setEditingSkill] = import_react.useState(null);
	const [editName, setEditName] = import_react.useState("");
	const [editCategory, setEditCategory] = import_react.useState("");
	const [editProficiency, setEditProficiency] = import_react.useState("beginner");
	const [editGoal, setEditGoal] = import_react.useState("");
	const [editNotes, setEditNotes] = import_react.useState("");
	const [deletingSkill, setDeletingSkill] = import_react.useState(null);
	const [projectDrafts, setProjectDrafts] = import_react.useState({});
	const [customMinutes, setCustomMinutes] = import_react.useState({});
	const skillPracticeHistory = import_react.useMemo(() => data.xpEvents.filter((e) => e.sourceType === "skill").slice(0, 15), [data.xpEvents]);
	const totalPracticeMinutes = import_react.useMemo(() => data.skills.reduce((sum, s) => sum + s.practiceMinutes, 0), [data.skills]);
	const handleAddSkill = (e) => {
		e.preventDefault();
		if (!name.trim()) return;
		const roadmap = roadmapText.split("\n").map((s) => s.trim()).filter(Boolean).map((title, idx) => ({
			id: `rm_${Date.now()}_${idx}`,
			title,
			completed: false
		}));
		addSkill({
			name: name.trim(),
			category: category.trim() || "General",
			proficiencyLevel,
			learningGoal: learningGoal.trim() || void 0,
			notes: skillNotes.trim() || void 0,
			practiceMinutes: 0,
			roadmap,
			projects: []
		});
		setName("");
		setLearningGoal("");
		setSkillNotes("");
		setRoadmapText("");
		setProficiencyLevel("beginner");
		setModalOpen(false);
	};
	const openEdit = (skill) => {
		setEditingSkill(skill);
		setEditName(skill.name);
		setEditCategory(skill.category);
		setEditProficiency(skill.proficiencyLevel ?? "beginner");
		setEditGoal(skill.learningGoal ?? "");
		setEditNotes(skill.notes ?? "");
	};
	const handleSaveEdit = (e) => {
		e.preventDefault();
		if (!editingSkill || !editName.trim()) return;
		updateSkill(editingSkill.id, {
			name: editName.trim(),
			category: editCategory.trim() || "General",
			proficiencyLevel: editProficiency,
			learningGoal: editGoal.trim() || void 0,
			notes: editNotes.trim() || void 0
		});
		setEditingSkill(null);
	};
	const handleCustomPractice = (skillId) => {
		const mins = Number(customMinutes[skillId]);
		if (!Number.isFinite(mins) || mins <= 0) return;
		logSkillPractice(skillId, Math.round(mins));
		setCustomMinutes((prev) => ({
			...prev,
			[skillId]: ""
		}));
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Skills Development",
				subtitle: "Track deliberate practice, proficiency stages, learning goals, and completed projects.",
				action: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					onClick: () => setModalOpen(true),
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), "New Skill"]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(FocusPracticeTimer, {
				skills: data.skills,
				onLogPractice: logSkillPractice
			}),
			data.skills.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Skills tracked"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
							children: data.skills.length
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Total practice"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
							children: [
								totalPracticeMinutes,
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-sans font-normal text-[#6B7280]",
									children: "min"
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1 col-span-2 sm:col-span-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Logged sessions"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xl font-mono font-semibold tabular-nums text-[#111111]",
							children: skillPracticeHistory.length
						})]
					})
				]
			}),
			data.skills.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
				title: "No skills tracked yet",
				description: "Add a practical skill with a short roadmap and log focused practice blocks to earn XP.",
				action: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					size: "sm",
					onClick: () => setModalOpen(true),
					children: "Add First Skill"
				})
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid lg:grid-cols-2 gap-4",
				children: data.skills.map((skill) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-5 space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280] mb-0.5 truncate",
										children: [
											skill.category,
											" · ",
											PROFICIENCY_LABELS[skill.proficiencyLevel ?? "beginner"],
											" ·",
											" ",
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "font-mono tabular-nums",
												children: [skill.practiceMinutes, "m"]
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base font-semibold text-[#111111] truncate",
										children: skill.name
									}),
									skill.learningGoal && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#4B5563] mt-0.5",
										children: skill.learningGoal
									}),
									skill.notes && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] mt-1 leading-relaxed",
										children: skill.notes
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-xs tabular-nums text-[#6B7280] mr-1",
										children: [skill.practiceMinutes, "m"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										onClick: () => openEdit(skill),
										"aria-label": `Edit ${skill.name}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										tone: "danger",
										onClick: () => setDeletingSkill(skill),
										"aria-label": `Delete ${skill.name}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => logSkillPractice(skill.id, 15),
									children: "+15m"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => logSkillPractice(skill.id, 30),
									children: "+30m"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => logSkillPractice(skill.id, 60),
									children: "+60m"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										min: 1,
										max: 600,
										placeholder: "Min",
										value: customMinutes[skill.id] ?? "",
										onChange: (e) => setCustomMinutes((prev) => ({
											...prev,
											[skill.id]: e.target.value
										})),
										className: "w-20 min-h-[40px] text-xs font-mono tabular-nums"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
										size: "sm",
										variant: "secondary",
										onClick: () => handleCustomPractice(skill.id),
										children: "Log"
									})]
								})
							]
						}),
						(() => {
							const completedMilestones = skill.roadmap.filter((r) => r.completed).length;
							const tree = computeSkillMasteryTree({
								practiceMinutes: skill.practiceMinutes,
								completedMilestones,
								projectCount: skill.projects.length
							});
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-[#E8E6F0] space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-semibold text-[#12131A]",
										children: ["Mastery: ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#C92F3A]",
											children: tree.currentRank
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono tabular-nums text-[#686B7B]",
										children: tree.nextNode ? `${tree.effectiveMinutes}/${tree.nextNode.minMinutes} pts to ${tree.nextNode.label}` : "Max tier reached"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "grid grid-cols-5 gap-1 sm:gap-1.5",
									children: tree.nodes.map((node, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col items-center gap-1 min-w-0",
										title: node.label,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "w-full flex items-center",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `h-1.5 w-full rounded-full transition-colors ${node.unlocked ? idx >= 3 ? "bg-[#F59E0B]" : "bg-[#E53E4D]" : "bg-[#EFEEF5]"}` })
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `text-[9px] sm:text-[10px] font-medium truncate max-w-full ${node.unlocked ? "text-[#12131A]" : "text-[#686B7B]"}`,
											children: node.label
										})]
									}, node.id))
								})]
							});
						})(),
						skill.roadmap.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-2 border-t border-[#E5E7EB] space-y-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-[#6B7280]",
								children: "Milestones (+20 XP each)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "divide-y divide-[#E5E7EB]",
								children: skill.roadmap.map((step) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => toggleSkillMilestone(skill.id, step.id),
									className: "w-full min-h-[40px] flex items-center gap-2.5 py-2 text-left text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `flex h-4 w-4 shrink-0 items-center justify-center rounded border ${step.completed ? "bg-[#E5484D] border-[#E5484D] text-white" : "border-[#D1D5DB] bg-white"}`,
										children: step.completed && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3" })
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: step.completed ? "line-through text-[#6B7280]" : "text-[#111111]",
										children: step.title
									})]
								}, step.id))
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-3 border-t border-[#E5E7EB] space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-medium text-[#6B7280]",
									children: [
										"Projects (",
										skill.projects.length,
										")"
									]
								}),
								skill.projects.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
									className: "text-xs text-[#111111] space-y-1",
									children: skill.projects.map((p, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: ["· ", p] }, i))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										placeholder: "Add completed or active project",
										value: projectDrafts[skill.id] ?? "",
										onChange: (e) => setProjectDrafts((prev) => ({
											...prev,
											[skill.id]: e.target.value
										})),
										className: "min-h-[38px] text-xs"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
										size: "sm",
										variant: "secondary",
										onClick: () => {
											const val = (projectDrafts[skill.id] ?? "").trim();
											if (!val) return;
											addSkillProject(skill.id, val);
											setProjectDrafts((prev) => ({
												...prev,
												[skill.id]: ""
											}));
										},
										children: "Add"
									})]
								})
							]
						})
					]
				}, skill.id))
			}),
			skillPracticeHistory.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				title: "Recent practice history",
				subtitle: "Verified practice blocks logged in your XP ledger."
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
				className: "divide-y divide-[#E5E7EB]",
				children: skillPracticeHistory.map((ev) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-4 px-4 py-2.5 text-sm",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[#111111] truncate",
							children: ev.reason
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-mono tabular-nums text-[#6B7280]",
							children: ev.timestamp.slice(0, 10)
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "font-mono text-xs font-semibold tabular-nums text-[#C92F3A] shrink-0",
						children: [
							"+",
							ev.amount,
							" XP"
						]
					})]
				}, ev.id))
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: modalOpen,
				onClose: () => setModalOpen(false),
				title: "Add new skill",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleAddSkill,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "Skill name (e.g., TypeScript, Writing, Speaking)",
							value: name,
							onChange: (e) => setName(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Category",
								value: category,
								onChange: (e) => setCategory(e.target.value)
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: proficiencyLevel,
								onChange: (e) => setProficiencyLevel(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "beginner",
										children: "Beginner"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "developing",
										children: "Intermediate"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "proficient",
										children: "Proficient"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "advanced",
										children: "Advanced"
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Learning goal (optional)",
							value: learningGoal,
							onChange: (e) => setLearningGoal(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 2,
							placeholder: "Practice notes or resources (optional)",
							value: skillNotes,
							onChange: (e) => setSkillNotes(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Roadmap milestones (one per line, +20 XP each)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 3,
							placeholder: "Learn core fundamentals\nBuild one guided exercise\nShip an independent project",
							value: roadmapText,
							onChange: (e) => setRoadmapText(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							className: "w-full",
							children: "Save Skill"
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(editingSkill),
				onClose: () => setEditingSkill(null),
				title: "Edit skill",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveEdit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "Skill name",
							value: editName,
							onChange: (e) => setEditName(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Category",
								value: editCategory,
								onChange: (e) => setEditCategory(e.target.value)
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: editProficiency,
								onChange: (e) => setEditProficiency(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "beginner",
										children: "Beginner"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "developing",
										children: "Intermediate"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "proficient",
										children: "Proficient"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "advanced",
										children: "Advanced"
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Learning goal (optional)",
							value: editGoal,
							onChange: (e) => setEditGoal(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 2,
							placeholder: "Practice notes or resources (optional)",
							value: editNotes,
							onChange: (e) => setEditNotes(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => setEditingSkill(null),
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								children: "Save Changes"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ConfirmationDialog, {
				open: Boolean(deletingSkill),
				title: "Delete skill",
				message: `Delete "${deletingSkill?.name ?? ""}" and its roadmap from your device? Past XP ledger events stay intact.`,
				confirmLabel: "Delete",
				onCancel: () => setDeletingSkill(null),
				onConfirm: () => {
					if (deletingSkill) deleteSkill(deletingSkill.id);
					setDeletingSkill(null);
				}
			})
		]
	});
};
export { SkillsView };
