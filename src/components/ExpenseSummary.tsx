import { RotateCcw } from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  type ExpenseCategory,
  type ExpenseFilters,
} from '../types/expense';
import {
  formatCurrency,
  formatMonthLabel,
  type CategoryBreakdownItem,
} from '../utils/expenseLogic';

interface ExpenseSummaryProps {
  totalSpending: number;
  filteredCount: number;
  totalCount: number;
  availableMonths: string[];
  filters: ExpenseFilters;
  breakdown: CategoryBreakdownItem[];
  onFilterChange: (nextFilters: ExpenseFilters) => void;
  onResetFilters: () => void;
}

const CATEGORY_BAR_COLORS: Record<ExpenseCategory, string> = {
  'Food & Dining': 'bg-teal-700',
  'Housing & Utilities': 'bg-slate-800',
  Transportation: 'bg-sky-700',
  Healthcare: 'bg-emerald-600',
  Entertainment: 'bg-amber-600',
  Shopping: 'bg-indigo-600',
  Other: 'bg-slate-400',
};

export function ExpenseSummary({
  totalSpending,
  filteredCount,
  totalCount,
  availableMonths,
  filters,
  breakdown,
  onFilterChange,
  onResetFilters,
}: ExpenseSummaryProps) {
  const hasActiveFilters =
    filters.category !== 'all' || filters.month !== 'all';
  const averageSpending =
    filteredCount > 0 ? totalSpending / filteredCount : 0;

  return (
    <section
      aria-labelledby="summary-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <h2
            id="summary-heading"
            className="text-xs font-medium text-slate-500"
          >
            Total Spending
          </h2>
          <p
            data-testid="total-spending"
            className="mt-1 text-3xl font-semibold font-mono tabular-nums tracking-tight text-slate-900"
          >
            {formatCurrency(totalSpending)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {hasActiveFilters ? 'Filtered view' : 'All recorded expenses'}
          </p>
        </div>

        <div className="sm:border-l sm:border-slate-100 sm:pl-6">
          <p className="text-xs font-medium text-slate-500">Entries</p>
          <p
            data-testid="expense-count"
            className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900"
          >
            {filteredCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {filteredCount === totalCount
              ? `${totalCount} total recorded`
              : `of ${totalCount} total recorded`}
          </p>
        </div>

        <div className="sm:border-l sm:border-slate-100 sm:pl-6">
          <p className="text-xs font-medium text-slate-500">Average Entry</p>
          <p className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {formatCurrency(averageSpending)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {breakdown[0]
              ? `Top: ${breakdown[0].category}`
              : 'No category data'}
          </p>
        </div>
      </div>

      {breakdown.length > 0 && totalSpending > 0 && (
        <div className="mt-5 pt-5 border-t border-slate-100">
          <div
            className="h-2 w-full rounded-full overflow-hidden bg-slate-100 flex"
            role="img"
            aria-label="Spending distribution by category"
          >
            {breakdown.map((item) => (
              <div
                key={item.category}
                style={{ width: `${(item.total / totalSpending) * 100}%` }}
                className={CATEGORY_BAR_COLORS[item.category]}
                title={`${item.category}: ${formatCurrency(item.total)}`}
              />
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
            {breakdown.slice(0, 4).map((item) => (
              <div key={item.category} className="flex items-center gap-1.5">
                <span
                  className={`inline-block w-2 h-2 rounded-sm ${CATEGORY_BAR_COLORS[item.category]}`}
                  aria-hidden="true"
                />
                <span>{item.category}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-mono tabular-nums text-slate-900 font-medium">
                  {formatCurrency(item.total)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-5">
          <label
            htmlFor="filter-category"
            className="block text-xs font-medium text-slate-600 mb-1.5"
          >
            Filter by Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) =>
              onFilterChange({ ...filters, category: e.target.value })
            }
            className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-700"
          >
            <option value="all">All Categories</option>
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-5">
          <label
            htmlFor="filter-month"
            className="block text-xs font-medium text-slate-600 mb-1.5"
          >
            Filter by Month
          </label>
          <select
            id="filter-month"
            value={filters.month}
            onChange={(e) =>
              onFilterChange({ ...filters, month: e.target.value })
            }
            className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-700"
          >
            <option value="all">All Months</option>
            {availableMonths.map((month) => (
              <option key={month} value={month}>
                {formatMonthLabel(month)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
            className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </section>
  );
}
