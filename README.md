# 💰 FinanceHub — Finance Dashboard UI

A production-grade personal finance dashboard built with **React (Vite)**, **Tailwind CSS**, **Zustand**, **Recharts**, and **Lucide React**. Frontend-only — no backend required.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen?style=flat-square) ![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss) ![Zustand](https://img.shields.io/badge/Zustand-5-FF6B35?style=flat-square)

---

## ✨ Features

### 📊 Dashboard Overview
- **3 Summary Cards** — Current Balance, Total Income, Total Expenses with live-updating values and Lucide icons
- **Cumulative Balance Line Chart** — Plots balance trend over the last 30 days with a custom tooltip
- **Expenses Doughnut Chart** — Breakdown of spending by category with an accessible color palette and percentage labels
- **Smart Insights Panel** — Highest spending category, net cash flow status, and expense ratio with a progress bar

### 💳 Transactions
- **Responsive Data Table** — Date, Category (colored badges), Type (green Income / red Expense badges), Amount
- **Real-time Search Filter** — Filter by category or type as you type, with a one-click clear button
- **Elegant Empty State** — Icon + message shown when no transactions match the search

### 🔐 Role-Based Access Control (RBAC)
- **Viewer Mode** — Read-only access; Add Transaction button is hidden
- **Admin Mode** — Unlocks the "Add Transaction" button
- Toggle between roles instantly via the pill switcher in the header

### ➕ Add Transaction (Admin Only)
- Modal form with Amount (validated > 0), Category dropdown, Income/Expense radio toggle, Date picker
- Success animation on submit; dashboard charts and cards update **instantly** without page refresh

### 🎨 UI / UX
- Collapsible dark sidebar with gradient logo and user profile
- Smooth hover states, micro-animations, and transitions throughout
- Fully responsive — stacks to 1 column on mobile, 3-column grid on desktop
- Horizontal table scroll on small screens

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI component library |
| [Vite 5](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [Zustand 5](https://zustand-demo.pmnd.rs/) | Global state management |
| [Recharts](https://recharts.org/) | LineChart & PieChart |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## 📁 Project Structure

```
src/
├── store/
│   └── useStore.js              # Zustand global store (state, actions, getters)
├── utils/
│   ├── mockData.js              # 25 realistic mock transactions (last 30 days)
│   └── formatters.js            # Intl currency & date formatters
├── components/
│   ├── layout/
│   │   ├── MainLayout.jsx       # Root layout with sidebar + scrollable main
│   │   ├── Sidebar.jsx          # Collapsible dark sidebar with nav items
│   │   └── Header.jsx           # Top bar with role toggle & notification bell
│   ├── dashboard/
│   │   ├── SummaryCards.jsx     # Balance / Income / Expenses summary cards
│   │   ├── BalanceChart.jsx     # Recharts Line chart (cumulative balance)
│   │   ├── ExpensePieChart.jsx  # Recharts Doughnut chart (expense breakdown)
│   │   └── InsightsPanel.jsx    # Smart insights: top category, cash flow, ratio
│   └── transactions/
│       ├── TransactionTable.jsx # Responsive table with badges & empty state
│       ├── SearchFilter.jsx     # Real-time search input with clear button
│       └── AddTransactionModal.jsx  # Admin-only modal form with validation
├── App.jsx                      # Main app — assembles all sections
├── main.jsx                     # React entry point
└── index.css                    # Tailwind directives + Inter font + scrollbar
```

---

## ⚙️ State Management (Zustand)

```js
// Store shape
{
  transactions: Transaction[],   // Array of all transactions
  currentRole: 'Viewer' | 'Admin',
  searchQuery: string,

  // Actions
  addTransaction(tx),
  setRole(role),
  setSearchQuery(query),

  // Derived getters
  getTotalIncome(),
  getTotalExpenses(),
  getCurrentBalance(),
  getExpensesByCategory(),    // → [{ name, value }] for pie chart
  getFilteredTransactions(),  // filtered + sorted by date desc
  getBalanceOverTime(),        // → [{ date, balance }] for line chart
}
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js **v20.18+**
- npm **v10+**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Praveensharma05/Finance-Dashboard-UI.git
cd Finance-Dashboard-UI

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📦 Mock Data

The app ships with **25 realistic transactions** spanning the last 30 days:

| Category | Type |
|---|---|
| Salary | Income |
| Freelance | Income |
| Rent | Expense |
| Groceries | Expense |
| Utilities | Expense |
| Entertainment | Expense |
| Transport | Expense |

---

## 🖼️ Screenshots

| View | Description |
|---|---|
| **Viewer Mode** | Read-only dashboard with all charts and insights |
| **Admin Mode** | Role toggle unlocks "Add Transaction" button |
| **Modal** | Clean form with type radio selector and validation |
| **Search Filter** | Real-time table filtering with empty state fallback |

---

## 📄 License

MIT © [Praveensharma05](https://github.com/Praveensharma05)
