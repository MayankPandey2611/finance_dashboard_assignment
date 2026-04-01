// ── Categories ──────────────────────────────────────────────────────────────
export const EXPENSE_CATEGORIES = [
  'Food & Dining', 'Shopping', 'Transport', 'Entertainment',
  'Healthcare', 'Utilities', 'Rent', 'Subscriptions',
];
export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Bonus'];
export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

// ── Pie chart color palette ──────────────────────────────────────────────────
export const PIE_COLORS = [
  '#F59E0B', '#10B981', '#60A5FA', '#F43F5E',
  '#A78BFA', '#34D399', '#FB923C', '#E879F9',
];

// ── 30 mock transactions (Jan–Mar 2025) ─────────────────────────────────────
export const INITIAL_TRANSACTIONS = [
  // ── January 2025 ───────────────────────────────────────────
  { id: 1,  date: '2025-01-03', desc: 'Monthly Salary',       amount: 75000, category: 'Salary',       type: 'income'  },
  { id: 2,  date: '2025-01-05', desc: 'Apartment Rent',       amount: 18000, category: 'Rent',         type: 'expense' },
  { id: 3,  date: '2025-01-08', desc: 'Weekly Groceries',     amount: 3200,  category: 'Food & Dining',type: 'expense' },
  { id: 4,  date: '2025-01-10', desc: 'Netflix Subscription', amount: 649,   category: 'Subscriptions',type: 'expense' },
  { id: 5,  date: '2025-01-12', desc: 'Electricity Bill',     amount: 2100,  category: 'Utilities',    type: 'expense' },
  { id: 6,  date: '2025-01-15', desc: 'Freelance Project',    amount: 15000, category: 'Freelance',    type: 'income'  },
  { id: 7,  date: '2025-01-18', desc: 'Restaurant Dinner',    amount: 1200,  category: 'Food & Dining',type: 'expense' },
  { id: 8,  date: '2025-01-21', desc: 'Uber Rides',           amount: 850,   category: 'Transport',    type: 'expense' },
  { id: 9,  date: '2025-01-24', desc: 'Amazon Shopping',      amount: 3500,  category: 'Shopping',     type: 'expense' },
  { id: 10, date: '2025-01-28', desc: 'Doctor Consultation',  amount: 800,   category: 'Healthcare',   type: 'expense' },

  // ── February 2025 ──────────────────────────────────────────
  { id: 11, date: '2025-02-01', desc: 'Monthly Salary',       amount: 75000, category: 'Salary',       type: 'income'  },
  { id: 12, date: '2025-02-03', desc: 'Apartment Rent',       amount: 18000, category: 'Rent',         type: 'expense' },
  { id: 13, date: '2025-02-07', desc: 'Grocery Run',          amount: 2800,  category: 'Food & Dining',type: 'expense' },
  { id: 14, date: '2025-02-09', desc: 'Spotify Premium',      amount: 119,   category: 'Subscriptions',type: 'expense' },
  { id: 15, date: '2025-02-11', desc: 'Internet Bill',        amount: 1299,  category: 'Utilities',    type: 'expense' },
  { id: 16, date: '2025-02-14', desc: "Valentine's Dinner",   amount: 2400,  category: 'Food & Dining',type: 'expense' },
  { id: 17, date: '2025-02-17', desc: 'Gym Membership',       amount: 2000,  category: 'Healthcare',   type: 'expense' },
  { id: 18, date: '2025-02-20', desc: 'Freelance Work',       amount: 8000,  category: 'Freelance',    type: 'income'  },
  { id: 19, date: '2025-02-22', desc: 'Petrol',               amount: 2200,  category: 'Transport',    type: 'expense' },
  { id: 20, date: '2025-02-26', desc: 'New Sneakers',         amount: 3500,  category: 'Shopping',     type: 'expense' },

  // ── March 2025 ─────────────────────────────────────────────
  { id: 21, date: '2025-03-01', desc: 'Monthly Salary',       amount: 75000, category: 'Salary',       type: 'income'  },
  { id: 22, date: '2025-03-03', desc: 'Apartment Rent',       amount: 18000, category: 'Rent',         type: 'expense' },
  { id: 23, date: '2025-03-06', desc: 'Grocery Run',          amount: 3500,  category: 'Food & Dining',type: 'expense' },
  { id: 24, date: '2025-03-08', desc: 'Dividend Income',      amount: 5000,  category: 'Investments',  type: 'income'  },
  { id: 25, date: '2025-03-12', desc: 'Eating Out',           amount: 2200,  category: 'Food & Dining',type: 'expense' },
  { id: 26, date: '2025-03-15', desc: 'Flight Tickets (Goa)', amount: 8500,  category: 'Transport',    type: 'expense' },
  { id: 27, date: '2025-03-18', desc: 'Mobile Bill',          amount: 799,   category: 'Utilities',    type: 'expense' },
  { id: 28, date: '2025-03-20', desc: 'Salon & Grooming',     amount: 1500,  category: 'Shopping',     type: 'expense' },
  { id: 29, date: '2025-03-24', desc: 'Home Supplies',        amount: 1800,  category: 'Shopping',     type: 'expense' },
  { id: 30, date: '2025-03-28', desc: 'Freelance Payment',    amount: 12000, category: 'Freelance',    type: 'income'  },
];

// ── 6-month trend data (Oct 2024 – Mar 2025) ────────────────────────────────
export const MONTHLY_TREND = [
  { month: 'Oct',  balance: 42000,  income: 75000,  expenses: 71500  },
  { month: 'Nov',  balance: 49500,  income: 80000,  expenses: 72000  },
  { month: 'Dec',  balance: 38000,  income: 75000,  expenses: 87500  }, // holiday spike
  { month: 'Jan',  balance: 67300,  income: 90000,  expenses: 30299  },
  { month: 'Feb',  balance: 82900,  income: 83000,  expenses: 32318  },
  { month: 'Mar',  balance: 98200,  income: 92000,  expenses: 36299  },
];

// ── Utility helpers ──────────────────────────────────────────────────────────
export const formatCurrency = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

export const exportToCSV = (data, filename = 'transactions.csv') => {
  const headers = 'Date,Description,Category,Type,Amount';
  const rows = data
    .map((t) => `${t.date},"${t.desc}",${t.category},${t.type},${t.amount}`)
    .join('\n');
  const blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
};
