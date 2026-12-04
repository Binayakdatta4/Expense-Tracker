import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTotalSpending,
  createExpenseRecord,
  filterExpenses,
  formatCurrency,
  formatDateLabel,
  formatMonthLabel,
  getAvailableMonths,
  getCategoryBreakdown,
  validateExpenseInput,
} from './expenseLogic';
import type { Expense } from '../types/expense';

const SAMPLE_EXPENSES: Expense[] = [
  {
    id: '1',
    title: 'Grocery Market',
    amount: 84.25,
    category: 'Food & Dining',
    date: '2026-12-03',
    createdAt: 1000,
  },
  {
    id: '2',
    title: 'Metro Transit Pass',
    amount: 45.0,
    category: 'Transportation',
    date: '2026-12-01',
    createdAt: 900,
  },
  {
    id: '3',
    title: 'Electric Utility Bill',
    amount: 112.4,
    category: 'Housing & Utilities',
    date: '2026-11-18',
    createdAt: 800,
  },
  {
    id: '4',
    title: 'Bistro Lunch',
    amount: 24.15,
    category: 'Food & Dining',
    date: '2026-11-10',
    createdAt: 700,
  },
];

test('validateExpenseInput accepts valid input', () => {
  const result = validateExpenseInput({
    title: 'Coffee Beans',
    amount: '18.50',
    category: 'Food & Dining',
    date: '2026-12-04',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateExpenseInput rejects empty fields and non-positive amounts', () => {
  const emptyResult = validateExpenseInput({
    title: '   ',
    amount: '',
    category: '',
    date: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.equal(emptyResult.errors.title, 'Title is required.');
  assert.equal(emptyResult.errors.amount, 'Amount is required.');
  assert.equal(emptyResult.errors.category, 'Category is required.');
  assert.equal(emptyResult.errors.date, 'Date is required.');

  const zeroAmount = validateExpenseInput({
    title: 'Water',
    amount: '0',
    category: 'Food & Dining',
    date: '2026-12-04',
  });
  assert.equal(zeroAmount.isValid, false);
  assert.equal(zeroAmount.errors.amount, 'Amount must be a positive number.');

  const negativeAmount = validateExpenseInput({
    title: 'Water',
    amount: '-12.5',
    category: 'Food & Dining',
    date: '2026-12-04',
  });
  assert.equal(negativeAmount.isValid, false);
  assert.equal(negativeAmount.errors.amount, 'Amount must be a positive number.');
});

test('filterExpenses filters by category, month, and combined criteria sorted newest first', () => {
  const all = filterExpenses(SAMPLE_EXPENSES, { category: 'all', month: 'all' });
  assert.deepEqual(
    all.map((e) => e.id),
    ['1', '2', '3', '4']
  );

  const foodOnly = filterExpenses(SAMPLE_EXPENSES, {
    category: 'Food & Dining',
    month: 'all',
  });
  assert.deepEqual(
    foodOnly.map((e) => e.id),
    ['1', '4']
  );

  const novOnly = filterExpenses(SAMPLE_EXPENSES, {
    category: 'all',
    month: '2026-11',
  });
  assert.deepEqual(
    novOnly.map((e) => e.id),
    ['3', '4']
  );

  const foodInNov = filterExpenses(SAMPLE_EXPENSES, {
    category: 'Food & Dining',
    month: '2026-11',
  });
  assert.deepEqual(
    foodInNov.map((e) => e.id),
    ['4']
  );
});

test('calculateTotalSpending avoids floating-point drift', () => {
  const expenses: Expense[] = [
    createExpenseRecord({
      title: 'Item A',
      amount: '0.1',
      category: 'Other',
      date: '2026-12-01',
    }),
    createExpenseRecord({
      title: 'Item B',
      amount: '0.2',
      category: 'Other',
      date: '2026-12-02',
    }),
  ];
  assert.equal(calculateTotalSpending(expenses), 0.3);
  assert.equal(calculateTotalSpending(SAMPLE_EXPENSES), 265.8);
});

test('getAvailableMonths and getCategoryBreakdown compute sorted summaries', () => {
  assert.deepEqual(getAvailableMonths(SAMPLE_EXPENSES), ['2026-12', '2026-11']);

  const breakdown = getCategoryBreakdown(SAMPLE_EXPENSES);
  assert.equal(breakdown[0].category, 'Housing & Utilities');
  assert.equal(breakdown[0].total, 112.4);
  assert.equal(breakdown[1].category, 'Food & Dining');
  assert.equal(breakdown[1].total, 108.4);
  assert.equal(breakdown[1].count, 2);
});

test('formatting helpers return expected UTC-safe strings', () => {
  assert.equal(formatCurrency(1234.5), '$1,234.50');
  assert.equal(formatDateLabel('2026-12-04'), 'Dec 4, 2026');
  assert.equal(formatMonthLabel('2026-12'), 'December 2026');
});
