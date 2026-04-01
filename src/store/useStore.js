import { create } from 'zustand';
import { initialTransactions } from '../utils/mockData';

function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

const useStore = create((set, get) => ({
  // State
  transactions: initialTransactions,
  currentRole: 'Viewer',
  searchQuery: '',

  // Actions
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [
        { ...transaction, id: generateId() },
        ...state.transactions,
      ],
    })),

  setRole: (role) => set({ currentRole: role }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  // Derived state / getters
  getTotalIncome: () => {
    const { transactions } = get();
    return transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  getTotalExpenses: () => {
    const { transactions } = get();
    return transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  getCurrentBalance: () => {
    const { getTotalIncome, getTotalExpenses } = get();
    return getTotalIncome() - getTotalExpenses();
  },

  getExpensesByCategory: () => {
    const { transactions } = get();
    const expenses = transactions.filter((t) => t.type === 'expense');
    const grouped = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  },

  getFilteredTransactions: () => {
    const { transactions, searchQuery } = get();
    if (!searchQuery.trim()) return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
    const q = searchQuery.toLowerCase().trim();
    return transactions
      .filter(
        (t) =>
          t.category.toLowerCase().includes(q) ||
          t.type.toLowerCase().includes(q)
      )
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  getBalanceOverTime: () => {
    const { transactions } = get();
    const sorted = [...transactions].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
    let running = 0;
    const grouped = {};
    for (const t of sorted) {
      running += t.type === 'income' ? t.amount : -t.amount;
      grouped[t.date] = running;
    }
    return Object.entries(grouped).map(([date, balance]) => ({
      date,
      balance,
    }));
  },
}));

export default useStore;
