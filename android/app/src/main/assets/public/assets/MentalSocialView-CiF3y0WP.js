import { Dt as IconButton, Et as EmptyState, Ft as Surface, Gt as Sparkles, It as Textarea, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, Xt as Plus, _t as ConfirmationDialog, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
import { t as Target } from "./target-BD4oeEZu.js";
// src/views/MentalSocialView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MentalSocialView = () => {
	const { data, addGoal, addJournalEntry, updateJournalEntry, deleteJournalEntry, addPersonalChallenge, advanceChallengeDay, deletePersonalChallenge } = useEvolve();
	const [tab, setTab] = import_react.useState("journal");
	const [pendingDelete, setPendingDelete] = import_react.useState(null);
	const [mood, setMood] = import_react.useState(3);
	const [reflection, setReflection] = import_react.useState("");
	const [gratitude, setGratitude] = import_react.useState("");
	const [communicationPractice, setCommunicationPractice] = import_react.useState("");
	const [editingEntry, setEditingEntry] = import_react.useState(null);
	const [editMood, setEditMood] = import_react.useState(3);
	const [editReflection, setEditReflection] = import_react.useState("");
	const [editGratitude, setEditGratitude] = import_react.useState("");
	const [editComm, setEditComm] = import_react.useState("");
	const [chTitle, setChTitle] = import_react.useState("");
	const [chArea, setChArea] = import_react.useState("confidence");
	const [chDays, setChDays] = import_react.useState(7);
	const [goalTitle, setGoalTitle] = import_react.useState("");
	const [goalCategory, setGoalCategory] = import_react.useState("Mental");
	const mentalSocialGoals = import_react.useMemo(() => data.goals.filter((g) => !g.archived && ["mental", "social"].includes(g.category.toLowerCase())), [data.goals]);
	const handleAddGoal = (e) => {
		e.preventDefault();
		if (!goalTitle.trim()) return;
		addGoal({
			title: goalTitle.trim(),
			description: "",
			timeframe: "monthly",
			category: goalCategory,
			targetDate: "",
			milestones: []
		});
		setGoalTitle("");
	};
	const handleJournal = (e) => {
		e.preventDefault();
		if (!reflection.trim()) return;
		addJournalEntry({
			date: getTodayDateString(),
			mood,
			reflection: reflection.trim(),
			gratitude: gratitude.trim(),
			communicationPractice: communicationPractice.trim(),
			confidenceExercise: ""
		});
		setReflection("");
		setGratitude("");
		setCommunicationPractice("");
	};
	const openEditEntry = (entry) => {
		setEditingEntry(entry);
		setEditMood(entry.mood);
		setEditReflection(entry.reflection);
		setEditGratitude(entry.gratitude);
		setEditComm(entry.communicationPractice);
	};
	const handleSaveEntry = (e) => {
		e.preventDefault();
		if (!editingEntry || !editReflection.trim()) return;
		updateJournalEntry(editingEntry.id, {
			mood: Math.min(5, Math.max(1, editMood)),
			reflection: editReflection.trim(),
			gratitude: editGratitude.trim(),
			communicationPractice: editComm.trim()
		});
		setEditingEntry(null);
	};
	const handleChallenge = (e) => {
		e.preventDefault();
		if (!chTitle.trim()) return;
		addPersonalChallenge({
			title: chTitle.trim(),
			area: chArea,
			durationDays: Math.max(1, chDays)
		});
		setChTitle("");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Mental & Social",
				subtitle: "Private reflections, gratitude, and practical confidence challenges kept solely on your device."
			}),
			(() => {
				const todayStr = getTodayDateString();
				const todayEntry = data.journalEntries.find((e) => e.date === todayStr);
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_2px_10px_rgba(109,40,217,0.06)]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-3 min-w-0 flex-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6D28D9] text-white shadow-sm",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1 min-w-0 flex-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-semibold text-[#6D28D9]",
									children: "Today's Reflection"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-medium text-[#12131A] leading-snug line-clamp-2 break-words",
									children: todayEntry ? todayEntry.reflection : "Pause for 60 seconds and capture one honest thought from today (+25 XP)."
								}),
								todayEntry?.gratitude && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#373A47] line-clamp-2 break-words",
									children: ["Gratitude: ", todayEntry.gratitude]
								})
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-xs font-mono tabular-nums text-[#6D28D9] shrink-0",
						children: todayEntry ? `Check-in ${todayEntry.mood}/5` : todayStr
					})]
				});
			})(),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Mental and social sections",
				value: tab,
				onChange: setTab,
				items: [{
					id: "journal",
					label: "Reflection Journal"
				}, {
					id: "challenges",
					label: "Challenges"
				}]
			}),
			tab === "journal" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleJournal,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "New reflection (+25 XP)"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Personal check-in note (1–5)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								min: 1,
								max: 5,
								value: mood,
								onChange: (e) => setMood(Math.min(5, Math.max(1, Number(e.target.value) || 3))),
								className: "font-mono tabular-nums"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								required: true,
								rows: 4,
								placeholder: "What went well today, and what deserves a calm adjustment tomorrow?",
								value: reflection,
								onChange: (e) => setReflection(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "One thing I appreciate today (optional)",
								value: gratitude,
								onChange: (e) => setGratitude(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Communication practice note (optional)",
								value: communicationPractice,
								onChange: (e) => setCommunicationPractice(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								className: "w-full",
								children: "Save Reflection"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.journalEntries.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No journal entries yet",
						description: "Everything written here stays strictly inside your device’s IndexedDB."
					}) : data.journalEntries.map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-[#6B7280]",
									children: [
										entry.date,
										" · Check-in ",
										entry.mood,
										"/5"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-0.5 shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										onClick: () => openEditEntry(entry),
										"aria-label": "Edit reflection",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										tone: "danger",
										onClick: () => setPendingDelete({
											kind: "journal",
											id: entry.id,
											label: `reflection from ${entry.date}`
										}),
										"aria-label": "Delete reflection",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#111111] whitespace-pre-wrap leading-relaxed",
								children: entry.reflection
							}),
							entry.gratitude && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#4B5563]",
								children: ["Gratitude: ", entry.gratitude]
							}),
							entry.communicationPractice && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#4B5563]",
								children: ["Communication: ", entry.communicationPractice]
							})
						]
					}, entry.id))
				})]
			}),
			tab === "challenges" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleChallenge,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Create challenge"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "e.g., Speak up once in every meeting",
								value: chTitle,
								onChange: (e) => setChTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: chArea,
									onChange: (e) => setChArea(e.target.value),
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "confidence",
											children: "Confidence"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "communication",
											children: "Communication"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "emotional",
											children: "Emotional"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "mindset",
											children: "Mindset"
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 1,
									max: 90,
									value: chDays,
									onChange: (e) => setChDays(Number(e.target.value) || 7),
									className: "font-mono tabular-nums"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								className: "w-full",
								children: "Start Challenge"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.personalChallenges.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No personal challenges yet",
						description: "Finishing a multi-day challenge earns +100 XP."
					}) : data.personalChallenges.map((ch) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280] capitalize",
										children: [
											ch.area,
											" · ",
											ch.completed ? "Completed" : "In progress"
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold text-[#111111] truncate",
										children: ch.title
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-xs tabular-nums text-[#6B7280]",
										children: [
											ch.completedDays,
											" / ",
											ch.durationDays,
											" days"
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										"aria-label": `Delete ${ch.title}`,
										size: "sm",
										tone: "danger",
										onClick: () => setPendingDelete({
											kind: "challenge",
											id: ch.id,
											label: ch.title
										}),
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: ch.completedDays,
								max: ch.durationDays,
								heightClass: "h-1.5"
							}),
							!ch.completed && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => advanceChallengeDay(ch.id),
								children: "Log +1 Day"
							})
						]
					}, ch.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Target, { className: "w-4 h-4" })
					}), /* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Mental & social goals",
						subtitle: "Stored directly in your Goals module under the Mental or Social category."
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
					className: "p-4 space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleAddGoal,
						className: "grid sm:grid-cols-12 gap-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Add a personal mental or social goal...",
								value: goalTitle,
								onChange: (e) => setGoalTitle(e.target.value),
								className: "sm:col-span-7 min-h-[40px] text-xs"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: goalCategory,
								onChange: (e) => setGoalCategory(e.target.value),
								className: "sm:col-span-3 min-h-[40px] text-xs",
								"aria-label": "Goal category",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "Mental",
									children: "Mental"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "Social",
									children: "Social"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								type: "submit",
								size: "sm",
								variant: "outline",
								className: "sm:col-span-2 min-h-[40px]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add"]
							})
						]
					}), mentalSocialGoals.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B7280]",
						children: "No active Mental or Social goals yet. Add one here or assign any goal to those categories."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]",
						children: mentalSocialGoals.map((goal) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "py-3 space-y-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280]",
										children: goal.category
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-medium text-[#111111] truncate",
										children: goal.title
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0",
									children: goal.status === "completed" || goal.completed ? "Completed" : goal.status === "paused" || goal.paused ? "Paused" : `${goal.progress}%`
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: goal.progress,
								max: 100,
								heightClass: "h-1.5"
							})]
						}, goal.id))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(editingEntry),
				onClose: () => setEditingEntry(null),
				title: "Edit reflection",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveEntry,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs text-[#6B7280] mb-1",
							children: "Personal check-in note (1–5)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							min: 1,
							max: 5,
							value: editMood,
							onChange: (e) => setEditMood(Number(e.target.value) || 3),
							className: "font-mono tabular-nums"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							required: true,
							rows: 4,
							value: editReflection,
							onChange: (e) => setEditReflection(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Gratitude (optional)",
							value: editGratitude,
							onChange: (e) => setEditGratitude(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Communication practice note (optional)",
							value: editComm,
							onChange: (e) => setEditComm(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => setEditingEntry(null),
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
				open: Boolean(pendingDelete),
				title: "Delete entry?",
				message: pendingDelete ? `Remove "${pendingDelete.label}"? This cannot be undone.` : "",
				confirmLabel: "Delete",
				onCancel: () => setPendingDelete(null),
				onConfirm: () => {
					if (pendingDelete) {
						if (pendingDelete.kind === "journal") deleteJournalEntry(pendingDelete.id);
						else deletePersonalChallenge(pendingDelete.id);
					}
					setPendingDelete(null);
				}
			})
		]
	});
};
export { MentalSocialView };
