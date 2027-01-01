import { Dt as IconButton, Et as EmptyState, Ft as Surface, It as Textarea, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, Xt as Plus, _t as ConfirmationDialog, at as toLocalDateString, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, nn as Check, on as ArrowRight, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
// src/views/PlannerView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TASK_CATEGORIES = [
	"General",
	"Deep Work",
	"Learning",
	"Fitness",
	"Finance",
	"Personal"
];
function getTomorrowDateString() {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() + 1);
	return toLocalDateString(d);
}
var PlannerView = () => {
	const { data, addDailyTask, updateDailyTask, moveTaskToDate, toggleDailyTask, deleteDailyTask, addWeeklyReview, deleteWeeklyReview } = useEvolve();
	const today = getTodayDateString();
	const tomorrow = getTomorrowDateString();
	const [tab, setTab] = import_react.useState("today");
	const [pendingDelete, setPendingDelete] = import_react.useState(null);
	const [title, setTitle] = import_react.useState("");
	const [timeBlock, setTimeBlock] = import_react.useState("Morning");
	const [date, setDate] = import_react.useState(today);
	const [category, setCategory] = import_react.useState("Deep Work");
	const [priority, setPriority] = import_react.useState("medium");
	const [deadline, setDeadline] = import_react.useState("");
	const [goalId, setGoalId] = import_react.useState("");
	const [editingTask, setEditingTask] = import_react.useState(null);
	const [editTitle, setEditTitle] = import_react.useState("");
	const [editTimeBlock, setEditTimeBlock] = import_react.useState("");
	const [editDate, setEditDate] = import_react.useState(today);
	const [editCategory, setEditCategory] = import_react.useState("General");
	const [editPriority, setEditPriority] = import_react.useState("medium");
	const [editDeadline, setEditDeadline] = import_react.useState("");
	const [editGoalId, setEditGoalId] = import_react.useState("");
	const [weekStart, setWeekStart] = import_react.useState(today);
	const [wins, setWins] = import_react.useState("");
	const [challenges, setChallenges] = import_react.useState("");
	const [nextWeekFocus, setNextWeekFocus] = import_react.useState("");
	const [rating, setRating] = import_react.useState(7);
	const todayTasks = import_react.useMemo(() => data.dailyPlanTasks.filter((t) => t.date === today), [data.dailyPlanTasks, today]);
	const todayDone = todayTasks.filter((t) => t.completed).length;
	const todayPct = todayTasks.length > 0 ? Math.round(todayDone / todayTasks.length * 100) : 0;
	const upcomingTasks = import_react.useMemo(() => data.dailyPlanTasks.filter((t) => t.date !== today).sort((a, b) => a.date.localeCompare(b.date)), [data.dailyPlanTasks, today]);
	const handleAddTask = (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		addDailyTask(title.trim(), timeBlock.trim(), date, goalId || void 0, category, priority, deadline || void 0);
		setTitle("");
		setDeadline("");
		setGoalId("");
	};
	const openEdit = (task) => {
		setEditingTask(task);
		setEditTitle(task.title);
		setEditTimeBlock(task.timeBlock);
		setEditDate(task.date);
		setEditCategory(task.category ?? "General");
		setEditPriority(task.priority ?? "medium");
		setEditDeadline(task.deadline ?? "");
		setEditGoalId(task.goalId ?? "");
	};
	const handleSaveEdit = (e) => {
		e.preventDefault();
		if (!editingTask || !editTitle.trim()) return;
		updateDailyTask(editingTask.id, {
			title: editTitle.trim(),
			timeBlock: editTimeBlock.trim() || "Focus Block",
			date: editDate,
			category: editCategory,
			priority: editPriority,
			deadline: editDeadline || void 0,
			goalId: editGoalId || void 0
		});
		setEditingTask(null);
	};
	const handleSaveReview = (e) => {
		e.preventDefault();
		if (!wins.trim() && !nextWeekFocus.trim()) return;
		addWeeklyReview({
			weekStartDate: weekStart,
			wins: wins.trim(),
			challenges: challenges.trim(),
			nextWeekFocus: nextWeekFocus.trim(),
			rating: Math.min(10, Math.max(1, rating))
		});
		setWins("");
		setChallenges("");
		setNextWeekFocus("");
	};
	const renderTaskRow = (task) => {
		const moveTarget = task.date === today ? tomorrow : today;
		const moveLabel = task.date === today ? "Move to tomorrow" : "Move to today";
		const linkedGoal = task.goalId ? data.goals.find((g) => g.id === task.goalId) : void 0;
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => toggleDailyTask(task.id),
				className: "flex items-start sm:items-center gap-3 min-w-0 flex-1 text-left min-h-[44px]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: `mt-0.5 sm:mt-0 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${task.completed ? "bg-[#E5484D] border-[#E5484D] text-white" : "border-[#D1D5DB] bg-white"}`,
					children: task.completed && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "min-w-0 flex-1 space-y-0.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: `text-sm font-medium leading-snug break-words ${task.completed ? "line-through text-[#6B7280]" : "text-[#111111]"}`,
						children: task.title
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs text-[#6B7280] leading-relaxed break-words",
						children: [
							task.timeBlock,
							" · ",
							task.category ?? "General",
							task.priority ? ` · ${task.priority} priority` : "",
							task.deadline ? ` · Due ${task.deadline}` : "",
							task.date !== today ? ` · ${task.date}` : "",
							linkedGoal ? ` · ${linkedGoal.title}` : ""
						]
					})]
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-end gap-1 shrink-0 pl-8 sm:pl-0",
				children: [
					!task.completed && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => moveTaskToDate(task.id, moveTarget),
						title: moveLabel,
						className: "inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-lg text-[11px] font-medium text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111111] whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: task.date === today ? "Tomorrow" : "Today" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
						onClick: () => openEdit(task),
						"aria-label": `Edit ${task.title}`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
						tone: "danger",
						onClick: () => setPendingDelete({
							kind: "task",
							id: task.id,
							label: task.title
						}),
						"aria-label": `Delete ${task.title}`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
					})
				]
			})]
		}, task.id);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Daily Planner & Review",
				subtitle: "Organize your priorities, plan ahead, and reflect each week (+15 XP per completed task)."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-5 flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs text-[#6B7280]",
						children: [
							"Today’s task progress (",
							today,
							")"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xl font-semibold tabular-nums text-[#111111]",
						children: [
							todayDone,
							" / ",
							todayTasks.length,
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-sm font-normal text-[#6B7280]",
								children: [
									"(",
									todayPct,
									"%)"
								]
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "w-full sm:w-56",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
						value: todayPct,
						max: 100,
						heightClass: "h-2"
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Planner sections",
				value: tab,
				onChange: setTab,
				items: [
					{
						id: "today",
						label: `Today (${todayTasks.length})`
					},
					{
						id: "upcoming",
						label: `Upcoming & Past (${upcomingTasks.length})`
					},
					{
						id: "review",
						label: `Weekly Review (${data.weeklyReviews.length})`
					}
				]
			}),
			(tab === "today" || tab === "upcoming") && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleAddTask,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Add task"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "e.g., Draft quarterly goal outline",
								value: title,
								onChange: (e) => setTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Scheduled date"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "date",
									value: date,
									onChange: (e) => setDate(e.target.value)
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Time block"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "09:00, Morning",
									value: timeBlock,
									onChange: (e) => setTimeBlock(e.target.value)
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Priority"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: priority,
									onChange: (e) => setPriority(e.target.value),
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "low",
											children: "Low"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "medium",
											children: "Medium"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "high",
											children: "High"
										})
									]
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Deadline (optional)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "date",
									value: deadline,
									onChange: (e) => setDeadline(e.target.value)
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Category"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Select, {
									value: category,
									onChange: (e) => setCategory(e.target.value),
									children: TASK_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: cat,
										children: cat
									}, cat))
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Link goal"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: goalId,
									onChange: (e) => setGoalId(e.target.value),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "",
										children: "None"
									}), data.goals.filter((g) => !g.completed && !g.archived).map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: g.id,
										children: g.title
									}, g.id))]
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								type: "submit",
								size: "sm",
								className: "w-full min-h-[44px]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), "Add to Planner"]
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0",
					children: (tab === "today" ? todayTasks : upcomingTasks).length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: tab === "today" ? "No tasks scheduled today" : "No upcoming or past tasks",
						description: "Use the form to add a time-blocked task connected to your daily priorities or active goals."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: (tab === "today" ? todayTasks : upcomingTasks).map(renderTaskRow)
					})
				})]
			}),
			tab === "review" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleSaveReview,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Weekly review (+45 XP)"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Week start"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "date",
									value: weekStart,
									onChange: (e) => setWeekStart(e.target.value)
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs text-[#6B7280] mb-1",
									children: "Week rating (1–10)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 1,
									max: 10,
									value: rating,
									onChange: (e) => setRating(Number(e.target.value) || 7),
									className: "font-mono tabular-nums"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 2,
								placeholder: "Key wins this week",
								value: wins,
								onChange: (e) => setWins(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 2,
								placeholder: "Obstacles or friction points",
								value: challenges,
								onChange: (e) => setChallenges(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 2,
								placeholder: "Main focus for next week",
								value: nextWeekFocus,
								onChange: (e) => setNextWeekFocus(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								className: "w-full",
								children: "Save Weekly Review"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.weeklyReviews.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No weekly reviews yet",
						description: "Reflect once per week to spot patterns and keep next week realistic."
					}) : data.weeklyReviews.map((review) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-5 space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: [
										"Week of ",
										review.weekStartDate,
										" · Rating ",
										review.rating,
										"/10"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
									"aria-label": "Delete review",
									size: "sm",
									tone: "danger",
									onClick: () => setPendingDelete({
										kind: "review",
										id: review.id,
										label: `review for week of ${review.weekStartDate}`
									}),
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
								})]
							}),
							review.wins && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm text-[#111111]",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-medium",
										children: "Wins:"
									}),
									" ",
									review.wins
								]
							}),
							review.challenges && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm text-[#4B5563]",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-medium text-[#111111]",
										children: "Challenges:"
									}),
									" ",
									review.challenges
								]
							}),
							review.nextWeekFocus && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm text-[#4B5563]",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-medium text-[#111111]",
										children: "Next week:"
									}),
									" ",
									review.nextWeekFocus
								]
							})
						]
					}, review.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(editingTask),
				onClose: () => setEditingTask(null),
				title: "Edit task",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveEdit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							value: editTitle,
							onChange: (e) => setEditTitle(e.target.value),
							placeholder: "Task title"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: editDate,
								onChange: (e) => setEditDate(e.target.value)
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								value: editTimeBlock,
								onChange: (e) => setEditTimeBlock(e.target.value),
								placeholder: "Time block"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: editPriority,
								onChange: (e) => setEditPriority(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "low",
										children: "Low priority"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "medium",
										children: "Medium priority"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "high",
										children: "High priority"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: editDeadline,
								onChange: (e) => setEditDeadline(e.target.value),
								"aria-label": "Deadline"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Select, {
								value: editCategory,
								onChange: (e) => setEditCategory(e.target.value),
								children: TASK_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: cat,
									children: cat
								}, cat))
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: editGoalId,
								onChange: (e) => setEditGoalId(e.target.value),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "",
									children: "No linked goal"
								}), data.goals.filter((g) => !g.archived).map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: g.id,
									children: g.title
								}, g.id))]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							className: "w-full",
							children: "Save Changes"
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ConfirmationDialog, {
				open: Boolean(pendingDelete),
				title: pendingDelete?.kind === "review" ? "Delete weekly review?" : "Delete task?",
				message: pendingDelete ? `Remove "${pendingDelete.label}"? This cannot be undone.` : "",
				confirmLabel: "Delete",
				onCancel: () => setPendingDelete(null),
				onConfirm: () => {
					if (pendingDelete) {
						if (pendingDelete.kind === "review") deleteWeeklyReview(pendingDelete.id);
						else deleteDailyTask(pendingDelete.id);
					}
					setPendingDelete(null);
				}
			})
		]
	});
};
export { PlannerView };
