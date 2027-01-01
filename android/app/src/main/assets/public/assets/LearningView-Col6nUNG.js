import { Dt as IconButton, Et as EmptyState, Ft as Surface, It as Textarea, Lt as require_jsx_runtime, Mt as SectionHeader, Nt as SegmentedTabs, Ot as Input, Pt as Select, Rt as X, Tt as Button, Ut as Trash2, Xt as Plus, _t as ConfirmationDialog, ht as getTodayDateString, j as useEvolve, jt as ProgressBar, kt as Modal, ln as require_react, nn as Check, pt as getPastDateString, un as __toESM } from "./index-CJ8W4-bJ.js";
import { t as Pencil } from "./pencil-BWch0O2W.js";
// src/views/LearningView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var LearningView = () => {
	const { data, addLearningSubject, deleteLearningSubject, addLearningObjective, toggleLearningMilestone, deleteLearningObjective, addStudySession, updateStudySession, deleteStudySession, addReadingItem, updateReadingProgress, deleteReadingItem, addKnowledgeNote, updateKnowledgeNote, deleteKnowledgeNote } = useEvolve();
	const [tab, setTab] = import_react.useState("study");
	const [pendingDelete, setPendingDelete] = import_react.useState(null);
	const subjects = data.learningSubjects ?? [];
	const objectives = data.learningObjectives ?? [];
	const [newSubject, setNewSubject] = import_react.useState("");
	const [objTitle, setObjTitle] = import_react.useState("");
	const [objSubject, setObjSubject] = import_react.useState("");
	const [objTargetDate, setObjTargetDate] = import_react.useState("");
	const [objNotes, setObjNotes] = import_react.useState("");
	const [objMilestonesText, setObjMilestonesText] = import_react.useState("");
	const [subject, setSubject] = import_react.useState("");
	const [topic, setTopic] = import_react.useState("");
	const [durationMinutes, setDurationMinutes] = import_react.useState(30);
	const [studyDate, setStudyDate] = import_react.useState(getTodayDateString());
	const [studyNotes, setStudyNotes] = import_react.useState("");
	const [editingSession, setEditingSession] = import_react.useState(null);
	const [editSubject, setEditSubject] = import_react.useState("");
	const [editTopic, setEditTopic] = import_react.useState("");
	const [editDuration, setEditDuration] = import_react.useState(30);
	const [editDate, setEditDate] = import_react.useState("");
	const [editNotes, setEditNotes] = import_react.useState("");
	const [bookTitle, setBookTitle] = import_react.useState("");
	const [author, setAuthor] = import_react.useState("");
	const [totalPages, setTotalPages] = import_react.useState(250);
	const [noteTitle, setNoteTitle] = import_react.useState("");
	const [noteTag, setNoteTag] = import_react.useState("General");
	const [noteContent, setNoteContent] = import_react.useState("");
	const [editingNote, setEditingNote] = import_react.useState(null);
	const [editNoteTitle, setEditNoteTitle] = import_react.useState("");
	const [editNoteTag, setEditNoteTag] = import_react.useState("");
	const [editNoteContent, setEditNoteContent] = import_react.useState("");
	const stats = import_react.useMemo(() => {
		const last7Set = new Set(Array.from({ length: 7 }, (_, i) => getPastDateString(i)));
		const weeklySessionsList = data.studySessions.filter((s) => last7Set.has(s.date));
		const weeklyMinutes = weeklySessionsList.reduce((sum, s) => sum + s.durationMinutes, 0);
		const totalStudyMinutes = data.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0);
		const booksCompleted = data.readingItems.filter((b) => b.status === "completed").length;
		return {
			totalStudyMinutes,
			weeklyMinutes,
			weeklySessions: weeklySessionsList.length,
			sessionCount: data.studySessions.length,
			booksCompleted,
			totalBooks: data.readingItems.length
		};
	}, [data.studySessions, data.readingItems]);
	const handleAddSubject = (e) => {
		e.preventDefault();
		const cleaned = newSubject.trim();
		if (!cleaned) return;
		addLearningSubject(cleaned);
		setSubject(cleaned);
		setNewSubject("");
	};
	const handleAddObjective = (e) => {
		e.preventDefault();
		if (!objTitle.trim() || !objSubject.trim()) return;
		const milestones = objMilestonesText.split("\n").map((line) => line.trim()).filter(Boolean);
		addLearningObjective({
			title: objTitle.trim(),
			subject: objSubject.trim(),
			notes: objNotes.trim() || void 0,
			targetDate: objTargetDate || void 0,
			milestones
		});
		setObjTitle("");
		setObjSubject("");
		setObjTargetDate("");
		setObjNotes("");
		setObjMilestonesText("");
	};
	const handleStudy = (e) => {
		e.preventDefault();
		if (!subject.trim()) return;
		addStudySession({
			subject: subject.trim(),
			topic: topic.trim() || void 0,
			durationMinutes: Math.max(5, durationMinutes),
			notes: studyNotes.trim(),
			date: studyDate || getTodayDateString()
		});
		setSubject("");
		setTopic("");
		setStudyNotes("");
	};
	const openEditSession = (session) => {
		setEditingSession(session);
		setEditSubject(session.subject);
		setEditTopic(session.topic ?? "");
		setEditDuration(session.durationMinutes);
		setEditDate(session.date);
		setEditNotes(session.notes);
	};
	const handleSaveSession = (e) => {
		e.preventDefault();
		if (!editingSession || !editSubject.trim()) return;
		updateStudySession(editingSession.id, {
			subject: editSubject.trim(),
			topic: editTopic.trim() || void 0,
			durationMinutes: Math.max(1, editDuration),
			date: editDate || editingSession.date,
			notes: editNotes.trim()
		});
		setEditingSession(null);
	};
	const handleBook = (e) => {
		e.preventDefault();
		if (!bookTitle.trim()) return;
		addReadingItem({
			title: bookTitle.trim(),
			author: author.trim() || "Unknown",
			totalPages: Math.max(1, totalPages),
			currentPage: 0,
			status: "queued",
			notes: ""
		});
		setBookTitle("");
		setAuthor("");
	};
	const handleNote = (e) => {
		e.preventDefault();
		if (!noteTitle.trim() || !noteContent.trim()) return;
		addKnowledgeNote({
			title: noteTitle.trim(),
			tag: noteTag.trim() || "General",
			content: noteContent.trim()
		});
		setNoteTitle("");
		setNoteContent("");
	};
	const openEditNote = (note) => {
		setEditingNote(note);
		setEditNoteTitle(note.title);
		setEditNoteTag(note.tag);
		setEditNoteContent(note.content);
	};
	const handleSaveNote = (e) => {
		e.preventDefault();
		if (!editingNote || !editNoteTitle.trim() || !editNoteContent.trim()) return;
		updateKnowledgeNote(editingNote.id, {
			title: editNoteTitle.trim(),
			tag: editNoteTag.trim() || "General",
			content: editNoteContent.trim()
		});
		setEditingNote(null);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
				as: "h1",
				title: "Learning & Knowledge",
				subtitle: "Manage subjects, log focused study sessions, track reading, and retain notes locally."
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
									stats.weeklyMinutes,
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
									stats.weeklySessions,
									" ",
									stats.weeklySessions === 1 ? "session" : "sessions"
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Total study time"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
							children: [
								stats.totalStudyMinutes,
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-sans font-normal text-[#6B7280]",
									children: "min"
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Total sessions"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
							children: stats.sessionCount
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280]",
							children: "Books completed"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]",
							children: [
								stats.booksCompleted,
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-sans font-normal text-[#6B7280]",
									children: ["/ ", stats.totalBooks]
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SegmentedTabs, {
				ariaLabel: "Learning sections",
				value: tab,
				onChange: setTab,
				items: [
					{
						id: "study",
						label: "Study Sessions"
					},
					{
						id: "objectives",
						label: `Objectives (${objectives.length})`
					},
					{
						id: "reading",
						label: "Reading List"
					},
					{
						id: "notes",
						label: "Knowledge Notes"
					}
				]
			}),
			tab === "study" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-5 min-w-0 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-5 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Saved subjects"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
								onSubmit: handleAddSubject,
								className: "flex gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "Add subject (e.g., Systems Design)",
									value: newSubject,
									onChange: (e) => setNewSubject(e.target.value),
									className: "min-h-[38px] text-xs"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									type: "submit",
									size: "sm",
									variant: "outline",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
								})]
							}),
							subjects.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Save recurring subjects to pick them quickly when logging sessions."
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap gap-2",
								children: subjects.map((sub) => /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#111111]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setSubject(sub),
										className: "hover:text-[#C92F3A]",
										children: sub
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => deleteLearningSubject(sub),
										className: "text-[#6B7280] hover:text-[#C92F3A]",
										"aria-label": `Remove ${sub}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3 h-3" })
									})]
								}, sub))
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "p-5",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
							onSubmit: handleStudy,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111]",
									children: "Log study session"
								}),
								subjects.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
									value: subjects.includes(subject) ? subject : "",
									onChange: (e) => {
										if (e.target.value) setSubject(e.target.value);
									},
									className: "text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "",
										children: "Choose saved subject (optional)"
									}), subjects.map((sub) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: sub,
										children: sub
									}, sub))]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									required: true,
									placeholder: "Subject",
									value: subject,
									onChange: (e) => setSubject(e.target.value)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "Specific topic (optional)",
									value: topic,
									onChange: (e) => setTopic(e.target.value)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs text-[#6B7280] mb-1",
										children: "Duration (min)"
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
										value: studyDate,
										onChange: (e) => setStudyDate(e.target.value),
										className: "font-mono tabular-nums"
									})] })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
									rows: 3,
									placeholder: "Key takeaways or questions to review...",
									value: studyNotes,
									onChange: (e) => setStudyNotes(e.target.value)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									type: "submit",
									className: "w-full",
									size: "sm",
									children: "Save Session & Earn XP"
								})
							]
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.studySessions.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No study sessions logged",
						description: "Log focused learning blocks to build your Intelligence score over time."
					}) : data.studySessions.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-sm font-semibold text-[#111111] truncate",
									children: [s.subject, s.topic ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-normal text-[#6B7280]",
										children: [" · ", s.topic]
									}) : null]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono text-xs tabular-nums text-[#6B7280]",
									children: [
										s.durationMinutes,
										" min · ",
										s.date
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-0.5 shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
									onClick: () => openEditSession(s),
									"aria-label": `Edit ${s.subject}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
									tone: "danger",
									onClick: () => setPendingDelete({
										kind: "session",
										id: s.id,
										label: s.subject
									}),
									"aria-label": `Delete ${s.subject}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})]
						}), s.notes && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#4B5563] leading-relaxed",
							children: s.notes
						})]
					}, s.id))
				})]
			}),
			tab === "objectives" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleAddObjective,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "New learning objective"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Objective title (e.g., Master SQL indexing)",
								value: objTitle,
								onChange: (e) => setObjTitle(e.target.value)
							}),
							subjects.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: subjects.includes(objSubject) ? objSubject : "",
								onChange: (e) => {
									if (e.target.value) setObjSubject(e.target.value);
								},
								className: "text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "",
									children: "Choose saved subject (optional)"
								}), subjects.map((sub) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: sub,
									children: sub
								}, sub))]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Subject (e.g., Databases)",
								value: objSubject,
								onChange: (e) => setObjSubject(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Target date (optional)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: objTargetDate,
								onChange: (e) => setObjTargetDate(e.target.value),
								className: "font-mono tabular-nums"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Milestones (one per line, +25 XP each)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 3,
								placeholder: "Read documentation\nBuild practice queries\nBenchmark performance",
								value: objMilestonesText,
								onChange: (e) => setObjMilestonesText(e.target.value)
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								rows: 2,
								placeholder: "Notes or resources (optional)",
								value: objNotes,
								onChange: (e) => setObjNotes(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								className: "w-full",
								size: "sm",
								children: "Create Objective"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: objectives.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No learning objectives yet",
						description: "Break a larger subject into measurable milestones. Each completed milestone awards +25 Intelligence XP once."
					}) : objectives.map((obj) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280]",
										children: [obj.subject, obj.targetDate ? ` · Due ${obj.targetDate}` : ""]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold text-[#111111] truncate",
										children: obj.title
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-xs tabular-nums text-[#6B7280]",
										children: obj.completed ? "Completed" : `${obj.progress}%`
									}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										"aria-label": `Delete ${obj.title}`,
										size: "sm",
										tone: "danger",
										onClick: () => setPendingDelete({
											kind: "objective",
											id: obj.id,
											label: obj.title
										}),
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: obj.progress,
								max: 100,
								heightClass: "h-1.5"
							}),
							obj.notes && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#4B5563]",
								children: obj.notes
							}),
							obj.milestones.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]",
								children: obj.milestones.map((ms) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => toggleLearningMilestone(obj.id, ms.id),
									className: "w-full min-h-[40px] flex items-center gap-2.5 py-2 text-left text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `flex h-4 w-4 shrink-0 items-center justify-center rounded border ${ms.completed ? "bg-[#E5484D] border-[#E5484D] text-white" : "border-[#D1D5DB] bg-white"}`,
										children: ms.completed && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3" })
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: ms.completed ? "line-through text-[#6B7280]" : "text-[#111111]",
										children: ms.title
									})]
								}, ms.id))
							})
						]
					}, obj.id))
				})]
			}),
			tab === "reading" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleBook,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Add book or paper"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Title",
								value: bookTitle,
								onChange: (e) => setBookTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Author",
								value: author,
								onChange: (e) => setAuthor(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Total pages"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								min: 1,
								value: totalPages,
								onChange: (e) => setTotalPages(Number(e.target.value) || 200),
								className: "font-mono tabular-nums"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								className: "w-full",
								size: "sm",
								children: "Add to List"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.readingItems.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "Reading list is empty",
						description: "Track books, technical papers, or manuals. Finishing an item awards +80 Knowledge XP."
					}) : data.readingItems.map((book) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-start justify-between gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1 basis-36",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold text-[#111111] break-words leading-snug",
										children: book.title
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280] capitalize",
										children: [
											book.author,
											" · ",
											book.status
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 shrink-0 ml-auto",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-xs tabular-nums text-[#6B7280] whitespace-nowrap",
										children: [
											book.currentPage,
											" / ",
											book.totalPages,
											" pp"
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
										"aria-label": `Delete ${book.title}`,
										size: "sm",
										tone: "danger",
										onClick: () => setPendingDelete({
											kind: "reading",
											id: book.id,
											label: book.title
										}),
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
								value: book.currentPage,
								max: book.totalPages,
								heightClass: "h-1.5"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									type: "number",
									min: 0,
									max: book.totalPages,
									value: book.currentPage,
									onChange: (e) => updateReadingProgress(book.id, Number(e.target.value) || 0),
									className: "w-28 min-h-[40px] text-xs font-mono tabular-nums"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-[#6B7280]",
									children: "Current page"
								})]
							})
						]
					}, book.id))
				})]
			}),
			tab === "notes" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
					className: "lg:col-span-5 min-w-0 p-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleNote,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#111111]",
								children: "Save knowledge note"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								required: true,
								placeholder: "Note title",
								value: noteTitle,
								onChange: (e) => setNoteTitle(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Topic tag",
								value: noteTag,
								onChange: (e) => setNoteTag(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								required: true,
								rows: 4,
								placeholder: "Write concepts in your own words...",
								value: noteContent,
								onChange: (e) => setNoteContent(e.target.value)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "submit",
								className: "w-full",
								size: "sm",
								children: "Save Note"
							})
						]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-7 min-w-0 space-y-3",
					children: data.knowledgeNotes.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No knowledge notes yet",
						description: "Capture concise notes in your own words so useful ideas stay searchable locally."
					}) : data.knowledgeNotes.map((note) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
						className: "p-4 space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280]",
									children: [
										note.tag,
										" · ",
										note.createdAt.slice(0, 10)
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111] truncate",
									children: note.title
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-0.5 shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
									onClick: () => openEditNote(note),
									"aria-label": `Edit ${note.title}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
									tone: "danger",
									onClick: () => setPendingDelete({
										kind: "note",
										id: note.id,
										label: note.title
									}),
									"aria-label": `Delete ${note.title}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-[#4B5563] whitespace-pre-wrap leading-relaxed",
							children: note.content
						})]
					}, note.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: Boolean(editingSession),
				onClose: () => setEditingSession(null),
				title: "Edit study session",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveSession,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "Subject",
							value: editSubject,
							onChange: (e) => setEditSubject(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Specific topic (optional)",
							value: editTopic,
							onChange: (e) => setEditTopic(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Duration (min)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								min: 1,
								value: editDuration,
								onChange: (e) => setEditDuration(Number(e.target.value) || 1),
								className: "font-mono tabular-nums"
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs text-[#6B7280] mb-1",
								children: "Date"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "date",
								value: editDate,
								onChange: (e) => setEditDate(e.target.value),
								className: "font-mono tabular-nums"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							rows: 3,
							placeholder: "Notes",
							value: editNotes,
							onChange: (e) => setEditNotes(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => setEditingSession(null),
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
				open: Boolean(editingNote),
				onClose: () => setEditingNote(null),
				title: "Edit knowledge note",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveNote,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							required: true,
							placeholder: "Note title",
							value: editNoteTitle,
							onChange: (e) => setEditNoteTitle(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Topic tag",
							value: editNoteTag,
							onChange: (e) => setEditNoteTag(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							required: true,
							rows: 4,
							placeholder: "Write concepts in your own words...",
							value: editNoteContent,
							onChange: (e) => setEditNoteContent(e.target.value)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => setEditingNote(null),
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
						if (pendingDelete.kind === "session") deleteStudySession(pendingDelete.id);
						else if (pendingDelete.kind === "objective") deleteLearningObjective(pendingDelete.id);
						else if (pendingDelete.kind === "reading") deleteReadingItem(pendingDelete.id);
						else deleteKnowledgeNote(pendingDelete.id);
					}
					setPendingDelete(null);
				}
			})
		]
	});
};
export { LearningView };
