import { useMemo } from 'react';
import { useApp } from './context/AppContext';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BalanceTrend from './components/BalanceTrend';
import SpendingBreakdown from './components/SpendingBreakdown';
import TransactionList from './components/TransactionList';
import InsightsPanel from './components/InsightsPanel';
import { formatCurrency, formatDate } from './data/mockData';

// ── Recent Transactions widget on dashboard ──────────────────────────────────
function RecentTransactions({ transactions }) {
  const recent = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [transactions]
  );

  return (
    <div className="card fade-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Recent Transactions</div>
      </div>

      {recent.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-text">No transactions yet</div>
        </div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              {['Date', 'Description', 'Category', 'Type', 'Amount'].map((h) => (
                <th key={h} style={{ cursor: 'default' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.map((t) => (
              <tr key={t.id}>
                <td style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {formatDate(t.date)}
                </td>
                <td style={{ color: 'var(--text)' }}>{t.desc}</td>
                <td style={{ color: 'var(--text-muted)' }}>{t.category}</td>
                <td>
                  <span className={`badge badge-${t.type}`}>
                    {t.type === 'income' ? '↑ Income' : '↓ Expense'}
                  </span>
                </td>
                <td>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: t.type === 'income' ? 'var(--income)' : 'var(--expense)',
                    }}
                  >
                    {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ── Dashboard view ───────────────────────────────────────────────────────────
function DashboardView({ transactions }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SummaryCards transactions={transactions} />

      <div className="grid-3-1">
        <BalanceTrend />
        <SpendingBreakdown transactions={transactions} />
      </div>

      <RecentTransactions transactions={transactions} />
    </div>
  );
}

// ── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const { state } = useApp();
  const { transactions, activeView } = state;

  // View titles for the page header strip
  const VIEW_META = {
    dashboard:    { title: 'Dashboard',     sub: 'Overview of your financial health' },
    transactions: { title: 'Transactions',  sub: 'All your income and expense records' },
    insights:     { title: 'Insights',      sub: 'Patterns and observations from your data' },
  };
  const meta = VIEW_META[activeView];

  return (
    <div className="app-wrapper">
      <Header />

      <main className="main-content">
        {/* Page heading */}
        <div style={{ marginBottom: 24 }}>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--text)',
              letterSpacing: -0.4,
              marginBottom: 4,
            }}
          >
            {meta.title}
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{meta.sub}</p>
        </div>

        {/* Views */}
        {activeView === 'dashboard'    && <DashboardView transactions={transactions} />}
        {activeView === 'transactions' && <TransactionList />}
        {activeView === 'insights'     && <InsightsPanel transactions={transactions} />}
      </main>
    </div>
  );
}
