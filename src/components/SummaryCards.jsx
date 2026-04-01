import { useMemo } from 'react';
import { formatCurrency } from '../data/mockData';

function StatCard({ label, value, sub, color, icon, trend }) {
  return (
    <div
      className="card fade-up"
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderTop: `2px solid ${color}`,
        cursor: 'default',
      }}
    >
      {/* Faint background icon */}
      <div
        style={{
          position: 'absolute',
          top: -14,
          right: -10,
          fontSize: 72,
          opacity: 0.05,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {icon}
      </div>

      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          marginBottom: 10,
        }}
      >
        {label}
      </div>

      <div
        className="mono"
        style={{
          fontSize: 26,
          fontWeight: 700,
          color,
          marginBottom: 6,
          letterSpacing: -0.5,
        }}
      >
        {value}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {trend && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: trend > 0 ? 'var(--income)' : 'var(--expense)',
            }}
          >
            {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}%
          </span>
        )}
        {sub && (
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{sub}</span>
        )}
      </div>
    </div>
  );
}

export default function SummaryCards({ transactions }) {
  const stats = useMemo(() => {
    const march = transactions.filter((t) => t.date.startsWith('2025-03'));
    const feb   = transactions.filter((t) => t.date.startsWith('2025-02'));

    const sum = (arr, type) =>
      arr.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);

    const marIncome   = sum(march, 'income');
    const marExpenses = sum(march, 'expense');
    const febIncome   = sum(feb,   'income');
    const febExpenses = sum(feb,   'expense');

    const savingsRate = marIncome > 0
      ? Math.round(((marIncome - marExpenses) / marIncome) * 100)
      : 0;

    const incomeTrend = febIncome > 0
      ? Math.round(((marIncome - febIncome) / febIncome) * 100)
      : null;
    const expenseTrend = febExpenses > 0
      ? Math.round(((marExpenses - febExpenses) / febExpenses) * 100)
      : null;

    return {
      balance: 98200, // running balance as of Mar 2025
      income: marIncome,
      expenses: marExpenses,
      savingsRate,
      incomeTrend,
      expenseTrend,
    };
  }, [transactions]);

  return (
    <div className="grid-4">
      <StatCard
        label="Total Balance"
        value={formatCurrency(stats.balance)}
        sub="As of March 2025"
        color="var(--accent)"
        icon="💰"
      />
      <StatCard
        label="Monthly Income"
        value={formatCurrency(stats.income)}
        sub="March 2025"
        color="var(--income)"
        icon="📈"
        trend={stats.incomeTrend}
      />
      <StatCard
        label="Monthly Expenses"
        value={formatCurrency(stats.expenses)}
        sub="March 2025"
        color="var(--expense)"
        icon="📉"
        trend={stats.expenseTrend}
      />
      <StatCard
        label="Savings Rate"
        value={`${stats.savingsRate}%`}
        sub="Net / Income · March"
        color="var(--blue)"
        icon="🎯"
      />
    </div>
  );
}
