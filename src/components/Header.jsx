import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: '◈' },
  { id: 'transactions', label: 'Transactions', icon: '⇄' },
  { id: 'insights',     label: 'Insights',     icon: '◎' },
];

export default function Header() {
  const { state, dispatch } = useApp();
  const { activeView, role } = state;

  return (
    <header
      style={{
        background: 'rgba(17, 24, 39, 0.95)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '0 24px',
          height: 62,
          display: 'flex',
          alignItems: 'center',
          gap: 32,
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexShrink: 0 }}>
          <div
            style={{
              width: 30,
              height: 30,
              background: 'var(--accent)',
              borderRadius: 9,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 15,
              color: '#000',
              letterSpacing: -1,
            }}
          >
            F
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: 17,
              letterSpacing: -0.5,
              color: 'var(--text)',
            }}
          >
            FinFlow
          </span>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', gap: 4 }}>
          {NAV_ITEMS.map(({ id, label, icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: id })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  borderRadius: 8,
                  border: `1px solid ${isActive ? 'var(--border-active)' : 'transparent'}`,
                  background: isActive ? 'var(--accent-faint)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <span style={{ fontSize: 11 }}>{icon}</span>
                {label}
              </button>
            );
          })}
        </nav>

        {/* Right side — role switcher */}
        <div
          style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Role:</span>
          <select
            className="select"
            style={{ width: 120, padding: '6px 10px', fontSize: 12 }}
            value={role}
            onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
          >
            <option value="viewer">👀 Viewer</option>
            <option value="admin">⚡ Admin</option>
          </select>

          <span
            className={`badge ${role === 'admin' ? 'badge-admin' : 'badge-viewer'}`}
            style={{ fontSize: 10 }}
          >
            {role === 'admin' ? 'FULL ACCESS' : 'READ ONLY'}
          </span>
        </div>
      </div>
    </header>
  );
}
