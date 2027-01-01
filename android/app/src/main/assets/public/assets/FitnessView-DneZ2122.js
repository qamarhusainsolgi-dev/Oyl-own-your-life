import { Dt as IconButton, Et as EmptyState, Ft as Surface, Lt as require_jsx_runtime, Mt as SectionHeader, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, Xt as Plus, _t as ConfirmationDialog, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, ln as require_react, pt as getPastDateString, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as OylBarChart } from "./Charts-DdL1HPqQ.js";
// src/views/FitnessView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FitnessView = () => {
	const { data, addWorkout, deleteWorkout, savePhysicalDailyLog, addGoal } = useEvolve();
	const today = getTodayDateString();
	const existingToday = data.physicalLogs.find((l) => l.date === today);
	const [title, setTitle] = import_react.useState("");
	const [type, setType] = import_react.useState("strength");
	const [durationMinutes, setDurationMinutes] = import_react.useState(40);
	const [intensity, setIntensity] = import_react.useState("moderate");
	const [workoutDate, setWorkoutDate] = import_react.useState(today);
	const [steps, setSteps] = import_react.useState(existingToday?.steps ?? 0);
	const [sleepHours, setSleepHours] = import_react.useState(existingToday?.sleepHours ?? 7);
	const [weightKg, setWeightKg] = import_react.useState(existingToday?.weightKg !== void 0 ? String(existingToday.weightKg) : "");
	const [energyLevel, setEnergyLevel] = import_react.useState(existingToday?.energyLevel ?? 3);
	const [savedNotice, setSavedNotice] = import_react.useState(false);
	const [goalTitle, setGoalTitle] = import_react.useState("");
	const [goalTargetDate, setGoalTargetDate] = import_react.useState("");
	const [pendingDelete, setPendingDelete] = import_react.useState(null);
	const fitnessGoals = import_react.useMemo(() => data.goals.filter((g) => !g.archived && g.category.toLowerCase() === "fitness"), [data.goals]);
	const weeklyStats = import_react.useMemo(() => {
		const last7Dates = Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i));
		const last7Set = new Set(last7Dates);
		const weeklyWorkouts = data.workouts.filter((w) => last7Set.has(w.date));
		const dailyBars = last7Dates.map((dateStr) => {
			const mins = data.workouts.filter((w) => w.date === dateStr).reduce((sum, w) => sum + w.durationMinutes, 0);
			const parsed = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
			return {
				label: Number.isNaN(parsed.getTime()) ? dateStr.slice(8) : [
					"S",
					"M",
					"T",
					"W",
					"T",
					"F",
					"S"
				][parsed.getDay()],
				value: mins
			};
		});
		return {
			workouts: weeklyWorkouts.length,
			minutes: weeklyWorkouts.reduce((sum, w) => sum + w.durationMinutes, 0),
			dailyBars
		};
	}, [data.workouts]);
	const totalWorkoutMinutes = import_react.useMemo(() => data.workouts.reduce((sum, w) => sum + w.durationMinutes, 0), [data.workouts]);
	const handleAddFitnessGoal = (e) => {
		e.preventDefault();
		if (!goalTitle.trim()) return;
		addGoal({
			title: goalTitle.trim(),
			description: "",
			timeframe: "monthly",
			category: "Fitness",
			targetDate: goalTargetDate,
			milestones: []
		});
		setGoalTitle("");
		setGoalTargetDate("");
	};
	const handleWorkout = (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		addWorkout({
			title: title.trim(),
			type,
			durationMinutes: Math.max(5, durationMinutes),
			intensity,
			notes: "",
			date: workoutDate || today
		});
		setTitle("");
	};
	const handleDailyLog = (e) => {
		e.preventDefault();
		const parsedWeight = weightKg.trim() !== "" ? Number(weightKg) : void 0;
		savePhysicalDailyLog({
			date: today,
			steps: Math.max(0, steps),
			sleepHours: Math.max(0, sleepHours),
			weightKg: parsedWeight !== void 0 && Number.isFinite(parsedWeight) && parsedWeight > 0 ? parsedWeight : void 0,
			energyLevel: Math.min(5, Math.max(1, energyLevel))
		});
		setSavedNotice(true);
		setTimeout(() => setSavedNotice(false), 2e3);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Fitness & Energy",
				subtitle: "Log workouts, movement, sleep, and energy baselines. For personal tracking only—not medical advice."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Last 7 days"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
								children: [
									weeklyStats.minutes,
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs font-sans font-normal text-[#6B7280]",
										children: "min"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280] font-mono tabular-nums",
								children: [
									weeklyStats.workouts,
									" ",
									weeklyStats.workouts === 1 ? "workout" : "workouts"
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Total workouts"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
							children: data.workouts.length
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Total active min"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
							children: totalWorkoutMinutes
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Daily check-ins"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
							children: data.physicalLogs.length
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-5 space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "This week"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-lg font-semibold text-[#111111] font-mono tabular-nums",
						children: [
							weeklyStats.workouts,
							" ",
							weeklyStats.workouts === 1 ? "workout" : "workouts",
							" ·",
							" ",
							weeklyStats.minutes,
							" min"
						]
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-xs text-[#6B7280]",
						children: "Minutes / day"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx(OylBarChart, {
					data: weeklyStats.dailyBars,
					height: 110,
					unit: "m"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleWorkout,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Log workout"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "e.g., Full-body strength or brisk walk",
								value: title,
								onChange: (e) => setTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Type"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: type,
									onChange: (e) => setType(e.target.value),
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "strength",
											children: "Strength"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "cardio",
											children: "Cardio"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "mobility",
											children: "Mobility"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "sport",
											children: "Sport"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "other",
											children: "Other"
										})
									]
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Intensity"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: intensity,
									onChange: (e) => setIntensity(e.target.value),
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "low",
											children: "Low (+25 XP)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "moderate",
											children: "Moderate (+40 XP)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "high",
											children: "High (+60 XP)"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Duration (minutes)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 5,
									value: durationMinutes,
									onChange: (e) => setDurationMinutes(Number(e.target.value) || 30),
									className: "font-mono tabular-nums"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Date"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "date",
									value: workoutDate,
									onChange: (e) => setWorkoutDate(e.target.value),
									className: "font-mono tabular-nums"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								className: "w-full",
								size: "sm",
								children: "Log Workout"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-7 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleDailyLog,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: [
									"Today’s baseline (",
									today,
									")"
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs text-[#6B7280] mb-1",
										children: "Steps"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										min: 0,
										value: steps,
										onChange: (e) => setSteps(Number(e.target.value) || 0),
										className: "font-mono tabular-nums"
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs text-[#6B7280] mb-1",
										children: "Sleep (hours)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										min: 0,
										max: 24,
										step: .5,
										value: sleepHours,
										onChange: (e) => setSleepHours(Number(e.target.value) || 0),
										className: "font-mono tabular-nums"
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs text-[#6B7280] mb-1",
										children: "Weight (kg, optional)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										min: 0,
										step: .1,
										placeholder: "—",
										value: weightKg,
										onChange: (e) => setWeightKg(e.target.value),
										className: "font-mono tabular-nums"
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs text-[#6B7280] mb-1",
										children: "Energy (1–5)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										min: 1,
										max: 5,
										value: energyLevel,
										onChange: (e) => setEnergyLevel(Number(e.target.value) || 3),
										className: "font-mono tabular-nums"
									})] })
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								variant: "outline",
								size: "sm",
								children: savedNotice ? "Saved for Today" : "Save Daily Baseline"
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Physical goals",
					subtitle: "Stored directly in your Goals module under the Fitness category."
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-4 space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleAddFitnessGoal,
						className: "grid sm:grid-cols-12 gap-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Add a custom physical goal (e.g., Walk 8,000 steps 5x/wk)",
								value: goalTitle,
								onChange: (e) => setGoalTitle(e.target.value),
								className: "sm:col-span-7 min-h-[40px] text-xs"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: goalTargetDate,
								onChange: (e) => setGoalTargetDate(e.target.value),
								className: "sm:col-span-3 min-h-[40px] text-xs font-mono tabular-nums",
								"aria-label": "Target date"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								type: "submit",
								size: "sm",
								variant: "outline",
								className: "sm:col-span-2 min-h-[40px]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add"]
							})
						]
					}), fitnessGoals.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "No active Fitness goals yet. Add one here or assign any goal to the Fitness category."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]",
						children: fitnessGoals.map((goal) => {
							const statusLabel = goal.status === "completed" || goal.completed ? "Completed" : goal.status === "paused" || goal.paused ? "Paused" : `${goal.progress}%`;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "py-3 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-medium text-[#111111] truncate",
										children: goal.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0",
										children: statusLabel
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
									value: goal.progress,
									max: 100,
									heightClass: "h-1.5"
								})]
							}, goal.id);
						})
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "lg:col-span-7 min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, { title: "Recent workouts" }), data.workouts.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No workouts logged yet",
						description: "Record strength, cardio, mobility, or sport sessions to build Physical Fitness."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: data.workouts.slice(0, 20).map((w) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-4 py-3 text-sm",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0 flex-1 basis-36",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-medium text-[#111111] break-words leading-snug",
									children: w.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280] capitalize",
									children: [
										w.type,
										" · ",
										w.intensity,
										" intensity"
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 shrink-0 ml-auto",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono text-xs tabular-nums text-[#6B7280] whitespace-nowrap",
									children: [
										w.durationMinutes,
										" min · ",
										w.date
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
									tone: "danger",
									onClick: () => setPendingDelete(w),
									"aria-label": `Delete ${w.title}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})]
						}, w.id))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "lg:col-span-5 min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, { title: "Daily activity history" }), data.physicalLogs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No daily logs saved yet",
						description: "Save today’s steps, sleep, weight, or energy above to begin building your personal baseline history."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
							className: "w-full text-left text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
								className: "border-b border-[#E5E7EB] text-[#6B7280]",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "px-3 py-2.5 font-medium",
										children: "Date"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "px-3 py-2.5 font-medium text-right",
										children: "Steps"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "px-3 py-2.5 font-medium text-right",
										children: "Sleep"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "px-3 py-2.5 font-medium text-right",
										children: "Wt"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "px-3 py-2.5 font-medium text-right",
										children: "Energy"
									})
								] })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
								className: "divide-y divide-[#E5E7EB] font-mono tabular-nums",
								children: data.physicalLogs.slice(0, 14).map((log) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
									className: "text-[#111111]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-3 py-2.5 whitespace-nowrap",
											children: log.date
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-3 py-2.5 text-right",
											children: log.steps.toLocaleString()
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
											className: "px-3 py-2.5 text-right",
											children: [log.sleepHours, "h"]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-3 py-2.5 text-right text-[#6B7280]",
											children: log.weightKg !== void 0 ? `${log.weightKg}kg` : "—"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
											className: "px-3 py-2.5 text-right",
											children: [log.energyLevel, "/5"]
										})
									]
								}, log.id))
							})]
						})
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ConfirmationDialog, {
				open: Boolean(pendingDelete),
				title: "Delete workout?",
				message: pendingDelete ? `Remove "${pendingDelete.title}" (${pendingDelete.date}) from your workout history? This cannot be undone.` : "",
				confirmLabel: "Delete",
				onCancel: () => setPendingDelete(null),
				onConfirm: () => {
					if (pendingDelete) deleteWorkout(pendingDelete.id);
					setPendingDelete(null);
				}
			})
		]
	});
};
export { FitnessView };
