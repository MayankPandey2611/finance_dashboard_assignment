# FinFlow — Finance Dashboard

A clean, interactive finance dashboard built with React + Vite.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open http://localhost:5173
```

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## 🗂 Project Structure

```
finance-dashboard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx               # App entry point
    ├── App.jsx                # Root layout + view routing
    ├── index.css              # Global styles + CSS variables
    ├── data/
    │   └── mockData.js        # 30 mock transactions + helpers
    ├── context/
    │   └── AppContext.jsx     # Global state via useReducer
    └── components/
        ├── Header.jsx         # Sticky nav + role switcher
        ├── SummaryCards.jsx   # KPI cards (Balance/Income/Expenses/Rate)
        ├── BalanceTrend.jsx   # 6-month area chart
        ├── SpendingBreakdown.jsx  # Donut chart with legend
        ├── TransactionList.jsx    # Full table with filters + CRUD
        ├── TransactionForm.jsx    # Add/Edit modal (admin only)
        └── InsightsPanel.jsx  # Bar chart + observations
```

---

## ✨ Features

### Dashboard Overview
- **4 KPI cards** — Total Balance, Monthly Income, Monthly Expenses, Savings Rate (with month-over-month trends)
- **Balance Trend** — 6-month area chart (Oct 2024 – Mar 2025)
- **Spending Breakdown** — Donut chart with category percentages
- **Recent Transactions** — Last 5 transactions at a glance

### Transactions
- Full **search, filter** (by category, type, month), and **sort** on every column
- **Export to CSV** (respects active filters)
- **Add / Edit / Delete** transactions — visible only to Admin role
- **Form validation** with inline error messages
- **Empty state** when no results match

### Insights
- **4 Insight cards** — Top Category, Savings Rate, Highest Spend Month, Avg Income
- **Monthly Comparison bar chart** — Income vs Expenses vs Savings (Jan–Mar)
- **4 Key Observations** — dynamically generated from data

### Role-Based UI
Switch roles via the dropdown in the header:

| Feature            | Viewer | Admin |
|--------------------|--------|-------|
| View all data      | ✅     | ✅    |
| Export CSV         | ✅     | ✅    |
| Add transaction    | ❌     | ✅    |
| Edit transaction   | ❌     | ✅    |
| Delete transaction | ❌     | ✅    |

### State Management
- Global state via **React Context + useReducer** (`AppContext.jsx`)
- State shape: `{ transactions, role, activeView, filters }`
- **LocalStorage persistence** — transactions survive page refreshes
- Filter and sort state live in context for cross-component access

### Additional
- **Responsive design** — adapts across desktop, tablet, and mobile
- **LocalStorage** — transaction data persists across sessions
- **CSV export** — downloads filtered transactions
- Graceful **empty state** handling throughout

---

## 🎨 Design Approach

**Aesthetic:** Dark, editorial finance theme  
**Palette:** Deep navy (`#0A0E1A`) · Amber accent (`#F59E0B`) · Emerald income (`#10B981`) · Rose expense (`#F43F5E`)  
**Typography:** DM Sans (UI) · JetBrains Mono (numbers)  
**Charts:** Recharts with custom dark-themed tooltips

The goal was to present financial data clearly — large numbers where they matter, charts that reveal trends at a glance, and a role system that visually communicates access level without complex logic.

---

## 📦 Tech Stack

| Tool        | Purpose                    |
|-------------|----------------------------|
| React 18    | UI framework               |
| Vite 5      | Build tool + dev server    |
| Recharts    | Area, Bar, and Pie charts  |
| CSS Variables | Theming without a library |

No CSS framework or UI library was used intentionally — all styling is hand-crafted to demonstrate layout and design thinking.

---

## 📊 Mock Data

30 transactions spanning January – March 2025 across 8 expense categories (Food & Dining, Shopping, Transport, Entertainment, Healthcare, Utilities, Rent, Subscriptions) and 4 income categories (Salary, Freelance, Investments, Bonus). Amounts are in Indian Rupees (₹).
