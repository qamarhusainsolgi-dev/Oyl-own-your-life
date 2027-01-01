import { Dt as IconButton, Et as EmptyState, Ft as Surface, It as Textarea, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, Pt as Select, Tt as Button, Ut as Trash2, _t as ConfirmationDialog, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
import { n as OylLineChart } from "./Charts-DdL1HPqQ.js";
// src/views/FinanceView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FinanceView = () => {
	const { data, addFinanceEntry, updateFinanceEntry, deleteFinanceEntry, addSavingsGoal, updateSavingsGoal, deleteSavingsGoal, addBusinessIdea, updateBusinessIdeaStatus, deleteBusinessIdea } = useEvolve();
	const [tab, setTab] = import_react.useState("ledger");
	const [pendingDelete, setPendingDelete] = import_react.useState(null);
	const currency = data.preferences.currencySymbol || "$";
	const today = getTodayDateString();
	const [selectedMonth, setSelectedMonth] = import_react.useState(today.slice(0, 7));
	const [entryType, setEntryType] = import_react.useState("expense");
	const [amount, setAmount] = import_react.useState("");
	const [category, setCategory] = import_react.useState("Living");
	const [note, setNote] = import_react.useState("");
	const [entryDate, setEntryDate] = import_react.useState(today);
	const [editingEntry, setEditingEntry] = import_react.useState(null);
	const [editType, setEditType] = import_react.useState("expense");
	const [editAmount, setEditAmount] = import_react.useState("");
	const [editCategory, setEditCategory] = import_react.useState("");
	const [editNote, setEditNote] = import_react.useState("");
	const [editDate, setEditDate] = import_react.useState("");
	const [sgTitle, setSgTitle] = import_react.useState("");
	const [sgTarget, setSgTarget] = import_react.useState("");
	const [sgDeadline, setSgDeadline] = import_react.useState("");
	const [editingGoal, setEditingGoal] = import_react.useState(null);
	const [editSgTitle, setEditSgTitle] = import_react.useState("");
	const [editSgTarget, setEditSgTarget] = import_react.useState("");
	const [editSgCurrent, setEditSgCurrent] = import_react.useState("");
	const [editSgDeadline, setEditSgDeadline] = import_react.useState("");
	const [ideaTitle, setIdeaTitle] = import_react.useState("");
	const [ideaProblem, setIdeaProblem] = import_react.useState("");
	const [ideaSolution, setIdeaSolution] = import_react.useState("");
	const allTimeTotals = import_react.useMemo(() => {
		const income = data.financeEntries.filter((e) => e.type === "income").reduce((sum, e) => sum + e.amount, 0);
		const expense = data.financeEntries.filter((e) => e.type === "expense").reduce((sum, e) => sum + e.amount, 0);
		return {
			income,
			expense,
			net: income - expense
		};
	}, [data.financeEntries]);
	const monthEntries = import_react.useMemo(() => data.financeEntries.filter((e) => e.date.startsWith(selectedMonth)), [data.financeEntries, selectedMonth]);
	const monthTotals = import_react.useMemo(() => {
		const income = monthEntries.filter((e) => e.type === "income").reduce((sum, e) => sum + e.amount, 0);
		const expense = monthEntries.filter((e) => e.type === "expense").reduce((sum, e) => sum + e.amount, 0);
		return {
			income,
			expense,
			net: income - expense
		};
	}, [monthEntries]);
	const monthSparkPoints = import_react.useMemo(() => {
		if (monthEntries.length === 0) return [];
		const byDate = /* @__PURE__ */ new Map();
		for (const entry of monthEntries) {
			const signed = entry.type === "income" ? entry.amount : -entry.amount;
			byDate.set(entry.date, (byDate.get(entry.date) ?? 0) + signed);
		}
		const sortedDates = [...byDate.keys()].sort();
		let running = 0;
		return sortedDates.map((d) => {
			running += byDate.get(d) ?? 0;
			return {
				label: d.slice(5),
				value: Math.max(0, Math.round(running))
			};
		});
	}, [monthEntries]);
	const handleEntry = (e) => {
		e.preventDefault();
		const num = Number(amount);
		if (!Number.isFinite(num) || num <= 0) return;
		addFinanceEntry({
			type: entryType,
			amount: num,
			category: category.trim() || "General",
			note: note.trim(),
			date: entryDate || today
		});
		setAmount("");
		setNote("");
	};
	const openEditEntry = (entry) => {
		setEditingEntry(entry);
		setEditType(entry.type);
		setEditAmount(String(entry.amount));
		setEditCategory(entry.category);
		setEditNote(entry.note);
		setEditDate(entry.date);
	};
	const handleSaveEntry = (e) => {
		e.preventDefault();
		const num = Number(editAmount);
		if (!editingEntry || !Number.isFinite(num) || num <= 0) return;
		updateFinanceEntry(editingEntry.id, {
			type: editType,
			amount: num,
			category: editCategory.trim() || "General",
			note: editNote.trim(),
			date: editDate || editingEntry.date
		});
		setEditingEntry(null);
	};
	const handleSavings = (e) => {
		e.preventDefault();
		const target = Number(sgTarget);
		if (!sgTitle.trim() || !Number.isFinite(target) || target <= 0) return;
		addSavingsGoal({
			title: sgTitle.trim(),
			targetAmount: target,
			currentAmount: 0,
			deadline: sgDeadline
		});
		setSgTitle("");
		setSgTarget("");
		setSgDeadline("");
	};
	const openEditGoal = (goal) => {
		setEditingGoal(goal);
		setEditSgTitle(goal.title);
		setEditSgTarget(String(goal.targetAmount));
		setEditSgCurrent(String(goal.currentAmount));
		setEditSgDeadline(goal.deadline);
	};
	const handleSaveGoal = (e) => {
		e.preventDefault();
		const target = Number(editSgTarget);
		const current = Number(editSgCurrent);
		if (!editingGoal || !editSgTitle.trim() || !Number.isFinite(target) || target <= 0) return;
		updateSavingsGoal(editingGoal.id, Math.max(0, Number.isFinite(current) ? current : 0), {
			title: editSgTitle.trim(),
			targetAmount: target,
			deadline: editSgDeadline
		});
		setEditingGoal(null);
	};
	const handleIdea = (e) => {
		e.preventDefault();
		if (!ideaTitle.trim()) return;
		addBusinessIdea({
			title: ideaTitle.trim(),
			problem: ideaProblem.trim(),
			solution: ideaSolution.trim(),
			status: "concept",
			notes: ""
		});
		setIdeaTitle("");
		setIdeaProblem("");
		setIdeaSolution("");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Business & Finance",
				subtitle: "Track your personal income, expenses, savings targets, and business ideas privately on your device.",
				action: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						htmlFor: "fin-month",
						className: "text-xs text-[#6B7280] whitespace-nowrap",
						children: "Month"
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
						id: "fin-month",
						type: "month",
						value: selectedMonth,
						onChange: (e) => setSelectedMonth(e.target.value || today.slice(0, 7)),
						className: "w-40 min-h-[40px] text-xs font-mono tabular-nums"
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs text-[#6B7280]",
						children: [
							"Recorded cashflow for ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-[#111111]",
								children: selectedMonth
							}),
							" ",
							"(all-time net:",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono tabular-nums text-[#111111]",
								children: [
									allTimeTotals.net < 0 ? "-" : "",
									currency,
									Math.abs(allTimeTotals.net).toLocaleString(void 0, { maximumFractionDigits: 2 })
								]
							}),
							")"
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-4 space-y-1 border-[#A7F3D0] bg-[#ECFDF5]/65",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#047857] font-medium",
									children: "Recorded income"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#047857]",
									children: [currency, monthTotals.income.toLocaleString(void 0, { maximumFractionDigits: 2 })]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-4 space-y-1 border-[#F3C6C8] bg-[#FCEEEF]/65",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#C92F3A] font-medium",
									children: "Recorded expenses"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#C92F3A]",
									children: [currency, monthTotals.expense.toLocaleString(void 0, { maximumFractionDigits: 2 })]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
								className: "p-4 space-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280] font-medium",
									children: "Monthly net"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: `text-lg sm:text-xl font-mono font-semibold tabular-nums ${monthTotals.net < 0 ? "text-[#C92F3A]" : "text-[#111111]"}`,
									children: [
										monthTotals.net < 0 ? "-" : "",
										currency,
										Math.abs(monthTotals.net).toLocaleString(void 0, { maximumFractionDigits: 2 })
									]
								})]
							})
						]
					}),
					monthSparkPoints.length >= 2 && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-[#6B7280]",
							children: [
								"Cumulative balance trend (",
								selectedMonth,
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(OylLineChart, {
							points: monthSparkPoints,
							height: 110
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Finance sections",
				value: tab,
				onChange: setTab,
				items: [
					{
						id: "ledger",
						label: "Cashflow"
					},
					{
						id: "savings",
						label: "Savings Targets"
					},
					{
						id: "ideas",
						label: "Business Ideas"
					}
				]
			}),
			tab === "ledger" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleEntry,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Add recorded entry"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: entryType,
									onChange: (e) => setEntryType(e.target.value),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "expense",
										children: "Expense"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "income",
										children: "Income"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									step: "0.01",
									min: "0.01",
									required: true,
									placeholder: `Amount (${currency})`,
									value: amount,
									onChange: (e) => setAmount(e.target.value),
									className: "font-mono tabular-nums"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "Category",
									value: category,
									onChange: (e) => setCategory(e.target.value)
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "date",
									value: entryDate,
									onChange: (e) => setEntryDate(e.target.value),
									className: "font-mono tabular-nums"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Note (optional)",
								value: note,
								onChange: (e) => setNote(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								className: "w-full",
								children: "Save Entry"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0",
					children: monthEntries.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: `No entries recorded in ${selectedMonth}`,
						description: "Log income or expenses for this month, or switch months above to review earlier records."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: monthEntries.map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-4 px-4 py-3 text-sm",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-medium text-[#111111] truncate",
									children: entry.note || entry.category
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280] font-mono tabular-nums",
									children: [
										entry.date,
										" · ",
										entry.category,
										" · ",
										entry.type
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: `font-mono text-xs font-semibold tabular-nums mr-1 ${entry.type === "expense" ? "text-[#C92F3A]" : "text-[#111111]"}`,
										children: [
											entry.type === "income" ? "+" : "-",
											currency,
											entry.amount.toLocaleString(void 0, { maximumFractionDigits: 2 })
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										"aria-label": "Edit entry",
										size: "sm",
										onClick: () => openEditEntry(entry),
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										"aria-label": "Delete entry",
										size: "sm",
										tone: "danger",
										onClick: () => setPendingDelete({
											kind: "entry",
											id: entry.id,
											label: `${entry.category} (${entry.date})`
										}),
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}, entry.id))
					})
				})]
			}),
			tab === "savings" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleSavings,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Add savings target"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Targets are manual planning milestones and do not alter recorded cashflow totals."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "e.g., Emergency reserve",
								value: sgTitle,
								onChange: (e) => setSgTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								required: true,
								min: "1",
								placeholder: `Target (${currency})`,
								value: sgTarget,
								onChange: (e) => setSgTarget(e.target.value),
								className: "font-mono tabular-nums"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: sgDeadline,
								onChange: (e) => setSgDeadline(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								className: "w-full",
								children: "Create Target"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.savingsGoals.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No savings targets yet",
						description: "Track concrete reserves or equipment funds locally."
					}) : data.savingsGoals.map((goal) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-start justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1 basis-36",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold text-[#111111] break-words leading-snug",
										children: goal.title
									}), goal.deadline && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs font-mono text-[#6B7280]",
										children: ["Target date: ", goal.deadline]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1 shrink-0 ml-auto",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-mono text-xs tabular-nums text-[#6B7280] mr-1 whitespace-nowrap",
											children: [
												currency,
												goal.currentAmount.toLocaleString(),
												" / ",
												currency,
												goal.targetAmount.toLocaleString()
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
											"aria-label": `Edit ${goal.title}`,
											size: "sm",
											onClick: () => openEditGoal(goal),
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
											"aria-label": `Delete ${goal.title}`,
											size: "sm",
											tone: "danger",
											onClick: () => setPendingDelete({
												kind: "goal",
												id: goal.id,
												label: goal.title
											}),
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: goal.currentAmount,
								max: goal.targetAmount,
								heightClass: "h-1.5"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 0,
									value: goal.currentAmount,
									onChange: (e) => updateSavingsGoal(goal.id, Number(e.target.value) || 0),
									className: "w-32 min-h-[40px] text-xs font-mono tabular-nums"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-[#6B7280]",
									children: "Saved so far"
								})]
							})
						]
					}, goal.id))
				})]
			}),
			tab === "ideas" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleIdea,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Log business idea"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Idea title",
								value: ideaTitle,
								onChange: (e) => setIdeaTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 2,
								placeholder: "Problem it solves",
								value: ideaProblem,
								onChange: (e) => setIdeaProblem(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 2,
								placeholder: "Proposed solution",
								value: ideaSolution,
								onChange: (e) => setIdeaSolution(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								size: "sm",
								className: "w-full",
								children: "Save Idea"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.businessIdeas.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No business ideas recorded",
						description: "Document problems worth solving and track validation progress."
					}) : data.businessIdeas.map((idea) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-start justify-between gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111] break-words min-w-0 flex-1 basis-40",
									children: idea.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 shrink-0 ml-auto",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: idea.status,
										onChange: (e) => updateBusinessIdeaStatus(idea.id, e.target.value),
										className: "w-32 min-h-[40px] text-xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "concept",
												children: "Concept"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "validating",
												children: "Validating"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "building",
												children: "Building"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "launched",
												children: "Launched"
											})
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										"aria-label": `Delete ${idea.title}`,
										size: "sm",
										tone: "danger",
										onClick: () => setPendingDelete({
											kind: "idea",
											id: idea.id,
											label: idea.title
										}),
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}),
							idea.problem && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280]",
								children: ["Problem: ", idea.problem]
							}),
							idea.solution && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#4B5563]",
								children: ["Solution: ", idea.solution]
							})
						]
					}, idea.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(editingEntry),
				onClose: () => setEditingEntry(null),
				title: "Edit financial entry",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveEntry,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: editType,
								onChange: (e) => setEditType(e.target.value),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "expense",
									children: "Expense"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "income",
									children: "Income"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								step: "0.01",
								min: "0.01",
								required: true,
								value: editAmount,
								onChange: (e) => setEditAmount(e.target.value),
								className: "font-mono tabular-nums"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Category",
								value: editCategory,
								onChange: (e) => setEditCategory(e.target.value)
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: editDate,
								onChange: (e) => setEditDate(e.target.value),
								className: "font-mono tabular-nums"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Note (optional)",
							value: editNote,
							onChange: (e) => setEditNote(e.target.value)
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
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(editingGoal),
				onClose: () => setEditingGoal(null),
				title: "Edit savings target",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveGoal,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "Target title",
							value: editSgTitle,
							onChange: (e) => setEditSgTitle(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: [
									"Saved (",
									currency,
									")"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								min: 0,
								value: editSgCurrent,
								onChange: (e) => setEditSgCurrent(e.target.value),
								className: "font-mono tabular-nums"
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: [
									"Target (",
									currency,
									")"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								min: 1,
								required: true,
								value: editSgTarget,
								onChange: (e) => setEditSgTarget(e.target.value),
								className: "font-mono tabular-nums"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "date",
							value: editSgDeadline,
							onChange: (e) => setEditSgDeadline(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => setEditingGoal(null),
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
				title: "Delete item?",
				message: pendingDelete ? `Remove "${pendingDelete.label}"? This cannot be undone.` : "",
				confirmLabel: "Delete",
				onCancel: () => setPendingDelete(null),
				onConfirm: () => {
					if (pendingDelete) {
						if (pendingDelete.kind === "entry") deleteFinanceEntry(pendingDelete.id);
						else if (pendingDelete.kind === "goal") deleteSavingsGoal(pendingDelete.id);
						else deleteBusinessIdea(pendingDelete.id);
					}
					setPendingDelete(null);
				}
			})
		]
	});
};
export { FinanceView };
