import { Lightbulb, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/formatters';

export default function InsightsPanel() {
  const getTotalIncome   = useStore((s) => s.getTotalIncome);
  const getTotalExpenses = useStore((s) => s.getTotalExpenses);
  const getExpensesByCategory = useStore((s) => s.getExpensesByCategory);

  const expensesByCategory = getExpensesByCategory();
  const netFlow = getTotalIncome() - getTotalExpenses();

  const topCategory = expensesByCategory.reduce(
    (max, item) => (item.value > (max?.value ?? 0) ? item : max),
    null
  );

  const isPositive = netFlow >= 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
          <Lightbulb size={16} className="text-amber-600" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-800">Smart Insights</h2>
          <p className="text-xs text-slate-400">AI-powered analysis</p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Insight 1 - Top spending */}
        {topCategory ? (
          <div className="flex items-start gap-3 p-3 bg-rose-50 rounded-lg border border-rose-100">
            <AlertCircle size={15} className="text-rose-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-rose-700">Highest Spending Category</p>
              <p className="text-sm text-rose-600 mt-0.5">
                <span className="font-bold">{topCategory.name}</span>{' '}
                &mdash; {formatCurrency(topCategory.value)}
              </p>
            </div>
          </div>
        ) : null}

        {/* Insight 2 - Net cash flow */}
        <div
          className={`flex items-start gap-3 p-3 rounded-lg border ${
            isPositive
              ? 'bg-emerald-50 border-emerald-100'
              : 'bg-rose-50 border-rose-100'
          }`}
        >
          {isPositive ? (
            <TrendingUp size={15} className="text-emerald-500 mt-0.5 shrink-0" />
          ) : (
            <TrendingDown size={15} className="text-rose-500 mt-0.5 shrink-0" />
          )}
          <div>
            <p className={`text-xs font-semibold ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
              Net Cash Flow This Period
            </p>
            <p className={`text-sm mt-0.5 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
              <span className="font-bold">{isPositive ? '+' : ''}{formatCurrency(netFlow)}</span>
              {isPositive
                ? ' — You are spending within your means. Great job!'
                : ' — Your expenses exceed your income this period.'}
            </p>
          </div>
        </div>

        {/* Insight 3 - Expense ratio */}
        <div className="flex items-start gap-3 p-3 bg-violet-50 rounded-lg border border-violet-100">
          <div className="shrink-0 mt-0.5">
            <div className="w-3.5 h-3.5 rounded-full bg-violet-500 flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">%</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-violet-700">Expense Ratio</p>
            <p className="text-sm text-violet-600 mt-0.5">
              {getTotalIncome() > 0
                ? `${((getTotalExpenses() / getTotalIncome()) * 100).toFixed(1)}% of income spent`
                : 'No income recorded yet'}
            </p>
            {getTotalIncome() > 0 && (
              <div className="mt-2 bg-violet-100 rounded-full h-1.5">
                <div
                  className="bg-violet-500 h-1.5 rounded-full transition-all"
                  style={{
                    width: `${Math.min((getTotalExpenses() / getTotalIncome()) * 100, 100)}%`,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
