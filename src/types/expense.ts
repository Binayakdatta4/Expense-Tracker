export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Housing & Utilities',
  'Transportation',
  'Healthcare',
  'Entertainment',
  'Shopping',
  'Other',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export interface ExpenseFormValues {
  title: string;
  amount: string;
  category: string;
  date: string;
}

export type ExpenseValidationErrors = Partial<Record<keyof ExpenseFormValues, string>>;

export interface ExpenseFilters {
  category: string; // 'all' | ExpenseCategory
  month: string; // 'all' | YYYY-MM
}
