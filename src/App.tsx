import { useEffect, useMemo, useState } from 'react';
import type { FormValues, Transaction, TransactionType } from './types';

const STORAGE_KEY = 'expense-tracker-transactions';
const BUDGET_KEY = 'expense-tracker-budget';

const categories = [
  'Food',
  'Transport',
  'Rent',
  'Utilities',
  'Entertainment',
  'Health',
  'Shopping',
  'Other',
];

const starterTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 3200, category: 'Salary', description: 'Monthly salary', date: '2026-08-01' },
  { id: '2', type: 'expense', amount: 680, category: 'Food', description: 'Groceries', date: '2026-08-05' },
  { id: '3', type: 'expense', amount: 320, category: 'Transport', description: 'Fuel and commute', date: '2026-08-07' },
  { id: '4', type: 'expense', amount: 150, category: 'Entertainment', description: 'Streaming services', date: '2026-08-12' },
];

const emptyForm: FormValues = {
  type: 'expense',
  amount: '',
  category: 'Food',
  description: '',
  date: new Date().toISOString().slice(0, 10),
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Transaction[]) : starterTransactions;
  });

  const [budget, setBudget] = useState<number>(() => {
    const saved = localStorage.getItem(BUDGET_KEY);
    if (saved) return Number(saved);
    return 2500;
  });

  const [formValues, setFormValues] = useState<FormValues>(emptyForm);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(BUDGET_KEY, String(budget));
  }, [budget]);

  const totals = useMemo(() => {
    const income = transactions
      .filter((transaction) => transaction.type === 'income')
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expenses = transactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const net = income - expenses;
    const remaining = budget - expenses;

    const categoryMap = new Map<string, number>();
    transactions
      .filter((transaction) => transaction.type === 'expense')
      .forEach((transaction) => {
        const current = categoryMap.get(transaction.category) ?? 0;
        categoryMap.set(transaction.category, current + transaction.amount);
      });

    const topCategory = [...categoryMap.entries()].sort((a, b) => b[1] - a[1])[0];

    return { income, expenses, net, remaining, topCategory };
  }, [budget, transactions]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setError('');
    setSuccessMessage('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amount = Number(formValues.amount);

    if (!formValues.description.trim()) {
      setError('Description is required.');
      return;
    }

    if (!formValues.category.trim()) {
      setError('Please choose a category.');
      return;
    }

    if (!formValues.date) {
      setError('Please select a date.');
      return;
    }

    if (!amount || amount <= 0 || Number.isNaN(amount)) {
      setError('Amount must be greater than zero.');
      return;
    }

    const nextTransaction: Transaction = {
      id: crypto.randomUUID(),
      type: formValues.type,
      amount,
      category: formValues.category,
      description: formValues.description.trim(),
      date: formValues.date,
    };

    setTransactions((prev) => [nextTransaction, ...prev]);
    setFormValues({ ...emptyForm, date: new Date().toISOString().slice(0, 10) });
    setSuccessMessage('Transaction added successfully.');
    setError('');
  };

  const handleDelete = (id: string) => {
    setTransactions((prev) => prev.filter((transaction) => transaction.id !== id));
    setSuccessMessage('Transaction removed.');
    setError('');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Personal Finance</p>
          <h1>ExpenseTracker</h1>
        </div>
        <div className="budget-box">
          <span>Monthly budget</span>
          <input
            type="number"
            min="0"
            step="50"
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value) || 0)}
          />
        </div>
      </header>

      <main className="content-grid">
        <section className="panel summary-panel">
          <h2>Overview</h2>
          <div className="summary-grid">
            <article className="summary-card income">
              <span>Total income</span>
              <strong>{formatCurrency(totals.income)}</strong>
            </article>
            <article className="summary-card expense">
              <span>Total expenses</span>
              <strong>{formatCurrency(totals.expenses)}</strong>
            </article>
            <article className="summary-card net">
              <span>Net balance</span>
              <strong>{formatCurrency(totals.net)}</strong>
            </article>
            <article className="summary-card budget">
              <span>Budget left</span>
              <strong>{formatCurrency(totals.remaining)}</strong>
            </article>
          </div>

          <div className="insights-box">
            <p>
              Top category: <strong>{totals.topCategory ? totals.topCategory[0] : 'None yet'}</strong>
            </p>
            <p>
              {totals.topCategory
                ? `Spent ${formatCurrency(totals.topCategory[1])} in this category.`
                : 'Add expenses to track your biggest category.'}
            </p>
          </div>
        </section>

        <section className="panel form-panel">
          <h2>Add transaction</h2>
          <form onSubmit={handleSubmit} className="transaction-form">
            <div className="row two-col">
              <label>
                Type
                <select
                  value={formValues.type}
                  onChange={(event) => handleChange('type', event.target.value as TransactionType)}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </label>

              <label>
                Amount
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  value={formValues.amount}
                  onChange={(event) => handleChange('amount', event.target.value)}
                />
              </label>
            </div>

            <div className="row two-col">
              <label>
                Category
                <select
                  value={formValues.category}
                  onChange={(event) => handleChange('category', event.target.value)}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Date
                <input
                  type="date"
                  value={formValues.date}
                  onChange={(event) => handleChange('date', event.target.value)}
                />
              </label>
            </div>

            <label>
              Description
              <input
                type="text"
                placeholder="Example: Grocery shopping"
                value={formValues.description}
                onChange={(event) => handleChange('description', event.target.value)}
              />
            </label>

            {error && <p className="message error">{error}</p>}
            {successMessage && <p className="message success">{successMessage}</p>}

            <button type="submit" className="primary-btn">
              Save transaction
            </button>
          </form>
        </section>

        <section className="panel list-panel">
          <div className="list-header">
            <h2>Recent transactions</h2>
            <span>{transactions.length} entries</span>
          </div>

          {transactions.length === 0 ? (
            <p className="empty-message">No transactions yet. Add your first entry.</p>
          ) : (
            <ul className="transaction-list">
              {transactions.map((transaction) => (
                <li key={transaction.id} className="transaction-item">
                  <div>
                    <p className="transaction-title">{transaction.description}</p>
                    <small>
                      {transaction.category} • {transaction.date}
                    </small>
                  </div>

                  <div className="transaction-meta">
                    <span className={transaction.type === 'income' ? 'income-text' : 'expense-text'}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </span>
                    <button type="button" onClick={() => handleDelete(transaction.id)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
