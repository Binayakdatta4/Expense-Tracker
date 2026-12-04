import type { Expense } from '../types/expense';
import { isExpenseCategory } from './expenseLogic';

export const EXPENSES_STORAGE_KEY = 'expense_tracker_items_v1';

export const SEED_EXPENSES: Expense[] = [
  {
    id: 'seed-1',
    title: 'Weekly Groceries',
    amount: 92.4,
    category: 'Food & Dining',
    date: '2026-12-03',
    createdAt: 1733200000000,
  },
  {
    id: 'seed-2',
    title: 'City Metro Pass',
    amount: 48.0,
    category: 'Transportation',
    date: '2026-12-01',
    createdAt: 1733020000000,
  },
  {
    id: 'seed-3',
    title: 'Internet & Fiber Plan',
    amount: 65.0,
    category: 'Housing & Utilities',
    date: '2026-11-26',
    createdAt: 1732600000000,
  },
  {
    id: 'seed-4',
    title: 'Pharmacy Prescription',
    amount: 28.75,
    category: 'Healthcare',
    date: '2026-11-19',
    createdAt: 1732000000000,
  },
  {
    id: 'seed-5',
    title: 'Neighborhood Coffee Shop',
    amount: 14.5,
    category: 'Food & Dining',
    date: '2026-11-12',
    createdAt: 1731400000000,
  },
];

function isValidStoredExpense(item: unknown): item is Expense {
  if (typeof item !== 'object' || item === null) {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.amount === 'number' &&
    Number.isFinite(candidate.amount) &&
    candidate.amount > 0 &&
    typeof candidate.category === 'string' &&
    isExpenseCategory(candidate.category) &&
    typeof candidate.date === 'string' &&
    typeof candidate.createdAt === 'number'
  );
}

export function loadExpenses(): Expense[] {
  try {
    const raw = window.localStorage.getItem(EXPENSES_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(
        EXPENSES_STORAGE_KEY,
        JSON.stringify(SEED_EXPENSES)
      );
      return SEED_EXPENSES;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isValidStoredExpense);
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: readonly Expense[]): void {
  try {
    window.localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}
