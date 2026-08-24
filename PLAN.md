# ExpenseFlow Planner

## 1. Application Name
ExpenseTracker

## 2. Problem Statement
Many people want to track their spending and understand where their money goes, but most solutions are either too complex or require subscriptions. ExpenseTracker provides a simple, fast, and visually understandable way to log expenses, compare spending to a monthly budget, and monitor trends without technical overhead.

## 3. Target Users
- Students managing monthly spending
- Working professionals tracking personal budgets
- Small households managing shared expenses
- Anyone who wants a clear view of cash flow

## 4. Main Features
- Add income and expense transactions
- Categorize spending (Food, Transport, Rent, Utilities, Entertainment, Health, Shopping, Other)
- Set a monthly budget and see remaining balance
- Display summary cards for total income, total expenses, net balance, and budget usage
- Show recent transaction history with delete support
- Highlight top expense categories
- Validate form inputs and show user-friendly feedback
- Persist data in browser storage so entries remain after refresh
- Mobile-friendly responsive layout

## 5. Pages / Screens Required
- Dashboard / Overview screen
- Add Transaction form
- Transaction list and summary area
- Budget section

## 6. Technology Stack
- Frontend: React + Vite + TypeScript
- Styling: CSS Modules or plain CSS
- Data persistence: localStorage
- Deployment: Vercel
- Version control: Git + GitHub

## 7. Project Folder Structure
```text
expenseflow/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Header.tsx
│  │  ├─ SummaryCards.tsx
│  │  ├─ TransactionForm.tsx
│  │  ├─ TransactionList.tsx
│  │  └─ BudgetOverview.tsx
│  ├─ data/
│  │  └─ categories.ts
│  ├─ utils/
│  │  └─ formatters.ts
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ index.css
│  └─ types.ts
├─ .gitignore
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ README.md
├─ PLAN.md
└─ package-lock.json
```

## 8. Data That Needs to Be Stored
- Transaction ID
- Type: income or expense
- Amount
- Category
- Description
- Date
- Optional note
- Monthly budget value

## 9. Development Steps
1. Initialize React + Vite app
2. Create app layout and navigation structure
3. Build transaction form with validation
4. Implement income/expense logic and calculations
5. Add budget tracking and summary cards
6. Add localStorage persistence and delete actions
7. Improve CSS for a clean, responsive UI
8. Run local production build
9. Push repo to GitHub
10. Deploy to Vercel and verify public app

## 10. Deployment Approach
- Build the app locally with Vite
- Commit the project to GitHub
- Connect the GitHub repository to Vercel
- Deploy as a static frontend app
- Verify the live URL and confirm the site loads correctly

## 11. Review Notes
This plan covers the core features, data flow, and deployment path. It is sufficient to begin development because it defines the product scope, required screens, and the minimal technical stack for a complete portfolio project.
