import {
  EXPENSE_CATEGORIES,
  type Expense,
  type ExpenseCategory,
  type ExpenseFilters,
  type ExpenseFormValues,
  type ExpenseValidationErrors,
} from '../types/expense';

export interface ValidationResult {
  isValid: boolean;
  errors: ExpenseValidationErrors;
}

export interface CategoryBreakdownItem {
  category: ExpenseCategory;
  total: number;
  percentage: number;
  count: number;
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidIsoDate(dateStr: string): boolean {
  if (!DATE_PATTERN.test(dateStr)) {
    return false;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function isExpenseCategory(value: string): value is ExpenseCategory {
  return (EXPENSE_CATEGORIES as readonly string[]).includes(value);
}

export function validateExpenseInput(input: ExpenseFormValues): ValidationResult {
  const errors: ExpenseValidationErrors = {};

  if (!input.title.trim()) {
    errors.title = 'Title is required.';
  }

  const trimmedAmount = input.amount.trim();
  if (!trimmedAmount) {
    errors.amount = 'Amount is required.';
  } else {
    const numericAmount = Number(trimmedAmount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      errors.amount = 'Amount must be a positive number.';
    }
  }

  if (!input.category.trim()) {
    errors.category = 'Category is required.';
  } else if (!isExpenseCategory(input.category)) {
    errors.category = 'Please choose a valid category.';
  }

  if (!input.date.trim()) {
    errors.date = 'Date is required.';
  } else if (!isValidIsoDate(input.date.trim())) {
    errors.date = 'Please enter a valid date.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createExpenseRecord(
  input: ExpenseFormValues,
  existingId?: string,
  existingCreatedAt?: number
): Expense {
  const roundedAmount = Math.round(Number(input.amount.trim()) * 100) / 100;
  const id =
    existingId ??
    (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `exp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);

  return {
    id,
    title: input.title.trim(),
    amount: roundedAmount,
    category: input.category as ExpenseCategory,
    date: input.date.trim(),
    createdAt: existingCreatedAt ?? Date.now(),
  };
}

export function filterExpenses(
  expenses: readonly Expense[],
  filters: ExpenseFilters
): Expense[] {
  return expenses
    .filter((expense) => {
      const matchesCategory =
        filters.category === 'all' || expense.category === filters.category;
      const matchesMonth =
        filters.month === 'all' || expense.date.startsWith(filters.month);
      return matchesCategory && matchesMonth;
    })
    .sort((a, b) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return b.createdAt - a.createdAt;
    });
}

export function calculateTotalSpending(expenses: readonly Expense[]): number {
  const totalCents = expenses.reduce(
    (sum, expense) => sum + Math.round(expense.amount * 100),
    0
  );
  return totalCents / 100;
}

export function getAvailableMonths(expenses: readonly Expense[]): string[] {
  const months = new Set<string>();
  for (const expense of expenses) {
    if (DATE_PATTERN.test(expense.date)) {
      months.add(expense.date.slice(0, 7));
    }
  }
  return Array.from(months).sort((a, b) => b.localeCompare(a));
}

export function getCategoryBreakdown(
  expenses: readonly Expense[]
): CategoryBreakdownItem[] {
  const total = calculateTotalSpending(expenses);
  const grouped = new Map<ExpenseCategory, { cents: number; count: number }>();

  for (const expense of expenses) {
    const current = grouped.get(expense.category) ?? { cents: 0, count: 0 };
    grouped.set(expense.category, {
      cents: current.cents + Math.round(expense.amount * 100),
      count: current.count + 1,
    });
  }

  return Array.from(grouped.entries())
    .map(([category, data]) => {
      const categoryTotal = data.cents / 100;
      return {
        category,
        total: categoryTotal,
        percentage: total > 0 ? Math.round((categoryTotal / total) * 100) : 0,
        count: data.count,
      };
    })
    .sort((a, b) => b.total - a.total);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDateLabel(dateStr: string): string {
  if (!isValidIsoDate(dateStr)) {
    return dateStr;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
}

export function formatMonthLabel(monthStr: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(monthStr);
  if (!match) {
    return monthStr;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) {
    return monthStr;
  }
  const utcDate = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
