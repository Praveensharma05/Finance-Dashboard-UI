function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

export const CATEGORIES = {
  income: ['Salary', 'Freelance'],
  expense: ['Groceries', 'Rent', 'Utilities', 'Entertainment', 'Transport'],
};

export const ALL_CATEGORIES = [
  'Salary',
  'Freelance',
  'Groceries',
  'Rent',
  'Utilities',
  'Entertainment',
  'Transport',
];

export const initialTransactions = [
  { id: generateId(), date: daysAgo(0),  amount: 85000, category: 'Salary',        type: 'income'  },
  { id: generateId(), date: daysAgo(1),  amount: 12500, category: 'Rent',          type: 'expense' },
  { id: generateId(), date: daysAgo(2),  amount: 3200,  category: 'Groceries',     type: 'expense' },
  { id: generateId(), date: daysAgo(3),  amount: 7500,  category: 'Freelance',     type: 'income'  },
  { id: generateId(), date: daysAgo(4),  amount: 1800,  category: 'Transport',     type: 'expense' },
  { id: generateId(), date: daysAgo(5),  amount: 2400,  category: 'Utilities',     type: 'expense' },
  { id: generateId(), date: daysAgo(6),  amount: 950,   category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: daysAgo(7),  amount: 4200,  category: 'Freelance',     type: 'income'  },
  { id: generateId(), date: daysAgo(8),  amount: 2800,  category: 'Groceries',     type: 'expense' },
  { id: generateId(), date: daysAgo(9),  amount: 600,   category: 'Transport',     type: 'expense' },
  { id: generateId(), date: daysAgo(10), amount: 1200,  category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: daysAgo(11), amount: 3500,  category: 'Freelance',     type: 'income'  },
  { id: generateId(), date: daysAgo(12), amount: 1600,  category: 'Utilities',     type: 'expense' },
  { id: generateId(), date: daysAgo(13), amount: 4100,  category: 'Groceries',     type: 'expense' },
  { id: generateId(), date: daysAgo(15), amount: 85000, category: 'Salary',        type: 'income'  },
  { id: generateId(), date: daysAgo(16), amount: 800,   category: 'Transport',     type: 'expense' },
  { id: generateId(), date: daysAgo(17), amount: 1500,  category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: daysAgo(18), amount: 6000,  category: 'Freelance',     type: 'income'  },
  { id: generateId(), date: daysAgo(20), amount: 2200,  category: 'Groceries',     type: 'expense' },
  { id: generateId(), date: daysAgo(21), amount: 12500, category: 'Rent',          type: 'expense' },
  { id: generateId(), date: daysAgo(22), amount: 2100,  category: 'Utilities',     type: 'expense' },
  { id: generateId(), date: daysAgo(24), amount: 3800,  category: 'Freelance',     type: 'income'  },
  { id: generateId(), date: daysAgo(25), amount: 700,   category: 'Transport',     type: 'expense' },
  { id: generateId(), date: daysAgo(27), amount: 1100,  category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: daysAgo(29), amount: 85000, category: 'Salary',        type: 'income'  },
];
