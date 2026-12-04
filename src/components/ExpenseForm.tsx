import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Check, Plus, X } from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  type Expense,
  type ExpenseFormValues,
  type ExpenseValidationErrors,
} from '../types/expense';
import { getTodayIsoDate, validateExpenseInput } from '../utils/expenseLogic';

interface ExpenseFormProps {
  editingExpense: Expense | null;
  onSave: (values: ExpenseFormValues, editingId?: string) => void;
  onCancelEdit: () => void;
}

function getInitialValues(expense: Expense | null): ExpenseFormValues {
  if (expense) {
    return {
      title: expense.title,
      amount: expense.amount.toFixed(2),
      category: expense.category,
      date: expense.date,
    };
  }
  return {
    title: '',
    amount: '',
    category: '',
    date: getTodayIsoDate(),
  };
}

export function ExpenseForm({
  editingExpense,
  onSave,
  onCancelEdit,
}: ExpenseFormProps) {
  const [values, setValues] = useState<ExpenseFormValues>(() =>
    getInitialValues(editingExpense)
  );
  const [errors, setErrors] = useState<ExpenseValidationErrors>({});

  useEffect(() => {
    setValues(getInitialValues(editingExpense));
    setErrors({});
  }, [editingExpense]);

  const handleFieldChange = (
    field: keyof ExpenseFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateExpenseInput(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    onSave(values, editingExpense?.id);
    if (!editingExpense) {
      setValues({
        title: '',
        amount: '',
        category: '',
        date: getTodayIsoDate(),
      });
    }
    setErrors({});
  };

  const isEditing = editingExpense !== null;

  return (
    <section
      aria-labelledby="expense-form-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2
            id="expense-form-heading"
            className="text-lg font-semibold text-slate-900"
          >
            {isEditing ? 'Edit Expense' : 'Add Expense'}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {isEditing
              ? 'Update the details below and save your changes.'
              : 'All fields are required and amount must be positive.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="expense-title"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Title
          </label>
          <input
            id="expense-title"
            name="title"
            type="text"
            value={values.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            placeholder="e.g., Weekly Groceries"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'expense-title-error' : undefined}
            className={`w-full min-h-[42px] px-3.5 py-2 text-sm text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-700 ${
              errors.title ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.title && (
            <p
              id="expense-title-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.title}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="expense-amount"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Amount (USD)
          </label>
          <input
            id="expense-amount"
            name="amount"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            value={values.amount}
            onChange={(e) => handleFieldChange('amount', e.target.value)}
            placeholder="0.00"
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={errors.amount ? 'expense-amount-error' : undefined}
            className={`w-full min-h-[42px] px-3.5 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-700 ${
              errors.amount ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.amount && (
            <p
              id="expense-amount-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.amount}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="expense-category"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Category
          </label>
          <select
            id="expense-category"
            name="category"
            value={values.category}
            onChange={(e) => handleFieldChange('category', e.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={
              errors.category ? 'expense-category-error' : undefined
            }
            className={`w-full min-h-[42px] px-3.5 py-2 text-sm text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-700 ${
              errors.category ? 'border-red-500' : 'border-slate-300'
            }`}
          >
            <option value="">Select a category</option>
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p
              id="expense-category-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.category}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="expense-date"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Date
          </label>
          <input
            id="expense-date"
            name="date"
            type="date"
            value={values.date}
            onChange={(e) => handleFieldChange('date', e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'expense-date-error' : undefined}
            className={`w-full min-h-[42px] px-3.5 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-700 ${
              errors.date ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.date && (
            <p
              id="expense-date-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.date}</span>
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 cursor-pointer"
          >
            {isEditing ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Expense</span>
              </>
            )}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
