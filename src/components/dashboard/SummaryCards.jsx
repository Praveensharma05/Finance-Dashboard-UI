import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../utils/formatters';

function Card({ title, amount, icon: Icon, iconBg, amountColor, subtitle }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex items-start justify-between hover:shadow-md transition-shadow">
      <div className="space-y-1">
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <p className={`text-2xl font-bold tracking-tight ${amountColor}`}>
          {formatCurrency(amount)}
        </p>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
        <Icon size={22} />
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const getTotalIncome   = useStore((s) => s.getTotalIncome);
  const getTotalExpenses = useStore((s) => s.getTotalExpenses);
  const getCurrentBalance = useStore((s) => s.getCurrentBalance);

  const balance  = getCurrentBalance();
  const income   = getTotalIncome();
  const expenses = getTotalExpenses();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card
        title="Current Balance"
        amount={balance}
        icon={Wallet}
        iconBg={balance >= 0 ? 'bg-violet-100 text-violet-600' : 'bg-red-100 text-red-500'}
        amountColor={balance >= 0 ? 'text-slate-900' : 'text-red-500'}
        subtitle="Total across all accounts"
      />
      <Card
        title="Total Income"
        amount={income}
        icon={TrendingUp}
        iconBg="bg-emerald-100 text-emerald-600"
        amountColor="text-emerald-600"
        subtitle="Last 30 days"
      />
      <Card
        title="Total Expenses"
        amount={expenses}
        icon={TrendingDown}
        iconBg="bg-rose-100 text-rose-500"
        amountColor="text-rose-500"
        subtitle="Last 30 days"
      />
    </div>
  );
}
