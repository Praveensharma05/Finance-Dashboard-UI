import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Settings,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: ArrowLeftRight,  label: 'Transactions', active: false },
  { icon: PieChart,        label: 'Analytics', active: false },
  { icon: Settings,        label: 'Settings', active: false },
];

export default function Sidebar({ open, onToggle }) {
  return (
    <aside
      className={`relative flex flex-col bg-slate-900 text-white transition-all duration-300 ease-in-out ${
        open ? 'w-64' : 'w-16'
      } shrink-0`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 h-16 border-b border-slate-700/60 ${!open && 'justify-center'}`}>
        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center shrink-0">
          <TrendingUp size={16} className="text-white" />
        </div>
        {open && (
          <span className="font-bold text-lg tracking-tight whitespace-nowrap">
            FinanceHub
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-6 space-y-1">
        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
              ${active
                ? 'bg-violet-600/30 text-violet-300'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              } ${!open && 'justify-center'}`}
          >
            <Icon size={18} className="shrink-0" />
            {open && <span className="whitespace-nowrap">{label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-700 hover:bg-violet-600 rounded-full flex items-center justify-center text-white shadow-lg transition-colors z-10"
        aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        {open ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>

      {/* Footer */}
      <div className={`px-4 py-4 border-t border-slate-700/60 ${!open && 'px-2'}`}>
        <div className={`flex items-center gap-3 ${!open && 'justify-center'}`}>
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
            P
          </div>
          {open && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Praveen Kumar</p>
              <p className="text-xs text-slate-400 truncate">praveen@financehub.io</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
