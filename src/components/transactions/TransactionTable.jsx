import { ArrowUpCircle, ArrowDownCircle, InboxIcon } from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency, formatDate } from '../../utils/formatters';

const categoryColors = {
  Salary:        'bg-violet-100 text-violet-700',
  Freelance:     'bg-indigo-100 text-indigo-700',
  Groceries:     'bg-emerald-100 text-emerald-700',
  Rent:          'bg-rose-100 text-rose-700',
  Utilities:     'bg-amber-100 text-amber-700',
  Entertainment: 'bg-pink-100 text-pink-700',
  Transport:     'bg-cyan-100 text-cyan-700',
};

function EmptyState() {
  return (
    <tr>
      <td colSpan={4}>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
            <InboxIcon size={28} className="text-slate-400" />
          </div>
          <p className="text-base font-semibold text-slate-600">No transactions found</p>
          <p className="text-sm text-slate-400 mt-1 max-w-xs">
            No transactions found matching your criteria. Try adjusting your search.
          </p>
        </div>
      </td>
    </tr>
  );
}

export default function TransactionTable() {
  const getFilteredTransactions = useStore((s) => s.getFilteredTransactions);
  const transactions = getFilteredTransactions();

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm min-w-[560px]">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Date</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Category</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Type</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <EmptyState />
          ) : (
            transactions.map((t) => (
              <tr
                key={t.id}
                className="border-b border-slate-50 hover:bg-slate-50 transition-colors group"
              >
                <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                  {formatDate(t.date)}
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      categoryColors[t.category] || 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {t.category}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      t.type === 'income'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    {t.type === 'income' ? (
                      <ArrowUpCircle size={11} />
                    ) : (
                      <ArrowDownCircle size={11} />
                    )}
                    {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                  </span>
                </td>
                <td
                  className={`py-3.5 px-4 text-right font-semibold ${
                    t.type === 'income' ? 'text-emerald-600' : 'text-rose-500'
                  }`}
                >
                  {t.type === 'income' ? '+' : '-'}
                  {formatCurrency(t.amount)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
