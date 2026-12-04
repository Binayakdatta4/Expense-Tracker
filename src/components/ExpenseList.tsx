import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Expense } from '../types/expense';
import { formatCurrency, formatDateLabel } from '../utils/expenseLogic';

interface ExpenseListProps {
  expenses: Expense[];
  totalCount: number;
  editingExpenseId: string | null;
  hasActiveFilters: boolean;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onResetFilters: () => void;
}

export function ExpenseList({
  expenses,
  totalCount,
  editingExpenseId,
  hasActiveFilters,
  onEdit,
  onDelete,
  onClearAll,
  onResetFilters,
}: ExpenseListProps) {
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  return (
    <section
      aria-labelledby="expense-list-heading"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <h2
            id="expense-list-heading"
            className="text-lg font-semibold text-slate-900"
          >
            Expenses
          </h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {totalCount > 0 && (
          <div className="flex items-center gap-2">
            {confirmClearAll ? (
              <>
                <span className="text-xs text-slate-600">Clear all data?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClearAll(false);
                  }}
                  className="min-h-[36px] px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>
        )}
      </div>

      {expenses.length === 0 ? (
        <div className="px-6 py-12 text-center">
          {hasActiveFilters && totalCount > 0 ? (
            <>
              <p className="text-base font-medium text-slate-900">
                No expenses match your filters
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Adjust the category or month filter to view other recorded
                expenses.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-4 min-h-[40px] inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset Filters
              </button>
            </>
          ) : (
            <>
              <p className="text-base font-medium text-slate-900">
                No expenses recorded yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Use the Add Expense form to record your first transaction.
              </p>
            </>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <table className="hidden sm:table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-500">
                <th scope="col" className="py-3 pl-6 pr-3">
                  Title
                </th>
                <th scope="col" className="py-3 px-3">
                  Category
                </th>
                <th scope="col" className="py-3 px-3">
                  Date
                </th>
                <th scope="col" className="py-3 px-3 text-right">
                  Amount
                </th>
                <th scope="col" className="py-3 pl-3 pr-6 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {expenses.map((expense) => {
                const isBeingEdited = editingExpenseId === expense.id;
                return (
                  <tr
                    key={expense.id}
                    className={`transition-colors ${
                      isBeingEdited ? 'bg-teal-50/50' : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="py-3.5 pl-6 pr-3 font-medium text-slate-900">
                      {expense.title}
                    </td>
                    <td className="py-3.5 px-3 text-slate-600">
                      {expense.category}
                    </td>
                    <td className="py-3.5 px-3 text-slate-500 font-mono tabular-nums text-xs">
                      {formatDateLabel(expense.date)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono tabular-nums font-medium text-slate-900">
                      {formatCurrency(expense.amount)}
                    </td>
                    <td className="py-3 pl-3 pr-6 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          aria-label={`Edit ${expense.title}`}
                          className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-teal-800 hover:bg-teal-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(expense.id)}
                          aria-label={`Delete ${expense.title}`}
                          className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Mobile Stacked List */}
          <ul className="sm:hidden divide-y divide-slate-100">
            {expenses.map((expense) => {
              const isBeingEdited = editingExpenseId === expense.id;
              return (
                <li
                  key={expense.id}
                  className={`p-4 ${isBeingEdited ? 'bg-teal-50/50' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {expense.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span>{expense.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDateLabel(expense.date)}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                      {formatCurrency(expense.amount)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(expense)}
                      aria-label={`Edit ${expense.title}`}
                      className="min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(expense.id)}
                      aria-label={`Delete ${expense.title}`}
                      className="min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
