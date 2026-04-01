import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

// ── Initial State ────────────────────────────────────────────────────────────
const getInitialTransactions = () => {
  try {
    const saved = localStorage.getItem('finflow_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
};

const initialState = {
  transactions: getInitialTransactions(),
  role: 'viewer',           // 'viewer' | 'admin'
  activeView: 'dashboard',  // 'dashboard' | 'transactions' | 'insights'
  filters: {
    search: '',
    category: '',
    type: '',
    month: '',
    sortKey: 'date',
    sortDir: 'desc',
  },
};

// ── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'SET_VIEW':
      return { ...state, activeView: action.payload };

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };

    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [...state.transactions, { ...action.payload, id: Date.now() }],
      };

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case 'RESET_DATA':
      return { ...state, transactions: INITIAL_TRANSACTIONS };

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('finflow_transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// ── Custom hook ──────────────────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
