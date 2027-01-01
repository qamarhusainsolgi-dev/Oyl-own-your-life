import { At as Textarea, Ct as Modal, Dt as SegmentedTabs, E as useEvolve, Et as SectionHeader, Ft as Trophy, Ht as Plus, It as Trash2, Ot as Select, Rt as Sparkles, St as Input, Tt as ProgressBar, Ut as Flame, at as getAttributeName, bt as EmptyState, ct as getSuggestedQuests, dt as ConfirmationDialog, en as require_react, ht as QuestCard, jt as require_jsx_runtime, kt as Surface, lt as getTodayDateString, n as computeDailyActionProgress, nt as ATTRIBUTE_DEFINITIONS, qt as Check, rt as DIFFICULTY_XP, st as getPastDateString, tn as __toESM, yt as Button } from "./index-EdEQTjos.js";
import { t as Pencil } from "./pencil-nsc7q6RY.js";
import { t as RotateCcw } from "./rotate-ccw-CO-hBUAs.js";
// src/views/MissionsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MissionsView = () => {
	const { data, addMission, updateMission, completeMission, skipMission, reopenMission, deleteMission, awardXp } = useEvolve();
	const [statusFilter, setStatusFilter] = import_react.useState("open");
	const [typeFilter, setTypeFilter] = import_react.useState("all");
	const [modalOpen, setModalOpen] = import_react.useState(false);
	const [editingMission, setEditingMission] = import_react.useState(null);
	const [pendingDelete, setPendingDelete] = import_react.useState(null);
	const [title, setTitle] = import_react.useState("");
	const [description, setDescription] = import_react.useState("");
	const [type, setType] = import_react.useState("daily");
	const [difficulty, setDifficulty] = import_react.useState("medium");
	const [attributeKey, setAttributeKey] = import_react.useState("discipline");
	const [deadline, setDeadline] = import_react.useState("");
	const suggested = getSuggestedQuests(data.preferences.selectedLifeAreas);
	const today = getTodayDateString();
	const dailyActions = computeDailyActionProgress(data, today);
	const todayActionsDone = dailyActions.totalActionsDone;
	const dailyBonusKey = dailyActions.dailyBonusKey;
	const dailyBonusClaimed = dailyActions.dailyBonusClaimed;
	const dailyBonusReady = dailyActions.dailyBonusReady;
	const weekStartDate = getPastDateString(6);
	const last7Set = new Set(Array.from({ length: 7 }, (_, i) => getPastDateString(i)));
	const weekHabitsDone = data.habitLogs.filter((l) => l.completed && last7Set.has(l.date)).length;
	const weekTasksDone = data.dailyPlanTasks.filter((t) => t.completed && last7Set.has(t.date)).length;
	const weekStudyDone = data.studySessions.filter((s) => last7Set.has(s.date)).length;
	const weekWorkoutsDone = data.workouts.filter((w) => last7Set.has(w.date)).length;
	const weeklyActionsDone = weekHabitsDone + weekTasksDone + weekStudyDone + weekWorkoutsDone;
	const weeklyBonusKey = `weekly_12_actions_${(() => {
		const dt = /* @__PURE__ */ new Date(`${today}T00:00:00`);
		const diff = (dt.getDay() + 6) % 7;
		dt.setDate(dt.getDate() - diff);
		return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
	})()}`;
	const weeklyBonusClaimed = data.xpEvents.some((ev) => ev.idempotencyKey === weeklyBonusKey);
	const weeklyBonusReady = weeklyActionsDone >= 12 && !weeklyBonusClaimed;
	const handleClaimDailyBonus = () => {
		if (!dailyBonusReady) return;
		awardXp({
			sourceId: dailyBonusKey,
			sourceType: "challenge",
			sourceModule: "missions",
			idempotencyKey: dailyBonusKey,
			amount: 100,
			reason: "Daily Mission Bonus: 3+ real actions completed today",
			attributeKey: "discipline"
		});
	};
	const handleClaimWeeklyBonus = () => {
		if (!weeklyBonusReady) return;
		awardXp({
			sourceId: weeklyBonusKey,
			sourceType: "challenge",
			sourceModule: "missions",
			idempotencyKey: weeklyBonusKey,
			amount: 250,
			reason: `Weekly Momentum Bonus: 12+ actions completed since ${weekStartDate}`,
			attributeKey: "productivity"
		});
	};
	const filtered = data.missions.filter((m) => {
		const matchesStatus = statusFilter === "completed" ? m.completed : statusFilter === "skipped" ? !m.completed && Boolean(m.skipped) : !m.completed && !m.skipped;
		const matchesType = typeFilter === "all" || m.type === typeFilter;
		return matchesStatus && matchesType;
	});
	const openCreate = () => {
		setEditingMission(null);
		setTitle("");
		setDescription("");
		setType("daily");
		setDifficulty("medium");
		setAttributeKey("discipline");
		setDeadline("");
		setModalOpen(true);
	};
	const openEdit = (mission) => {
		setEditingMission(mission);
		setTitle(mission.title);
		setDescription(mission.description);
		setType(mission.type);
		setDifficulty(mission.difficulty);
		setAttributeKey(mission.attributeKey);
		setDeadline(mission.deadline);
		setModalOpen(true);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		if (editingMission) updateMission(editingMission.id, {
			title,
			description,
			type,
			category: getAttributeName(attributeKey),
			difficulty,
			attributeKey,
			deadline
		});
		else addMission({
			title,
			description,
			type,
			category: getAttributeName(attributeKey),
			difficulty,
			attributeKey,
			deadline
		});
		setEditingMission(null);
		setModalOpen(false);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Quests & Missions",
				subtitle: "Turn meaningful effort into clear quests with duplicate-safe XP rewards.",
				action: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					onClick: openCreate,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), "New Mission"]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid md:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl bg-gradient-to-br from-[#E5484D] via-[#C92F3A] to-[#991B1B] text-white p-5 space-y-4 shadow-[0_8px_24px_rgba(201,47,58,0.22)]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1 min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] uppercase tracking-[0.12em] text-white/80 font-medium",
										children: "Daily Mission"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-base font-semibold",
										children: "Complete 3 Actions Today"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-white/85",
										children: "Habits, tasks, quests, focus logs, workouts, or reflections count. One bonus per day."
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FDE68A]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between text-xs font-mono tabular-nums",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [Math.min(3, todayActionsDone), " / 3 completed"] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-semibold",
									children: "+100 XP"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-2 w-full rounded-full bg-white/20 overflow-hidden",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-full rounded-full bg-white transition-all duration-300",
									style: { width: `${Math.min(100, Math.round(todayActionsDone / 3 * 100))}%` }
								})
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							disabled: !dailyBonusReady,
							onClick: handleClaimDailyBonus,
							className: `w-full min-h-[42px] rounded-lg px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${dailyBonusReady ? "bg-white text-[#C92F3A] hover:bg-white/95" : dailyBonusClaimed ? "bg-white/20 text-white cursor-default" : "bg-white/15 text-white/80 cursor-not-allowed"}`,
							children: dailyBonusClaimed ? "Claimed Today ✓" : dailyBonusReady ? "Claim +100 XP Bonus" : `${Math.max(0, 3 - todayActionsDone)} more action${3 - todayActionsDone === 1 ? "" : "s"} to unlock`
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-5 flex flex-col justify-between gap-4 border-[#DDD6FE] bg-[#F5F3FF]/50",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1 min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] uppercase tracking-[0.12em] text-[#6D28D9] font-medium",
										children: "Weekly Momentum"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-base font-semibold text-[#111111]",
										children: "Complete 12 Actions This Week"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#4B5563]",
										children: "Consistent habits, tasks, study logs, and workouts in the last 7 days."
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#DDD6FE] text-[#6D28D9]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between text-xs font-mono tabular-nums text-[#4B5563]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-3.5 h-3.5 text-[#E5484D]" }),
										Math.min(12, weeklyActionsDone),
										" / 12 completed"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-semibold text-[#6D28D9]",
									children: "+250 XP"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: Math.min(12, weeklyActionsDone),
								max: 12,
								heightClass: "h-2"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "button",
							variant: weeklyBonusReady ? "primary" : "outline",
							size: "sm",
							disabled: !weeklyBonusReady,
							onClick: handleClaimWeeklyBonus,
							className: "w-full",
							children: weeklyBonusClaimed ? "Claimed This Week ✓" : weeklyBonusReady ? "Claim +250 XP Bonus" : `${Math.max(0, 12 - weeklyActionsDone)} more this week`
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
					ariaLabel: "Mission status filter",
					value: statusFilter,
					onChange: setStatusFilter,
					items: [
						{
							id: "open",
							label: "Active"
						},
						{
							id: "completed",
							label: "Completed"
						},
						{
							id: "skipped",
							label: "Cancelled"
						}
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
					value: typeFilter,
					onChange: (e) => setTypeFilter(e.target.value),
					className: "w-36 min-h-[38px] text-xs",
					"aria-label": "Filter by mission type",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "all",
							children: "All types"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "daily",
							children: "Daily"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "weekly",
							children: "Weekly"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "personal",
							children: "Personal"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "learning",
							children: "Learning"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "fitness",
							children: "Fitness"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "discipline",
							children: "Discipline"
						})
					]
				})]
			}),
			filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
				title: `No ${statusFilter === "skipped" ? "cancelled" : statusFilter} missions`,
				description: "Create your own mission or add one of the deterministic recommendations aligned to your chosen life areas below.",
				action: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					size: "sm",
					onClick: openCreate,
					children: "Create Mission"
				})
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-3",
				children: filtered.map((mission, idx) => /* @__PURE__ */ import_jsx_runtime.jsx(QuestCard, {
					title: mission.title,
					description: mission.description,
					meta: `${mission.type} · ${mission.difficulty} · ${getAttributeName(mission.attributeKey)}${mission.deadline ? ` · Due ${mission.deadline}` : ""}`,
					xpReward: mission.xpReward,
					completed: mission.completed,
					featured: statusFilter === "open" && idx === 0 && mission.type === "daily",
					primaryAction: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [!mission.completed && !mission.skipped && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								size: "sm",
								onClick: () => completeMission(mission.id),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), "Complete"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => openEdit(mission),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" }), "Edit"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => skipMission(mission.id),
								children: "Cancel"
							})
						] }), !mission.completed && mission.skipped && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => reopenMission(mission.id),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), "Reopen"]
						})]
					}),
					secondaryActions: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setPendingDelete(mission),
						className: "inline-flex items-center gap-1 min-h-[40px] px-2.5 rounded-lg text-xs text-[#C92F3A] hover:bg-[#FCEEEF] transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), "Delete"]
					})
				}, mission.id))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				title: "Suggested missions for your focus areas",
				subtitle: "Rule-based suggestions matched locally—no AI required."
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid sm:grid-cols-2 gap-4",
				children: suggested.map((tpl) => {
					const exists = data.missions.some((m) => m.title === tpl.title && !m.completed);
					return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						subtle: true,
						className: "p-4 flex flex-col justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280] capitalize",
									children: [
										tpl.difficulty,
										" · ",
										getAttributeName(tpl.attributeKey),
										" ·",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-mono tabular-nums",
											children: [
												"+",
												DIFFICULTY_XP[tpl.difficulty],
												" XP"
											]
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111]",
									children: tpl.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#4B5563] leading-relaxed",
									children: tpl.description
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "outline",
							size: "sm",
							disabled: exists,
							onClick: () => addMission({
								title: tpl.title,
								description: tpl.description,
								type: tpl.type,
								category: tpl.category,
								difficulty: tpl.difficulty,
								attributeKey: tpl.attributeKey,
								deadline: ""
							}),
							children: exists ? "Already Active" : "Add to Missions"
						})]
					}, tpl.key);
				})
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: modalOpen,
				onClose: () => setModalOpen(false),
				title: editingMission ? "Edit mission" : "Create new mission",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Mission title"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "e.g., Write summary notes on chapter 2",
							value: title,
							onChange: (e) => setTitle(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-medium text-[#6B7280] mb-1",
							children: "Description"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 2,
							value: description,
							onChange: (e) => setDescription(e.target.value)
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-medium text-[#6B7280] mb-1",
								children: "Type"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: type,
								onChange: (e) => setType(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "daily",
										children: "Daily"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "weekly",
										children: "Weekly"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "personal",
										children: "Personal"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "learning",
										children: "Learning"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "fitness",
										children: "Fitness"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "discipline",
										children: "Discipline"
									})
								]
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-medium text-[#6B7280] mb-1",
								children: "Difficulty"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: difficulty,
								onChange: (e) => setDifficulty(e.target.value),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "easy",
										children: "Easy (+25 XP)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "medium",
										children: "Medium (+50 XP)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "hard",
										children: "Hard (+100 XP)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "elite",
										children: "Elite (+200 XP)"
									})
								]
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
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
								children: "Deadline (optional)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: deadline,
								onChange: (e) => setDeadline(e.target.value)
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							className: "w-full",
							children: editingMission ? "Save Changes" : "Save Mission"
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ConfirmationDialog, {
				open: Boolean(pendingDelete),
				title: "Delete quest?",
				message: pendingDelete ? `Remove "${pendingDelete.title}" from your quests? This cannot be undone.` : "",
				confirmLabel: "Delete",
				onCancel: () => setPendingDelete(null),
				onConfirm: () => {
					if (pendingDelete) deleteMission(pendingDelete.id);
					setPendingDelete(null);
				}
			})
		]
	});
};
export { MissionsView };
