import React, { useMemo, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { ConfirmationDialog } from '../components/DesignSystem';
import { OylLineChart } from '../components/Charts';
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
import { getTodayDateString } from '../engine/progression';
import type { BusinessIdea, FinanceEntry, SavingsGoal } from '../types/evolve';

export const FinanceView: React.FC = () => {
  const {
    data,
    addFinanceEntry,
    updateFinanceEntry,
    deleteFinanceEntry,
    addSavingsGoal,
    updateSavingsGoal,
    deleteSavingsGoal,
    addBusinessIdea,
    updateBusinessIdeaStatus,
    deleteBusinessIdea,
  } = useEvolve();
  const [tab, setTab] = useState<'ledger' | 'savings' | 'ideas'>('ledger');
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'entry' | 'goal' | 'idea';
    id: string;
    label: string;
  } | null>(null);
  const currency = data.preferences.currencySymbol || '$';
  const today = getTodayDateString();
  const [selectedMonth, setSelectedMonth] = useState(today.slice(0, 7));

  const [entryType, setEntryType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Living');
  const [note, setNote] = useState('');
  const [entryDate, setEntryDate] = useState(today);

  const [editingEntry, setEditingEntry] = useState<FinanceEntry | null>(null);
  const [editType, setEditType] = useState<'income' | 'expense'>('expense');
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editDate, setEditDate] = useState('');

  const [sgTitle, setSgTitle] = useState('');
  const [sgTarget, setSgTarget] = useState('');
  const [sgDeadline, setSgDeadline] = useState('');

  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);
  const [editSgTitle, setEditSgTitle] = useState('');
  const [editSgTarget, setEditSgTarget] = useState('');
  const [editSgCurrent, setEditSgCurrent] = useState('');
  const [editSgDeadline, setEditSgDeadline] = useState('');

  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaProblem, setIdeaProblem] = useState('');
  const [ideaSolution, setIdeaSolution] = useState('');

  const allTimeTotals = useMemo(() => {
    const income = data.financeEntries
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const expense = data.financeEntries
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    return { income, expense, net: income - expense };
  }, [data.financeEntries]);

  const monthEntries = useMemo(
    () => data.financeEntries.filter((e) => e.date.startsWith(selectedMonth)),
    [data.financeEntries, selectedMonth]
  );

  const monthTotals = useMemo(() => {
    const income = monthEntries
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const expense = monthEntries
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    return { income, expense, net: income - expense };
  }, [monthEntries]);

  const monthSparkPoints = useMemo(() => {
    if (monthEntries.length === 0) return [];
    const byDate = new Map<string, number>();
    for (const entry of monthEntries) {
      const signed = entry.type === 'income' ? entry.amount : -entry.amount;
      byDate.set(entry.date, (byDate.get(entry.date) ?? 0) + signed);
    }
    const sortedDates = [...byDate.keys()].sort();
    let running = 0;
    return sortedDates.map((d) => {
      running += byDate.get(d) ?? 0;
      return { label: d.slice(5), value: Math.max(0, Math.round(running)) };
    });
  }, [monthEntries]);

  const handleEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return;
    addFinanceEntry({
      type: entryType,
      amount: num,
      category: category.trim() || 'General',
      note: note.trim(),
      date: entryDate || today,
    });
    setAmount('');
    setNote('');
  };

  const openEditEntry = (entry: FinanceEntry) => {
    setEditingEntry(entry);
    setEditType(entry.type);
    setEditAmount(String(entry.amount));
    setEditCategory(entry.category);
    setEditNote(entry.note);
    setEditDate(entry.date);
  };

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(editAmount);
    if (!editingEntry || !Number.isFinite(num) || num <= 0) return;
    updateFinanceEntry(editingEntry.id, {
      type: editType,
      amount: num,
      category: editCategory.trim() || 'General',
      note: editNote.trim(),
      date: editDate || editingEntry.date,
    });
    setEditingEntry(null);
  };

  const handleSavings = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(sgTarget);
    if (!sgTitle.trim() || !Number.isFinite(target) || target <= 0) return;
    addSavingsGoal({
      title: sgTitle.trim(),
      targetAmount: target,
      currentAmount: 0,
      deadline: sgDeadline,
    });
    setSgTitle('');
    setSgTarget('');
    setSgDeadline('');
  };

  const openEditGoal = (goal: SavingsGoal) => {
    setEditingGoal(goal);
    setEditSgTitle(goal.title);
    setEditSgTarget(String(goal.targetAmount));
    setEditSgCurrent(String(goal.currentAmount));
    setEditSgDeadline(goal.deadline);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(editSgTarget);
    const current = Number(editSgCurrent);
    if (!editingGoal || !editSgTitle.trim() || !Number.isFinite(target) || target <= 0) return;
    updateSavingsGoal(editingGoal.id, Math.max(0, Number.isFinite(current) ? current : 0), {
      title: editSgTitle.trim(),
      targetAmount: target,
      deadline: editSgDeadline,
    });
    setEditingGoal(null);
  };

  const handleIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaTitle.trim()) return;
    addBusinessIdea({
      title: ideaTitle.trim(),
      problem: ideaProblem.trim(),
      solution: ideaSolution.trim(),
      status: 'concept',
      notes: '',
    });
    setIdeaTitle('');
    setIdeaProblem('');
    setIdeaSolution('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Business & Finance"
        subtitle="Track your personal income, expenses, savings targets, and business ideas privately on your device."
        action={
          <div className="flex items-center gap-2">
            <label htmlFor="fin-month" className="text-xs text-[#6B7280] whitespace-nowrap">
              Month
            </label>
            <Input
              id="fin-month"
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value || today.slice(0, 7))}
              className="w-40 min-h-[40px] text-xs font-mono tabular-nums"
            />
          </div>
        }
      />

      {/* Recorded Monthly Cashflow Summary */}
      <div className="space-y-2">
        <p className="text-xs text-[#6B7280]">
          Recorded cashflow for <span className="font-mono text-[#111111]">{selectedMonth}</span>{' '}
          (all-time net:{' '}
          <span className="font-mono tabular-nums text-[#111111]">
            {allTimeTotals.net < 0 ? '-' : ''}
            {currency}
            {Math.abs(allTimeTotals.net).toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
          )
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <Surface className="p-4 space-y-1 border-[#A7F3D0] bg-[#ECFDF5]/65">
            <p className="text-xs text-[#047857] font-medium">Recorded income</p>
            <p className="text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#047857]">
              {currency}
              {monthTotals.income.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </p>
          </Surface>
          <Surface className="p-4 space-y-1 border-[#F3C6C8] bg-[#FCEEEF]/65">
            <p className="text-xs text-[#C92F3A] font-medium">Recorded expenses</p>
            <p className="text-lg sm:text-xl font-mono font-semibold tabular-nums text-[#C92F3A]">
              {currency}
              {monthTotals.expense.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </p>
          </Surface>
          <Surface className="p-4 space-y-1">
            <p className="text-xs text-[#6B7280] font-medium">Monthly net</p>
            <p
              className={`text-lg sm:text-xl font-mono font-semibold tabular-nums ${
                monthTotals.net < 0 ? 'text-[#C92F3A]' : 'text-[#111111]'
              }`}
            >
              {monthTotals.net < 0 ? '-' : ''}
              {currency}
              {Math.abs(monthTotals.net).toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </p>
          </Surface>
        </div>

        {monthSparkPoints.length >= 2 && (
          <Surface className="p-4 space-y-2">
            <p className="text-xs text-[#6B7280]">Cumulative balance trend ({selectedMonth})</p>
            <OylLineChart points={monthSparkPoints} height={110} />
          </Surface>
        )}
      </div>

      <SegmentedTabs
        ariaLabel="Finance sections"
        value={tab}
        onChange={setTab}
        items={[
          { id: 'ledger', label: 'Cashflow' },
          { id: 'savings', label: 'Savings Targets' },
          { id: 'ideas', label: 'Business Ideas' },
        ]}
      />

      {tab === 'ledger' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleEntry} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Add recorded entry</p>
              <div className="grid grid-cols-2 gap-3">
                <Select
                  value={entryType}
                  onChange={(e) => setEntryType(e.target.value as 'income' | 'expense')}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </Select>
                <Input
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  placeholder={`Amount (${currency})`}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="font-mono tabular-nums"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
                <Input
                  type="date"
                  value={entryDate}
                  onChange={(e) => setEntryDate(e.target.value)}
                  className="font-mono tabular-nums"
                />
              </div>
              <Input
                placeholder="Note (optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                Save Entry
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0">
            {monthEntries.length === 0 ? (
              <EmptyState
                title={`No entries recorded in ${selectedMonth}`}
                description="Log income or expenses for this month, or switch months above to review earlier records."
              />
            ) : (
              <Surface className="divide-y divide-[#E5E7EB]">
                {monthEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#111111] truncate">
                        {entry.note || entry.category}
                      </p>
                      <p className="text-xs text-[#6B7280] font-mono tabular-nums">
                        {entry.date} · {entry.category} · {entry.type}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums mr-1 ${
                          entry.type === 'expense' ? 'text-[#C92F3A]' : 'text-[#111111]'
                        }`}
                      >
                        {entry.type === 'income' ? '+' : '-'}
                        {currency}
                        {entry.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                      <IconButton
                        aria-label="Edit entry"
                        size="sm"
                        onClick={() => openEditEntry(entry)}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </IconButton>
                      <IconButton
                        aria-label="Delete entry"
                        size="sm"
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'entry',
                            id: entry.id,
                            label: `${entry.category} (${entry.date})`,
                          })
                        }
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                ))}
              </Surface>
            )}
          </div>
        </div>
      )}

      {tab === 'savings' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleSavings} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Add savings target</p>
              <p className="text-xs text-[#6B7280]">
                Targets are manual planning milestones and do not alter recorded cashflow totals.
              </p>
              <Input
                required
                placeholder="e.g., Emergency reserve"
                value={sgTitle}
                onChange={(e) => setSgTitle(e.target.value)}
              />
              <Input
                type="number"
                required
                min="1"
                placeholder={`Target (${currency})`}
                value={sgTarget}
                onChange={(e) => setSgTarget(e.target.value)}
                className="font-mono tabular-nums"
              />
              <Input
                type="date"
                value={sgDeadline}
                onChange={(e) => setSgDeadline(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                Create Target
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.savingsGoals.length === 0 ? (
              <EmptyState
                title="No savings targets yet"
                description="Track concrete reserves or equipment funds locally."
              />
            ) : (
              data.savingsGoals.map((goal) => (
                <Surface key={goal.id} className="p-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 basis-36">
                      <p className="text-sm font-semibold text-[#111111] break-words leading-snug">
                        {goal.title}
                      </p>
                      {goal.deadline && (
                        <p className="text-xs font-mono text-[#6B7280]">Target date: {goal.deadline}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0 ml-auto">
                      <span className="font-mono text-xs tabular-nums text-[#6B7280] mr-1 whitespace-nowrap">
                        {currency}
                        {goal.currentAmount.toLocaleString()} / {currency}
                        {goal.targetAmount.toLocaleString()}
                      </span>
                      <IconButton
                        aria-label={`Edit ${goal.title}`}
                        size="sm"
                        onClick={() => openEditGoal(goal)}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </IconButton>
                      <IconButton
                        aria-label={`Delete ${goal.title}`}
                        size="sm"
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'goal',
                            id: goal.id,
                            label: goal.title,
                          })
                        }
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  <ProgressBar
                    value={goal.currentAmount}
                    max={goal.targetAmount}
                    heightClass="h-1.5"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min={0}
                      value={goal.currentAmount}
                      onChange={(e) => updateSavingsGoal(goal.id, Number(e.target.value) || 0)}
                      className="w-32 min-h-[40px] text-xs font-mono tabular-nums"
                    />
                    <span className="text-xs text-[#6B7280]">Saved so far</span>
                  </div>
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'ideas' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Surface className="lg:col-span-5 min-w-0 p-5">
            <form onSubmit={handleIdea} className="space-y-3.5">
              <p className="text-sm font-semibold text-[#111111]">Log business idea</p>
              <Input
                required
                placeholder="Idea title"
                value={ideaTitle}
                onChange={(e) => setIdeaTitle(e.target.value)}
              />
              <Textarea
                rows={2}
                placeholder="Problem it solves"
                value={ideaProblem}
                onChange={(e) => setIdeaProblem(e.target.value)}
              />
              <Textarea
                rows={2}
                placeholder="Proposed solution"
                value={ideaSolution}
                onChange={(e) => setIdeaSolution(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                Save Idea
              </Button>
            </form>
          </Surface>
          <div className="lg:col-span-7 min-w-0 space-y-3">
            {data.businessIdeas.length === 0 ? (
              <EmptyState
                title="No business ideas recorded"
                description="Document problems worth solving and track validation progress."
              />
            ) : (
              data.businessIdeas.map((idea) => (
                <Surface key={idea.id} className="p-4 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2.5">
                    <p className="text-sm font-semibold text-[#111111] break-words min-w-0 flex-1 basis-40">
                      {idea.title}
                    </p>
                    <div className="flex items-center gap-2 shrink-0 ml-auto">
                      <Select
                        value={idea.status}
                        onChange={(e) =>
                          updateBusinessIdeaStatus(
                            idea.id,
                            e.target.value as BusinessIdea['status']
                          )
                        }
                        className="w-32 min-h-[40px] text-xs"
                      >
                        <option value="concept">Concept</option>
                        <option value="validating">Validating</option>
                        <option value="building">Building</option>
                        <option value="launched">Launched</option>
                      </Select>
                      <IconButton
                        aria-label={`Delete ${idea.title}`}
                        size="sm"
                        tone="danger"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'idea',
                            id: idea.id,
                            label: idea.title,
                          })
                        }
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </IconButton>
                    </div>
                  </div>
                  {idea.problem && <p className="text-xs text-[#6B7280]">Problem: {idea.problem}</p>}
                  {idea.solution && (
                    <p className="text-xs text-[#4B5563]">Solution: {idea.solution}</p>
                  )}
                </Surface>
              ))
            )}
          </div>
        </div>
      )}

      <Modal
        open={Boolean(editingEntry)}
        onClose={() => setEditingEntry(null)}
        title="Edit financial entry"
      >
        <form onSubmit={handleSaveEntry} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <Select
              value={editType}
              onChange={(e) => setEditType(e.target.value as 'income' | 'expense')}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </Select>
            <Input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
              className="font-mono tabular-nums"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="Category"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
            />
            <Input
              type="date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
              className="font-mono tabular-nums"
            />
          </div>
          <Input
            placeholder="Note (optional)"
            value={editNote}
            onChange={(e) => setEditNote(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditingEntry(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(editingGoal)}
        onClose={() => setEditingGoal(null)}
        title="Edit savings target"
      >
        <form onSubmit={handleSaveGoal} className="space-y-3.5">
          <Input
            required
            placeholder="Target title"
            value={editSgTitle}
            onChange={(e) => setEditSgTitle(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Saved ({currency})</label>
              <Input
                type="number"
                min={0}
                value={editSgCurrent}
                onChange={(e) => setEditSgCurrent(e.target.value)}
                className="font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Target ({currency})</label>
              <Input
                type="number"
                min={1}
                required
                value={editSgTarget}
                onChange={(e) => setEditSgTarget(e.target.value)}
                className="font-mono tabular-nums"
              />
            </div>
          </div>
          <Input
            type="date"
            value={editSgDeadline}
            onChange={(e) => setEditSgDeadline(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditingGoal(null)}>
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
            if (pendingDelete.kind === 'entry') deleteFinanceEntry(pendingDelete.id);
            else if (pendingDelete.kind === 'goal') deleteSavingsGoal(pendingDelete.id);
            else deleteBusinessIdea(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
