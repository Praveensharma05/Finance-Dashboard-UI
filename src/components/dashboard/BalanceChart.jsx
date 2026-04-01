import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import useStore from '../../store/useStore';
import { formatCurrency, formatShortDate } from '../../utils/formatters';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-lg">
        <p className="text-xs text-slate-500 mb-1">{formatShortDate(label)}</p>
        <p className={`text-sm font-semibold ${value >= 0 ? 'text-violet-600' : 'text-rose-500'}`}>
          {formatCurrency(value)}
        </p>
      </div>
    );
  }
  return null;
}

export default function BalanceChart() {
  const getBalanceOverTime = useStore((s) => s.getBalanceOverTime);
  const data = getBalanceOverTime();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-800">Cumulative Balance</h2>
        <p className="text-xs text-slate-400 mt-0.5">Balance trend over last 30 days</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <defs>
            <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            dataKey="date"
            tickFormatter={formatShortDate}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#e2e8f0" strokeDasharray="4 4" />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#7c3aed"
            strokeWidth={2.5}
            dot={{ r: 3, fill: '#7c3aed', strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#7c3aed', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
