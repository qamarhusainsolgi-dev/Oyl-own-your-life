import { Et as EmptyState, Ft as Surface, It as Textarea, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, Xt as Plus, _t as ConfirmationDialog, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, nn as Check, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Archive } from "./archive-Bcayk3nb.js";
import { n as Pause, t as Play } from "./play-BWuoYvZI.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
// src/views/GoalsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var GOAL_CATEGORIES = [
	"Personal",
	"Learning",
	"Fitness",
	"Finance",
	"Career",
	"Social",
	"Creative",
	"Mental"
];
var GOAL_STATUS_LABELS = {
	not_started: "Not Started",
	active: "Active",
	paused: "Paused",
	completed: "Completed"
};
function resolveGoalStatus(goal) {
	if (goal.completed) return "completed";
	if (goal.paused) return "paused";
	if (goal.status) return goal.status;
	const hasMilestoneDone = goal.milestones.some((m) => m.completed);
	return goal.progress === 0 && !hasMilestoneDone ? "not_started" : "active";
}
var GoalsView = () => {
	const { data, addGoal, updateGoal, addGoalMilestone, toggleGoalMilestone, toggleGoalComplete, toggleGoalPause, setGoalStatus, archiveGoal, deleteGoal } = useEvolve();
	const [statusFilter, setStatusFilter] = import_react.useState("active");
	const [timeframeFilter, setTimeframeFilter] = import_react.useState("all");
	const [modalOpen, setModalOpen] = import_react.useState(false);
	const [editingGoal, setEditingGoal] = import_react.useState(null);
	const [confirmDeleteGoal, setConfirmDeleteGoal] = import_react.useState(null);
	const [newMilestoneMap, setNewMilestoneMap] = import_react.useState({});
	const [title, setTitle] = import_react.useState("");
	const [description, setDescription] = import_react.useState("");
	const [timeframe, setTimeframe] = import_react.useState("monthly");
	const [category, setCategory] = import_react.useState("Personal");
	const [targetDate, setTargetDate] = import_react.useState("");
	const [progress, setProgress] = import_react.useState(0);
	const [milestonesText, setMilestonesText] = import_react.useState("");
	const filtered = data.goals.filter((g) => {
		const isArchived = Boolean(g.archived);
		const matchesStatus = statusFilter === "archived" ? isArchived : statusFilter === "all" ? !isArchived : statusFilter === "completed" ? !isArchived && g.completed : !isArchived && !g.completed;
		const matchesTime = timeframeFilter === "all" || g.timeframe === timeframeFilter;
		return matchesStatus && matchesTime;
	});
	const openCreate = () => {
		setEditingGoal(null);
		setTitle("");
		setDescription("");
		setTimeframe("monthly");
		setCategory("Personal");
		setTargetDate("");
		setProgress(0);
		setMilestonesText("");
		setModalOpen(true);
	};
	const openEdit = (goal) => {
		setEditingGoal(goal);
		setTitle(goal.title);
		setDescription(goal.description);
		setTimeframe(goal.timeframe);
		setCategory(goal.category);
		setTargetDate(goal.targetDate);
		setProgress(goal.progress);
		setMilestonesText("");
		setModalOpen(true);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		if (editingGoal) updateGoal(editingGoal.id, {
			title,
			description,
			timeframe,
			category,
			targetDate,
			progress: editingGoal.milestones.length === 0 ? progress : editingGoal.progress
		});
		else addGoal({
			title,
			description,
			timeframe,
			category,
			targetDate,
			milestones: milestonesText.split("\n")
		});
		setModalOpen(false);
		setEditingGoal(null);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Goals & Milestones",
				subtitle: "Set clear outcomes, break them into checkable steps, and move forward steadily.",
				action: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					onClick: openCreate,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), "New Goal"]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
					ariaLabel: "Goal status filter",
					value: statusFilter,
					onChange: setStatusFilter,
					items: [
						{
							id: "active",
							label: `Active (${data.goals.filter((g) => !g.archived && !g.completed).length})`
						},
						{
							id: "completed",
							label: `Completed (${data.goals.filter((g) => !g.archived && g.completed).length})`
						},
						{
							id: "archived",
							label: `Archived (${data.goals.filter((g) => g.archived).length})`
						},
						{
							id: "all",
							label: "All"
						}
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
					value: timeframeFilter,
					onChange: (e) => setTimeframeFilter(e.target.value),
					className: "w-full sm:w-44 min-h-[40px] text-xs",
					"aria-label": "Filter by timeframe",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "all",
							children: "All horizons"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "daily",
							children: "Daily"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "weekly",
							children: "Short-term (Weekly)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "monthly",
							children: "Medium-term (Monthly)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "long_term",
							children: "Long-term"
						})
					]
				})]
			}),
			filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
				title: "No goals match this filter",
				description: "Set a realistic goal and break it down into checkable milestones. Each milestone earns +30 XP.",
				action: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					size: "sm",
					onClick: openCreate,
					children: "Create First Goal"
				})
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-4",
				children: filtered.map((goal) => {
					const currentStatus = resolveGoalStatus(goal);
					const horizonLabel = goal.timeframe === "weekly" ? "Short-term" : goal.timeframe === "monthly" ? "Medium-term" : goal.timeframe === "long_term" ? "Long-term" : "Daily";
					return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1 min-w-0 flex-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs text-[#6B7280] leading-relaxed break-words",
											children: [
												horizonLabel,
												" · ",
												goal.category,
												" · ",
												GOAL_STATUS_LABELS[currentStatus],
												goal.targetDate ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: !goal.completed && goal.targetDate < getTodayDateString() ? "font-medium text-[#C92F3A]" : "font-mono tabular-nums",
													children: !goal.completed && goal.targetDate < getTodayDateString() ? `Overdue (${goal.targetDate})` : `Due ${goal.targetDate}`
												})] }) : null,
												goal.archived ? " · Archived" : ""
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "text-base font-semibold text-[#111111] break-words",
											children: goal.title
										}),
										goal.description && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-sm text-[#4B5563] leading-relaxed break-words",
											children: goal.description
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between sm:justify-end gap-2 shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: currentStatus,
										onChange: (e) => setGoalStatus(goal.id, e.target.value),
										"aria-label": `Status for ${goal.title}`,
										className: "flex-1 sm:flex-initial sm:w-32 min-h-[40px] text-xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "not_started",
												children: "Not Started"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "active",
												children: "Active"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "paused",
												children: "Paused"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "completed",
												children: "Completed"
											})
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-sm font-semibold tabular-nums text-[#111111] w-11 text-right shrink-0",
										children: [goal.progress, "%"]
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: goal.progress,
								max: 100,
								heightClass: "h-2"
							}),
							goal.milestones.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]",
								children: goal.milestones.map((ms) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => toggleGoalMilestone(goal.id, ms.id),
									className: "w-full flex items-center gap-3 py-3 min-h-[44px] text-left hover:bg-[#FAFAFA] transition-colors",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `flex h-4 w-4 shrink-0 items-center justify-center rounded border ${ms.completed ? "bg-[#E5484D] border-[#E5484D] text-white" : "border-[#D1D5DB] bg-white"}`,
										children: ms.completed && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3" })
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `text-sm ${ms.completed ? "line-through text-[#6B7280]" : "text-[#111111]"}`,
										children: ms.title
									})]
								}, ms.id))
							}),
							!goal.completed && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "Add a milestone...",
									value: newMilestoneMap[goal.id] ?? "",
									onChange: (e) => setNewMilestoneMap((prev) => ({
										...prev,
										[goal.id]: e.target.value
									})),
									className: "min-h-[40px] text-xs"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => {
										const val = (newMilestoneMap[goal.id] ?? "").trim();
										if (!val) return;
										addGoalMilestone(goal.id, val);
										setNewMilestoneMap((prev) => ({
											...prev,
											[goal.id]: ""
										}));
									},
									children: "Add"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5E7EB]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
											size: "sm",
											variant: goal.completed ? "outline" : "secondary",
											onClick: () => toggleGoalComplete(goal.id),
											children: goal.completed ? "Reopen" : "Complete"
										}),
										!goal.completed && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => toggleGoalPause(goal.id),
											children: [goal.paused ? /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }), goal.paused ? "Resume" : "Pause"]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => openEdit(goal),
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" }), "Edit"]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => archiveGoal(goal.id, !goal.archived),
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Archive, { className: "w-3.5 h-3.5" }), goal.archived ? "Restore" : "Archive"]
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setConfirmDeleteGoal(goal),
									className: "inline-flex items-center gap-1 min-h-[38px] px-2 text-xs text-[#C92F3A] hover:underline",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), "Delete"]
								})]
							})
						]
					}, goal.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: modalOpen,
				onClose: () => setModalOpen(false),
				title: editingGoal ? "Edit goal" : "Create new goal",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Goal title"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "e.g., Ship my first portfolio project",
							value: title,
							onChange: (e) => setTitle(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Description"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 2,
							placeholder: "Optional context or definition of done",
							value: description,
							onChange: (e) => setDescription(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-medium text-[#6B7280] mb-1",
									children: "Horizon"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: timeframe,
									onChange: (e) => setTimeframe(e.target.value),
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "daily",
											children: "Daily"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "weekly",
											children: "Short-term (Weekly)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "monthly",
											children: "Medium-term (Monthly)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "long_term",
											children: "Long-term"
										})
									]
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-medium text-[#6B7280] mb-1",
									children: "Category"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Select, {
									value: category,
									onChange: (e) => setCategory(e.target.value),
									children: GOAL_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: cat,
										children: cat
									}, cat))
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-medium text-[#6B7280] mb-1",
									children: "Target date"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "date",
									value: targetDate,
									onChange: (e) => setTargetDate(e.target.value)
								})] })
							]
						}),
						editingGoal && editingGoal.milestones.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: [
								"Progress (",
								progress,
								"%)"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							min: 0,
							max: 100,
							value: progress,
							onChange: (e) => setProgress(Math.max(0, Math.min(100, Number(e.target.value) || 0))),
							className: "font-mono tabular-nums"
						})] }) : !editingGoal ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Milestones (one per line)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 3,
							placeholder: "Define scope\nBuild core version\nTest and publish",
							value: milestonesText,
							onChange: (e) => setMilestonesText(e.target.value)
						})] }) : null,
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							className: "w-full",
							children: editingGoal ? "Save Changes" : "Save Goal"
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ConfirmationDialog, {
				open: Boolean(confirmDeleteGoal),
				title: "Delete goal?",
				message: `Permanently remove "${confirmDeleteGoal?.title ?? ""}" and its milestones? Past XP ledger history remains safely preserved.`,
				confirmLabel: "Confirm Delete",
				onCancel: () => setConfirmDeleteGoal(null),
				onConfirm: () => {
					if (confirmDeleteGoal) deleteGoal(confirmDeleteGoal.id);
					setConfirmDeleteGoal(null);
				}
			})
		]
	});
};
export { GoalsView };
