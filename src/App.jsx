import { useState } from 'react';
import { Plus } from 'lucide-react';
import MainLayout from './components/layout/MainLayout';
import SummaryCards from './components/dashboard/SummaryCards';
import BalanceChart from './components/dashboard/BalanceChart';
import ExpensePieChart from './components/dashboard/ExpensePieChart';
import InsightsPanel from './components/dashboard/InsightsPanel';
import TransactionTable from './components/transactions/TransactionTable';
import SearchFilter from './components/transactions/SearchFilter';
import AddTransactionModal from './components/transactions/AddTransactionModal';
import useStore from './store/useStore';

export default function App() {
  const currentRole = useStore((s) => s.currentRole);
  const [showModal, setShowModal] = useState(false);
  const isAdmin = currentRole === 'Admin';

  return (
    <MainLayout>
      {/* Section 1 - Summary Cards */}
      <section aria-label="Financial Summary">
        <SummaryCards />
      </section>

      {/* Section 2 - Charts + Insights (3-column grid) */}
      <section aria-label="Charts and Insights" className="mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Balance line chart — spans 2 cols on large */}
          <div className="lg:col-span-2">
            <BalanceChart />
          </div>
          {/* Insights panel */}
          <div>
            <InsightsPanel />
          </div>
        </div>
      </section>

      {/* Section 3 - Expense Pie + Transactions */}
      <section aria-label="Transactions" className="mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Pie chart */}
          <div>
            <ExpensePieChart />
          </div>

          {/* Transactions table — spans 2 cols */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Table header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-semibold text-slate-800">Transactions</h2>
                <p className="text-xs text-slate-400 mt-0.5">Showing recent activity</p>
              </div>
              <div className="flex items-center gap-3">
                <SearchFilter />
                {/* RBAC: Admin-only add button */}
                {isAdmin && (
                  <button
                    id="add-transaction-btn"
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm whitespace-nowrap"
                  >
                    <Plus size={15} />
                    Add Transaction
                  </button>
                )}
              </div>
            </div>

            {/* Table */}
            <TransactionTable />
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <AddTransactionModal onClose={() => setShowModal(false)} />
      )}
    </MainLayout>
  );
}
