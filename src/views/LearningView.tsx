import React, { useMemo, useState } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { ConfirmationDialog } from '../components/DesignSystem';
import {
  Button,
  EmptyState,
  IconButton,
  Input,
  Modal,
  ProgressBar,
  SectionHeader,
  SegmentedTabs,
  Select,
  Surface,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getPastDateString, getTodayDateString } from '../engine/progression';
import type { KnowledgeNote, StudySession } from '../types/evolve';

export const LearningView: React.FC = () => {
  const {
    data,
    addLearningSubject,
    deleteLearningSubject,
    addLearningObjective,
    toggleLearningMilestone,
    deleteLearningObjective,
    addStudySession,
    updateStudySession,
    deleteStudySession,
    addReadingItem,
    updateReadingProgress,
    deleteReadingItem,
    addKnowledgeNote,
    updateKnowledgeNote,
    deleteKnowledgeNote,
  } = useEvolve();
  const [tab, setTab] = useState<'study' | 'objectives' | 'reading' | 'notes'>('study');
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'session' | 'objective' | 'reading' | 'note';
    id: string;
    label: string;
  } | null>(null);

  const subjects = data.learningSubjects ?? [];
  const objectives = data.learningObjectives ?? [];
  const [newSubject, setNewSubject] = useState('');

  const [objTitle, setObjTitle] = useState('');
  const [objSubject, setObjSubject] = useState('');
  const [objTargetDate, setObjTargetDate] = useState('');
  const [objNotes, setObjNotes] = useState('');
  const [objMilestonesText, setObjMilestonesText] = useState('');

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [studyDate, setStudyDate] = useState(getTodayDateString());
  const [studyNotes, setStudyNotes] = useState('');

  const [editingSession, setEditingSession] = useState<StudySession | null>(null);
  const [editSubject, setEditSubject] = useState('');
  const [editTopic, setEditTopic] = useState('');
  const [editDuration, setEditDuration] = useState(30);
  const [editDate, setEditDate] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const [bookTitle, setBookTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [totalPages, setTotalPages] = useState(250);

  const [noteTitle, setNoteTitle] = useState('');
  const [noteTag, setNoteTag] = useState('General');
  const [noteContent, setNoteContent] = useState('');

  const [editingNote, setEditingNote] = useState<KnowledgeNote | null>(null);
  const [editNoteTitle, setEditNoteTitle] = useState('');
  const [editNoteTag, setEditNoteTag] = useState('');
  const [editNoteContent, setEditNoteContent] = useState('');

  const stats = useMemo(() => {
    const last7Set = new Set(Array.from({ length: 7 }, (_, i) => getPastDateString(i)));
    const weeklySessionsList = data.studySessions.filter((s) => last7Set.has(s.date));
    const weeklyMinutes = weeklySessionsList.reduce((sum, s) => sum + s.durationMinutes, 0);
    const totalStudyMinutes = data.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0);
    const booksCompleted = data.readingItems.filter((b) => b.status === 'completed').length;
    return {
      totalStudyMinutes,
      weeklyMinutes,
      weeklySessions: weeklySessionsList.length,
      sessionCount: data.studySessions.length,
      booksCompleted,
      totalBooks: data.readingItems.length,
    };
  }, [data.studySessions, data.readingItems]);

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newSubject.trim();
    if (!cleaned) return;
    addLearningSubject(cleaned);
    setSubject(cleaned);
    setNewSubject('');
  };

  const handleAddObjective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!objTitle.trim() || !objSubject.trim()) return;
    const milestones = objMilestonesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    addLearningObjective({
      title: objTitle.trim(),
      subject: objSubject.trim(),
      notes: objNotes.trim() || undefined,
      targetDate: objTargetDate || undefined,
      milestones,
    });
    setObjTitle('');
    setObjSubject('');
    setObjTargetDate('');
    setObjNotes('');
    setObjMilestonesText('');
  };

  const handleStudy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    addStudySession({
      subject: subject.trim(),
      topic: topic.trim() || undefined,
      durationMinutes: Math.max(5, durationMinutes),
      notes: studyNotes.trim(),
      date: studyDate || getTodayDateString(),
    });
    setSubject('');
    setTopic('');
    setStudyNotes('');
  };

  const openEditSession = (session: StudySession) => {
    setEditingSession(session);
    setEditSubject(session.subject);
    setEditTopic(session.topic ?? '');
    setEditDuration(session.durationMinutes);
    setEditDate(session.date);
    setEditNotes(session.notes);
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSession || !editSubject.trim()) return;
    updateStudySession(editingSession.id, {
      subject: editSubject.trim(),
      topic: editTopic.trim() || undefined,
      durationMinutes: Math.max(1, editDuration),
      date: editDate || editingSession.date,
      notes: editNotes.trim(),
    });
    setEditingSession(null);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;
    addReadingItem({
      title: bookTitle.trim(),
      author: author.trim() || 'Unknown',
      totalPages: Math.max(1, totalPages),
      currentPage: 0,
      status: 'queued',
      notes: '',
    });
    setBookTitle('');
    setAuthor('');
  };

  const handleNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    addKnowledgeNote({
      title: noteTitle.trim(),
      tag: noteTag.trim() || 'General',
      content: noteContent.trim(),
    });
    setNoteTitle('');
    setNoteContent('');
  };

  const openEditNote = (note: KnowledgeNote) => {
    setEditingNote(note);
    setEditNoteTitle(note.title);
    setEditNoteTag(note.tag);
    setEditNoteContent(note.content);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNote || !editNoteTitle.trim() || !editNoteContent.trim()) return;
    updateKnowledgeNote(editingNote.id, {
      title: editNoteTitle.trim(),
      tag: editNoteTag.trim() || 'General',
      content: editNoteContent.trim(),
    });
    setEditingNote(null);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Learning & Knowledge"
        subtitle="Manage subjects, log focused study sessions, track reading, and retain notes locally."
      />

      {/* Real Learning Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Last 7 days</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {stats.weeklyMinutes}{' '}
            <span className="text-xs font-sans font-normal text-[#6B7280]">min</span>
          </p>
          <p className="text-xs text-[#6B7280] font-mono tabular-nums">
            {stats.weeklySessions} {stats.weeklySessions === 1 ? 'session' : 'sessions'}
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Total study time</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {stats.totalStudyMinutes}{' '}
            <span className="text-xs font-sans font-normal text-[#6B7280]">min</span>
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Total sessions</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {stats.sessionCount}
          </p>
        </Surface>
        <Surface className="p-4 space-y-1">
          <p className="text-xs text-[#6B7280]">Books completed</p>
          <p className="text-lg sm:text-2xl font-mono font-semibold tabular-nums text-[#111111]">
            {stats.booksCompleted}{' '}
            <span className="text-xs font-sans font-normal text-[#6B7280]">
              / {stats.totalBooks}
            </span>
          </p>
        </Surface>
      </div>

      <SegmentedTabs
        ariaLabel="Learning sections"
        value={tab}
        onChange={setTab}
        items={[
          { id: 'study', label: 'Study Sessions' },
          { id: 'objectives', label: `Objectives (${objectives.length})` },
          { id: 'reading', label: 'Reading List' },
          { id: 'notes', label: 'Knowledge Notes' },
        ]}
      />

      {tab === 'study' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <Surface className="p-5 space-y-3">
              <p className="text-sm font-semibold text-[#111111]">Saved subjects</p>
              <form onSubmit={handleAddSubject} className="flex gap-2">
                <Input
                  placeholder="Add subject (e.g., Systems Design)"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="min-h-[38px] text-xs"
                />
                <Button type="submit" size="sm" variant="outline">
                  <Plus className="w-3.5 h-3.5" />
                </Button>
              </form>
              {subjects.length === 0 ? (
                <p className="text-xs text-[#6B7280]">
                  Save recurring subjects to pick them quickly when logging sessions.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {subjects.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#111111]"
                    >
                      <button
                        type="button"
                        onClick={() => setSubject(sub)}
                        className="hover:text-[#C92F3A]"
                      >
                        {sub}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteLearningSubject(sub)}
                        className="text-[#6B7280] hover:text-[#C92F3A]"
                        aria-label={`Remove ${sub}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </Surface>

            <Surface className="p-5">
              <form onSubmit={handleStudy} className="space-y-3.5">
                <p className="text-sm font-semibold text-[#111111]">Log study session</p>
                {subjects.length > 0 && (
                  <Select
                    value={subjects.includes(subject) ? subject : ''}
                    onChange={(e) => {
                      if (e.target.value) setSubject(e.target.value);
                    }}
                    className="text-xs"
                  >
                    <option value="">Choose saved subject (optional)</option>
                    {subjects.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </Select>
                )}
                <Input
                  required
                  placeholder="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
                <Input
                  placeholder="Specific topic (optional)"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Duration (min)</label>
                    <Input
                      type="number"
                      min={5}
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value) || 30)}
                      className="font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Date</label>
                    <Input
                      type="date"
                      value={studyDate}
                      onChange={(e) => setStudyDate(e.target.value)}
                      className="font-mono tabular-nums"
                    />
                  </div>
                </div>
                <Textarea
                  rows={3}
                  placeholder="Key takeaways or questions to review..."
                  value={studyNotes}
                  onChange={(e) => setStudyNotes(e.target.value)}
                />
                <Button type="submit" className="w-full" size="sm">
                  Save Session & Earn XP
                </Button>
              </form>
            </Surface>
          </div>

          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.studySessions.length === 0 ? (
              <EmptyState
                title="No study sessions logged"
                description="Log focused learning blocks to build your Intelligence score over time."
              />
            ) : (
              data.studySessions.map((s) => (
                <Surface key={s.id} className="p-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#111111] truncate">
                        {s.subject}
                        {s.topic ? (
                          <span className="font-normal text-[#6B7280]"> · {s.topic}</span>
                        ) : null}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                        {s.durationMinutes} min · {s.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <IconButton onClick={() => openEditSession(s)} aria-label={`Edit ${s.subject}`}>
                        <Pencil className="w-3.5 h-3.5" />
                      </IconButton>
                      <IconButton
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'session',
                            id: s.id,
                            label: s.subject,
                          })
                        }
                        aria-label={`Delete ${s.subject}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  {s.notes && <p className="text-xs text-[#4B5563] leading-relaxed">{s.notes}</p>}
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'objectives' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleAddObjective} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">New learning objective</p>
              <Input
                required
                placeholder="Objective title (e.g., Master SQL indexing)"
                value={objTitle}
                onChange={(e) => setObjTitle(e.target.value)}
              />
              {subjects.length > 0 && (
                <Select
                  value={subjects.includes(objSubject) ? objSubject : ''}
                  onChange={(e) => {
                    if (e.target.value) setObjSubject(e.target.value);
                  }}
                  className="text-xs"
                >
                  <option value="">Choose saved subject (optional)</option>
                  {subjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </Select>
              )}
              <Input
                required
                placeholder="Subject (e.g., Databases)"
                value={objSubject}
                onChange={(e) => setObjSubject(e.target.value)}
              />
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Target date (optional)</label>
                <Input
                  type="date"
                  value={objTargetDate}
                  onChange={(e) => setObjTargetDate(e.target.value)}
                  className="font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">
                  Milestones (one per line, +25 XP each)
                </label>
                <Textarea
                  rows={3}
                  placeholder={'Read documentation\nBuild practice queries\nBenchmark performance'}
                  value={objMilestonesText}
                  onChange={(e) => setObjMilestonesText(e.target.value)}
                />
              </div>
              <Textarea
                rows={2}
                placeholder="Notes or resources (optional)"
                value={objNotes}
                onChange={(e) => setObjNotes(e.target.value)}
              />
              <Button type="submit" className="w-full" size="sm">
                Create Objective
              </Button>
            </form>
          </Surface>

          <div className="lg:col-span-7 min-w-0 space-y-3">
            {objectives.length === 0 ? (
              <EmptyState
                title="No learning objectives yet"
                description="Break a larger subject into measurable milestones. Each completed milestone awards +25 Intelligence XP once."
              />
            ) : (
              objectives.map((obj) => (
                <Surface key={obj.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">
                        {obj.subject}
                        {obj.targetDate ? ` · Due ${obj.targetDate}` : ''}
                      </p>
                      <p className="text-sm font-semibold text-[#111111] truncate">{obj.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                        {obj.completed ? 'Completed' : `${obj.progress}%`}
                      </span>
                      <IconButton
                        aria-label={`Delete ${obj.title}`}
                        size="sm"
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'objective',
                            id: obj.id,
                            label: obj.title,
                          })
                        }
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  <ProgressBar value={obj.progress} max={100} heightClass="h-1.5" />
                  {obj.notes && <p className="text-xs text-[#4B5563]">{obj.notes}</p>}
                  {obj.milestones.length > 0 && (
                    <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
                      {obj.milestones.map((ms) => (
                        <button
                          key={ms.id}
                          type="button"
                          onClick={() => toggleLearningMilestone(obj.id, ms.id)}
                          className="w-full min-h-[40px] flex items-center gap-2.5 py-2 text-left text-xs"
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              ms.completed
                                ? 'bg-[#E5484D] border-[#E5484D] text-white'
                                : 'border-[#D1D5DB] bg-white'
                            }`}
                          >
                            {ms.completed && <Check className="w-3 h-3" />}
                          </span>
                          <span
                            className={
                              ms.completed ? 'line-through text-[#6B7280]' : 'text-[#111111]'
                            }
                          >
                            {ms.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'reading' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleBook} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Add book or paper</p>
              <Input
                required
                placeholder="Title"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
              />
              <Input
                placeholder="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Total pages</label>
                <Input
                  type="number"
                  min={1}
                  value={totalPages}
                  onChange={(e) => setTotalPages(Number(e.target.value) || 200)}
                  className="font-mono tabular-nums"
                />
              </div>
              <Button type="submit" className="w-full" size="sm">
                Add to List
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.readingItems.length === 0 ? (
              <EmptyState
                title="Reading list is empty"
                description="Track books, technical papers, or manuals. Finishing an item awards +80 Knowledge XP."
              />
            ) : (
              data.readingItems.map((book) => (
                <Surface key={book.id} className="p-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1 basis-36">
                      <p className="text-sm font-semibold text-[#111111] break-words leading-snug">
                        {book.title}
                      </p>
                      <p className="text-xs text-[#6B7280] capitalize">
                        {book.author} · {book.status}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-auto">
                      <span className="font-mono text-xs tabular-nums text-[#6B7280] whitespace-nowrap">
                        {book.currentPage} / {book.totalPages} pp
                      </span>
                      <IconButton
                        aria-label={`Delete ${book.title}`}
                        size="sm"
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'reading',
                            id: book.id,
                            label: book.title,
                          })
                        }
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  <ProgressBar value={book.currentPage} max={book.totalPages} heightClass="h-1.5" />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min={0}
                      max={book.totalPages}
                      value={book.currentPage}
                      onChange={(e) => updateReadingProgress(book.id, Number(e.target.value) || 0)}
                      className="w-28 min-h-[40px] text-xs font-mono tabular-nums"
                    />
                    <span className="text-xs text-[#6B7280]">Current page</span>
                  </div>
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'notes' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleNote} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Save knowledge note</p>
              <Input
                required
                placeholder="Note title"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
              />
              <Input
                placeholder="Topic tag"
                value={noteTag}
                onChange={(e) => setNoteTag(e.target.value)}
              />
              <Textarea
                required
                rows={4}
                placeholder="Write concepts in your own words..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
              />
              <Button type="submit" className="w-full" size="sm">
                Save Note
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.knowledgeNotes.length === 0 ? (
              <EmptyState
                title="No knowledge notes yet"
                description="Capture concise notes in your own words so useful ideas stay searchable locally."
              />
            ) : (
              data.knowledgeNotes.map((note) => (
                <Surface key={note.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">
                        {note.tag} · {note.createdAt.slice(0, 10)}
                      </p>
                      <p className="text-sm font-semibold text-[#111111] truncate">{note.title}</p>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <IconButton onClick={() => openEditNote(note)} aria-label={`Edit ${note.title}`}>
                        <Pencil className="w-3.5 h-3.5" />
                      </IconButton>
                      <IconButton
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'note',
                            id: note.id,
                            label: note.title,
                          })
                        }
                        aria-label={`Delete ${note.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  <p className="text-sm text-[#4B5563] whitespace-pre-wrap leading-relaxed">
                    {note.content}
                  </p>
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      <Modal
        open={Boolean(editingSession)}
        onClose={() => setEditingSession(null)}
        title="Edit study session"
      >
        <form onSubmit={handleSaveSession} className="space-y-3.5">
          <Input
            required
            placeholder="Subject"
            value={editSubject}
            onChange={(e) => setEditSubject(e.target.value)}
          />
          <Input
            placeholder="Specific topic (optional)"
            value={editTopic}
            onChange={(e) => setEditTopic(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Duration (min)</label>
              <Input
                type="number"
                min={1}
                value={editDuration}
                onChange={(e) => setEditDuration(Number(e.target.value) || 1)}
                className="font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Date</label>
              <Input
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className="font-mono tabular-nums"
              />
            </div>
          </div>
          <Textarea
            rows={3}
            placeholder="Notes"
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditingSession(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(editingNote)}
        onClose={() => setEditingNote(null)}
        title="Edit knowledge note"
      >
        <form onSubmit={handleSaveNote} className="space-y-3.5">
          <Input
            required
            placeholder="Note title"
            value={editNoteTitle}
            onChange={(e) => setEditNoteTitle(e.target.value)}
          />
          <Input
            placeholder="Topic tag"
            value={editNoteTag}
            onChange={(e) => setEditNoteTag(e.target.value)}
          />
          <Textarea
            required
            rows={4}
            placeholder="Write concepts in your own words..."
            value={editNoteContent}
            onChange={(e) => setEditNoteContent(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditingNote(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(pendingDelete)}
        title="Delete item?"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.label}"? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            if (pendingDelete.kind === 'session') deleteStudySession(pendingDelete.id);
            else if (pendingDelete.kind === 'objective') deleteLearningObjective(pendingDelete.id);
            else if (pendingDelete.kind === 'reading') deleteReadingItem(pendingDelete.id);
            else deleteKnowledgeNote(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
