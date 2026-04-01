import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../data/mockData';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: '10px 14px',
        fontSize: 12,
      }}
    >
      <div style={{ color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.fill, fontWeight: 600 }}>
          {p.name}: {formatCurrency(p.value)}
        </div>
      ))}
    </div>
  );
}

function InsightCard({ icon, label, value, sub, color, delay = 0 }) {
  return (
    <div
      className="card fade-up"
      style={{ borderTop: `2px solid ${color}`, animationDelay: `${delay}ms` }}
    >
      <div style={{ fontSize: 26, marginBottom: 10 }}>{icon}</div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        className="mono"
        style={{ fontSize: 22, fontWeight: 700, color, marginBottom: 4 }}
      >
        {value}
      </div>
      {sub && <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{sub}</div>}
    </div>
  );
}

const OBSERVATIONS = [
  {
    icon: '✅',
    text: (stats) =>
      `Your overall savings rate of ${stats.savingsRate}% exceeds the recommended 20% benchmark — great discipline!`,
  },
  {
    icon: '⚠️',
    text: (stats) =>
      `"${stats.topCat.name}" is your highest spending category at ${formatCurrency(stats.topCat.value)} total. Consider reviewing this.`,
  },
  {
    icon: '📈',
    text: () =>
      'Your balance grew ~133% from Oct 2024 to Mar 2025, showing strong financial momentum.',
  },
  {
    icon: '💡',
    text: (stats) =>
      `March had the highest expenses (${formatCurrency(stats.monthly[2].expenses)}) largely due to travel. Budget for one-off spends in advance.`,
  },
];

export default function InsightsPanel({ transactions }) {
  const stats = useMemo(() => {
    const MONTHS = ['2025-01', '2025-02', '2025-03'];
    const MONTH_LABELS = ['January', 'February', 'March'];

    const monthly = MONTHS.map((m, i) => {
      const txns    = transactions.filter((t) => t.date.startsWith(m));
      const income  = txns.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expenses = txns.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      return { month: MONTH_LABELS[i], income, expenses, savings: income - expenses };
    });

    // Category totals
    const catMap = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
    const topCat = { name: sorted[0]?.[0] || '—', value: sorted[0]?.[1] || 0 };

    const totalIncome   = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const savingsRate   = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;
    const avgMonthlyIncome = Math.round(totalIncome / 3);

    const highestMonth = [...monthly].sort((a, b) => b.expenses - a.expenses)[0];

    return { monthly, topCat, savingsRate, avgMonthlyIncome, totalIncome, totalExpenses, highestMonth };
  }, [transactions]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* ── Insight Cards ── */}
      <div className="grid-4">
        <InsightCard
          icon="🏆"
          label="Top Spending Category"
          value={stats.topCat.name}
          sub={`${formatCurrency(stats.topCat.value)} total`}
          color="var(--accent)"
          delay={0}
        />
        <InsightCard
          icon="💎"
          label="Overall Savings Rate"
          value={`${stats.savingsRate}%`}
          sub="Of total gross income"
          color="var(--income)"
          delay={60}
        />
        <InsightCard
          icon="🔥"
          label="Highest Spend Month"
          value={stats.highestMonth.month}
          sub={`${formatCurrency(stats.highestMonth.expenses)} in expenses`}
          color="var(--expense)"
          delay={120}
        />
        <InsightCard
          icon="📅"
          label="Avg Monthly Income"
          value={formatCurrency(stats.avgMonthlyIncome)}
          sub="Average over 3 months"
          color="var(--blue)"
          delay={180}
        />
      </div>

      {/* ── Monthly Comparison ── */}
      <div className="card fade-up">
        <div className="section-title">Monthly Comparison</div>
        <div className="section-sub">Income vs Expenses vs Savings · Jan – Mar 2025</div>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={stats.monthly} barGap={4} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${v / 1000}k`}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income"   name="Income"   fill="#10B981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#F43F5E" radius={[4, 4, 0, 0]} />
            <Bar dataKey="savings"  name="Savings"  fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div style={{ display: 'flex', gap: 20, marginTop: 12, justifyContent: 'center' }}>
          {[['Income', '#10B981'], ['Expenses', '#F43F5E'], ['Savings', '#F59E0B']].map(([l, c]) => (
            <div
              key={l}
              style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* ── Key Observations ── */}
      <div className="card fade-up">
        <div className="section-title" style={{ marginBottom: 16 }}>Key Observations</div>
        {OBSERVATIONS.map((o, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 12,
              padding: '14px 0',
              borderTop: i > 0 ? '1px solid var(--border)' : 'none',
              alignItems: 'flex-start',
            }}
          >
            <span style={{ fontSize: 18, flexShrink: 0 }}>{o.icon}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6 }}>
              {o.text(stats)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
