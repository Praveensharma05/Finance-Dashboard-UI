import { Menu, Bell, Shield, Eye } from 'lucide-react';
import useStore from '../../store/useStore';

export default function Header({ onMenuClick }) {
  const { currentRole, setRole } = useStore();
  const isAdmin = currentRole === 'Admin';

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Finance Dashboard</h1>
          <p className="text-xs text-slate-400">Welcome back — here's your overview</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Role toggle */}
        <div className="flex items-center gap-2 bg-slate-100 rounded-full px-1 py-1">
          <button
            onClick={() => setRole('Viewer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              !isAdmin
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Eye size={12} />
            Viewer
          </button>
          <button
            onClick={() => setRole('Admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              isAdmin
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Shield size={12} />
            Admin
          </button>
        </div>

        {/* Role badge */}
        <span
          className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
            isAdmin
              ? 'bg-violet-100 text-violet-700'
              : 'bg-slate-200 text-slate-600'
          }`}
        >
          {currentRole}
        </span>

        {/* Notification bell */}
        <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
