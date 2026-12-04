import { useEffect, useMemo, useState } from 'react';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseSummary } from './components/ExpenseSummary';
import type {
  Expense,
  ExpenseFilters,
  ExpenseFormValues,
} from './types/expense';
import {
  calculateTotalSpending,
  createExpenseRecord,
  filterExpenses,
  getAvailableMonths,
  getCategoryBreakdown,
} from './utils/expenseLogic';
import { loadExpenses, saveExpenses } from './utils/storage';

const DEFAULT_FILTERS: ExpenseFilters = {
  category: 'all',
  month: 'all',
};

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpenses());
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const availableMonths = useMemo(
    () => getAvailableMonths(expenses),
    [expenses]
  );

  const filteredExpenses = useMemo(
    () => filterExpenses(expenses, filters),
    [expenses, filters]
  );

  const totalSpending = useMemo(
    () => calculateTotalSpending(filteredExpenses),
    [filteredExpenses]
  );

  const breakdown = useMemo(
    () => getCategoryBreakdown(filteredExpenses),
    [filteredExpenses]
  );

  const hasActiveFilters =
    filters.category !== 'all' || filters.month !== 'all';

  const handleSaveExpense = (values: ExpenseFormValues, editingId?: string) => {
    if (editingId) {
      setExpenses((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? createExpenseRecord(values, item.id, item.createdAt)
            : item
        )
      );
      setEditingExpense(null);
      return;
    }

    const newExpense = createExpenseRecord(values);
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    if (editingExpense?.id === id) {
      setEditingExpense(null);
    }
  };

  const handleClearAll = () => {
    setExpenses([]);
    setEditingExpense(null);
    setFilters(DEFAULT_FILTERS);
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Expense Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 whitespace-nowrap shrink-0">
            Saved locally in browser
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <ExpenseForm
              editingExpense={editingExpense}
              onSave={handleSaveExpense}
              onCancelEdit={() => setEditingExpense(null)}
            />
          </div>

          <div className="lg:col-span-8 space-y-6">
            <ExpenseSummary
              totalSpending={totalSpending}
              filteredCount={filteredExpenses.length}
              totalCount={expenses.length}
              availableMonths={availableMonths}
              filters={filters}
              breakdown={breakdown}
              onFilterChange={setFilters}
              onResetFilters={handleResetFilters}
            />

            <ExpenseList
              expenses={filteredExpenses}
              totalCount={expenses.length}
              editingExpenseId={editingExpense?.id ?? null}
              hasActiveFilters={hasActiveFilters}
              onEdit={(expense) => setEditingExpense(expense)}
              onDelete={handleDeleteExpense}
              onClearAll={handleClearAll}
              onResetFilters={handleResetFilters}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
