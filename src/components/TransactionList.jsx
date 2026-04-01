import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  ALL_CATEGORIES, formatCurrency, formatDate, exportToCSV,
} from '../data/mockData';
import TransactionForm from './TransactionForm';

function SortIcon({ active, dir }) {
  if (!active) return <span style={{ color: 'var(--text-dim)', fontSize: 10, marginLeft: 3 }}>↕</span>;
  return <span style={{ color: 'var(--accent)', fontSize: 10, marginLeft: 3 }}>{dir === 'asc' ? '↑' : '↓'}</span>;
}

export default function TransactionList() {
  const { state, dispatch } = useApp();
  const { transactions, role, filters } = state;

  const [showForm, setShowForm] = useState(false);
  const [editTx, setEditTx]     = useState(null);

  const { search, category, type, month, sortKey, sortDir } = filters;

  const setFilter = (payload) => dispatch({ type: 'SET_FILTER', payload });

  const toggleSort = (key) => {
    if (sortKey === key) {
      setFilter({ sortDir: sortDir === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilter({ sortKey: key, sortDir: 'desc' });
    }
  };

  const filtered = useMemo(() => {
    let r = [...transactions];
    if (search)   r = r.filter((t) => t.desc.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));
    if (category) r = r.filter((t) => t.category === category);
    if (type)     r = r.filter((t) => t.type === type);
    if (month)    r = r.filter((t) => t.date.startsWith(month));
    r.sort((a, b) => {
      const av = sortKey === 'amount' ? a.amount : a[sortKey];
      const bv = sortKey === 'amount' ? b.amount : b[sortKey];
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1  : -1;
      return 0;
    });
    return r;
  }, [transactions, search, category, type, month, sortKey, sortDir]);

  const handleSave = (tx) => {
    if (editTx) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: tx });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: tx });
    }
    setShowForm(false);
    setEditTx(null);
  };

  const handleEdit = (tx) => { setEditTx(tx); setShowForm(true); };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const clearFilters = () => dispatch({ type: 'RESET_FILTERS' });
  const hasFilters   = search || category || type || month;

  const MONTHS = [
    ['2025-01', 'January'], ['2025-02', 'February'], ['2025-03', 'March'],
  ];

  const COLS = [
    { key: 'date',     label: 'Date'        },
    { key: 'desc',     label: 'Description' },
    { key: 'category', label: 'Category'    },
    { key: 'type',     label: 'Type'        },
    { key: 'amount',   label: 'Amount'      },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }} className="fade-up">
      {/* ── Filter Bar ── */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          className="input"
          style={{ width: 220 }}
          placeholder="🔍  Search transactions…"
          value={search}
          onChange={(e) => setFilter({ search: e.target.value })}
        />

        <select className="select" style={{ width: 160 }} value={category} onChange={(e) => setFilter({ category: e.target.value })}>
          <option value="">All Categories</option>
          {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>

        <select className="select" style={{ width: 130 }} value={type} onChange={(e) => setFilter({ type: e.target.value })}>
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select className="select" style={{ width: 130 }} value={month} onChange={(e) => setFilter({ month: e.target.value })}>
          <option value="">All Months</option>
          {MONTHS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>

        {hasFilters && (
          <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={clearFilters}>
            ✕ Clear
          </button>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost" onClick={() => exportToCSV(filtered)}>
            ⬇ Export CSV
          </button>
          {role === 'admin' && (
            <button
              className="btn btn-primary"
              onClick={() => { setEditTx(null); setShowForm(true); }}
            >
              + Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* ── Table ── */}
      <div className="card">
        <div style={{ color: 'var(--text-muted)', fontSize: 12, marginBottom: 14 }}>
          {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
          {hasFilters && <span style={{ color: 'var(--accent)', marginLeft: 6 }}>· filtered</span>}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-text">No transactions match your filters.</div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  {COLS.map(({ key, label }) => (
                    <th key={key} onClick={() => toggleSort(key)}>
                      {label}
                      <SortIcon active={sortKey === key} dir={sortDir} />
                    </th>
                  ))}
                  {role === 'admin' && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id}>
                    <td style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {formatDate(t.date)}
                    </td>
                    <td style={{ color: 'var(--text)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {t.desc}
                    </td>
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
                    {role === 'admin' && (
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            className="btn btn-ghost"
                            style={{ padding: '4px 10px', fontSize: 11 }}
                            onClick={() => handleEdit(t)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger"
                            style={{ padding: '4px 10px', fontSize: 11 }}
                            onClick={() => handleDelete(t.id)}
                          >
                            Del
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Add / Edit Modal ── */}
      {showForm && (
        <TransactionForm
          transaction={editTx}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditTx(null); }}
        />
      )}
    </div>
  );
}
