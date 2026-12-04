# Expense Tracker

A simple, responsive personal expense tracking web application built with React, TypeScript, and browser `localStorage`. It helps individuals record daily spending, validate entries, filter expenses by category and month, and review total spending without requiring an account, backend server, or external APIs.

## Technologies Used

- **React 19** (`react`, `react-dom`) — Component-based user interface and state management
- **TypeScript** — Static typing across components, state, and business logic
- **Vite** (`vite`, `@vitejs/plugin-react`) — Local development server and production bundler
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) — Utility-first responsive styling
- **Lucide React** (`lucide-react`) — Interface icons for actions and validation messages
- **Browser `localStorage` API** — Client-side data persistence across page reloads
- **Node.js Test Runner & `tsx`** (`node:test`, `node:assert/strict`) — Unit testing for pure validation, filtering, and calculation functions

## Features

- **Add Expenses**: Record an expense with a title, positive USD amount, category, and date.
- **Form Validation**: Prevents submission when any field is empty, the date is invalid, or the amount is zero or negative, displaying clear field-level error messages.
- **View Expenses**: Displays expenses sorted by date (newest first) in a table on desktop screens and a stacked card list on mobile viewports.
- **Edit Expenses**: Load any existing expense into the form to update its details or cancel editing without making changes.
- **Delete Expenses**: Remove individual entries immediately or clear all stored expenses using an inline two-step confirmation.
- **Filter by Category and Month**: Narrow the displayed list and summary metrics by category, by month (`YYYY-MM`), or both, with a one-click filter reset.
- **Spending Summary**: Dynamically calculates total spending, entry count, average entry amount, and a category breakdown bar for the currently visible expenses.
- **Local Persistence**: Automatically saves all changes to `localStorage` and seeds sample starter expenses on the first visit when no saved data exists.

## Project Structure

- `index.html` — HTML entry point, page metadata, and font imports
- `package.json` — Project dependencies and npm scripts for development, building, linting, and previewing
- `vite.config.ts` — Vite bundler, React plugin, and Tailwind CSS configuration
- `tsconfig.json` — TypeScript compiler configuration
- `metadata.json` — Application title and description metadata
- `src/main.tsx` — Mounts the React application into the DOM
- `src/index.css` — Global Tailwind CSS import and font family theme variables
- `src/App.tsx` — Top-level state container coordinating expenses, active filters, edit state, and `localStorage` syncing
- `src/types/expense.ts` — TypeScript interfaces and category definitions for expenses, form values, and filters
- `src/components/ExpenseForm.tsx` — Controlled form component for adding and editing expenses with inline validation
- `src/components/ExpenseSummary.tsx` — Summary metrics panel, category distribution bar, and category/month filter controls
- `src/components/ExpenseList.tsx` — Responsive expense list (desktop table and mobile cards), empty states, and delete/clear actions
- `src/utils/expenseLogic.ts` — Pure functions for input validation, filtering, cent-accurate totals, category breakdowns, and date/currency formatting
- `src/utils/expenseLogic.test.ts` — Unit tests verifying validation rules, filtering, totals, and formatting helpers
- `src/utils/storage.ts` — Safe `localStorage` read/write helpers and initial sample seed data

## Execution Instructions

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (included with Node.js)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Locally

Start the development server on port `3000`:

```bash
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:3000`) in your browser.

### 4. Type-Check and Run Unit Tests

Verify TypeScript types and run the unit test suite:

```bash
npm run lint
npx tsx --test src/utils/expenseLogic.test.ts
```

### 5. Build for Production

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## How to Use

### Adding an Expense

1. In the **Add Expense** form, enter a descriptive **Title** (for example, `Weekly Groceries`).
2. Enter a positive **Amount (USD)** (for example, `45.50`).
3. Select a **Category** from the dropdown list.
4. Confirm or select the **Date** (defaults to today's date).
5. Click **Add Expense**. If any field is blank or the amount is `0` or negative, inline error messages indicate what needs to be fixed.

### Editing an Expense

1. Locate the expense in the **Expenses** list and click its **Edit** button.
2. Modify the title, amount, category, or date in the **Edit Expense** form.
3. Click **Save Changes** to update the entry and recalculate totals, or click **Cancel** to discard changes.

### Deleting an Expense

- Click the **Delete** button on any expense row to remove that entry immediately.
- To remove every recorded expense, click **Clear All** in the **Expenses** header and then click **Confirm Clear**.

### Filtering by Category and Month

1. Use the **Filter by Category** dropdown to view spending for a single category, or select **All Categories**.
2. Use the **Filter by Month** dropdown to view expenses from a specific month, or select **All Months**.
3. Click **Reset** to clear active filters and return to all recorded expenses.

### Marking Attendance

- This application is strictly a personal **Expense Tracker** and does not include attendance-marking functionality.

## Future Improvements

- Export and import expense records as CSV or JSON files for backup and spreadsheet analysis.
- Support custom user-defined expense categories and currency selection.
- Add optional monthly spending limits with visual progress indicators.
- Add search by expense title and sorting options by amount or title.
- Support recurring monthly expense entries.
