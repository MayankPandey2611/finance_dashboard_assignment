import { useState } from 'react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/mockData';

const today = new Date().toISOString().split('T')[0];

const emptyForm = {
  date: today,
  desc: '',
  amount: '',
  type: 'expense',
  category: 'Food & Dining',
};

export default function TransactionForm({ transaction, onSave, onClose }) {
  const [form, setForm] = useState(
    transaction
      ? { ...transaction, amount: String(transaction.amount) }
      : emptyForm
  );
  const [errors, setErrors] = useState({});

  const categoryOptions =
    form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const validate = () => {
    const e = {};
    if (!form.desc.trim())  e.desc   = 'Description is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Date is required';
    return e;
  };

  const handleTypeChange = (type) => {
    const defaultCat = type === 'income' ? 'Salary' : 'Food & Dining';
    setForm((p) => ({ ...p, type, category: defaultCat }));
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    onSave({
      ...form,
      amount: parseFloat(form.amount),
      id: transaction?.id,
    });
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: 'var(--text)',
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>{transaction ? 'Edit Transaction' : 'Add Transaction'}</span>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-dim)',
              fontSize: 20,
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Type toggle */}
        <div style={{ marginBottom: 16 }}>
          <label className="form-label">Type</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {['income', 'expense'].map((t) => (
              <button
                key={t}
                onClick={() => handleTypeChange(t)}
                className="btn"
                style={{
                  flex: 1,
                  background:
                    form.type === t
                      ? t === 'income'
                        ? 'var(--income-faint)'
                        : 'var(--expense-faint)'
                      : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${
                    form.type === t
                      ? t === 'income'
                        ? 'var(--income)'
                        : 'var(--expense)'
                      : 'var(--border)'
                  }`,
                  color:
                    form.type === t
                      ? t === 'income'
                        ? 'var(--income)'
                        : 'var(--expense)'
                      : 'var(--text-muted)',
                  textTransform: 'capitalize',
                }}
              >
                {t === 'income' ? '↑' : '↓'} {t}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 14 }}>
          <label className="form-label">Description</label>
          <input
            className="input"
            type="text"
            placeholder="e.g. Monthly Salary"
            value={form.desc}
            onChange={(e) => { setForm((p) => ({ ...p, desc: e.target.value })); setErrors((p) => ({ ...p, desc: '' })); }}
          />
          {errors.desc && <div style={{ color: 'var(--expense)', fontSize: 11, marginTop: 4 }}>{errors.desc}</div>}
        </div>

        {/* Amount + Date side by side */}
        <div className="grid-2" style={{ marginBottom: 14 }}>
          <div>
            <label className="form-label">Amount (₹)</label>
            <input
              className="input"
              type="number"
              min="0"
              placeholder="0"
              value={form.amount}
              onChange={(e) => { setForm((p) => ({ ...p, amount: e.target.value })); setErrors((p) => ({ ...p, amount: '' })); }}
            />
            {errors.amount && <div style={{ color: 'var(--expense)', fontSize: 11, marginTop: 4 }}>{errors.amount}</div>}
          </div>
          <div>
            <label className="form-label">Date</label>
            <input
              className="input"
              type="date"
              value={form.date}
              onChange={(e) => { setForm((p) => ({ ...p, date: e.target.value })); setErrors((p) => ({ ...p, date: '' })); }}
            />
            {errors.date && <div style={{ color: 'var(--expense)', fontSize: 11, marginTop: 4 }}>{errors.date}</div>}
          </div>
        </div>

        {/* Category */}
        <div style={{ marginBottom: 20 }}>
          <label className="form-label">Category</label>
          <select
            className="select"
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
          >
            {categoryOptions.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <hr className="divider" />

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {transaction ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
