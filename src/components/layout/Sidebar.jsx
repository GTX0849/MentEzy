import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, MessageSquare, Users, Calendar,
  ClipboardList, Brain, Shield, BarChart3, Building2, Settings2,
  BookOpen, ChevronLeft, ChevronRight, LogOut, ClipboardCheck, Shuffle
} from 'lucide-react';
import { useAuth, ROLES } from '../../contexts/AuthContext';
import { useState } from 'react';

const navConfig = {
  [ROLES.MENTEE]: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/mentee/dashboard' },
    { icon: BookOpen,        label: 'Attendance',  to: '/mentee/attendance' },
    { icon: ClipboardList,   label: 'My Tasks',    to: '/mentee/tasks' },
    { icon: Calendar,        label: 'Meetings',    to: '/mentee/meeting' },
    { icon: MessageSquare,   label: 'Messages',    to: '/mentee/chat' },
    { icon: User,            label: 'My Profile',  to: '/mentee/profile' },
  ],
  [ROLES.MENTOR]: [
    { icon: LayoutDashboard, label: 'Dashboard',   to: '/mentor/dashboard' },
    { icon: Users,           label: 'My Mentees',  to: '/mentor/mentees' },
    { icon: Calendar,        label: 'Meetings',    to: '/mentor/meetings' },
    { icon: MessageSquare,   label: 'Messages',    to: '/mentor/session' },
    { icon: ClipboardCheck,  label: 'Assign Tasks',to: '/mentor/tasks' },
  ],
  [ROLES.HOD]: [
    { icon: LayoutDashboard, label: 'Department',  to: '/hod/dashboard' },
    { icon: User,            label: 'Mentors',     to: '/hod/mentors' },
    { icon: Users,           label: 'Mentees',     to: '/hod/mentees' },
    { icon: Shuffle,         label: 'Auto-Assign', to: '/hod/assign' },
    { icon: BarChart3,       label: 'Reports',     to: '/hod/reports' },
  ],
  [ROLES.ADMIN]: [
    { icon: Building2,       label: 'Campuses',    to: '/admin/tenants' },
    { icon: Brain,           label: 'AI Settings', to: '/admin/ai-settings' },
    { icon: BarChart3,       label: 'Reports',     to: '/admin/reports' },
    { icon: Settings2,       label: 'Access Control',to: '/admin/roles' },
  ],
};

const ROLE_LABELS = {
  mentee: 'Student',
  mentor: 'Faculty Mentor',
  hod: 'HOD',
  admin: 'System Admin',
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const navItems = navConfig[user?.role] || [];
  const initials = user?.avatar || user?.name?.split(' ').map(n => n[0]).join('') || 'U';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside
      className={`${collapsed ? 'w-16' : 'w-60'} flex-shrink-0 hidden md:flex flex-col
        bg-white dark:bg-[#111827]
        border-r border-gray-100 dark:border-slate-800
        transition-all duration-300 ease-in-out
        h-full overflow-hidden`}
    >
      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
              ${isActive
                ? 'bg-blue-50 dark:bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={18}
                  className={`flex-shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`}
                />
                {!collapsed && <span className="truncate leading-none">{label}</span>}
                {!collapsed && isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-3 border-t border-gray-100 dark:border-slate-800" />

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(p => !p)}
        className="mx-3 my-2 p-2.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center"
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={15} /> : (
          <div className="flex items-center gap-2 w-full">
            <ChevronLeft size={15} />
            {!collapsed && <span className="text-xs font-medium">Collapse</span>}
          </div>
        )}
      </button>

      {/* User Info Block */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-700">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{ROLE_LABELS[user?.role]}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-[11px] text-rose-500 hover:text-rose-600 font-medium transition-colors"
          >
            <LogOut size={12} /> Sign Out
          </button>
        </div>
      )}

      {/* Collapsed user avatar at bottom */}
      {collapsed && (
        <div className="flex flex-col items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            {initials}
          </div>
          <button onClick={handleLogout} title="Sign Out" className="p-1.5 text-rose-400 hover:text-rose-500 transition-colors">
            <LogOut size={14} />
          </button>
        </div>
      )}
    </aside>
  );
}
