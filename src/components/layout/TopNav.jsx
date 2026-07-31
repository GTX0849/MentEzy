import { useState, useRef, useEffect } from 'react';
import { Bell, Sun, Moon, LogOut, User, ChevronDown, Settings } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ROLE_LABELS = {
  mentee: 'Student',
  mentor: 'Faculty Mentor',
  hod: 'HOD',
  admin: 'System Admin',
};

function NotificationPanel({ onClose }) {
  const notifications = [
    { id: 1, type: 'meeting', text: 'New meeting scheduled by Dr. Priya Sharma', time: '10 min ago', unread: true },
    { id: 2, type: 'task', text: 'New task assigned: SQL Window Functions Practice', time: '1 hour ago', unread: true },
    { id: 3, type: 'message', text: 'Dr. Priya Sharma sent you a message', time: '2 hours ago', unread: false },
  ];
  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-[#1c2230] border border-gray-100 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden animate-slide-in">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-slate-700">
        <span className="text-sm font-bold text-slate-800 dark:text-slate-100">Notifications</span>
        <button onClick={onClose} className="text-xs text-blue-500 hover:text-blue-400 font-medium">Mark all read</button>
      </div>
      <div className="max-h-72 overflow-y-auto">
        {notifications.map(n => (
          <div key={n.id} className={`flex gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer border-b border-gray-50 dark:border-slate-800 last:border-0 ${n.unread ? '' : 'opacity-60'}`}>
            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.unread ? 'bg-blue-500' : 'bg-transparent'}`} />
            <div>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{n.text}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TopNav() {
  const { isDark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef(null);
  const userMenuRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user?.avatar || user?.name?.split(' ').map(n => n[0]).join('') || 'U';

  return (
    <header className="h-14 bg-white dark:bg-[#111827] border-b border-gray-100 dark:border-slate-800 flex items-center justify-between px-5 sticky top-0 z-40 flex-shrink-0">
      {/* Left: Brand */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/30">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
              <rect x="8" y="3" width="8" height="18" rx="2" fill="white" opacity="0.9"/>
              <rect x="3" y="9" width="18" height="6" rx="2" fill="white" opacity="0.6"/>
            </svg>
          </div>
          <div>
            <span className="text-sm font-black text-slate-800 dark:text-slate-100 tracking-widest">MentEzy</span>
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5">
        {/* Theme toggle */}
        <button
          onClick={toggle}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200 transition-all duration-200"
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setShowNotifs(p => !p); setShowUserMenu(false); }}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200 transition-all duration-200 relative"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white dark:border-[#111827]" />
          </button>
          {showNotifs && <NotificationPanel onClose={() => setShowNotifs(false)} />}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200 dark:bg-slate-700 mx-1" />

        {/* User avatar + menu */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => { setShowUserMenu(p => !p); setShowNotifs(false); }}
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight">{user?.name?.split(' ').slice(0, 2).join(' ')}</p>
              <p className="text-[10px] text-slate-400 leading-tight">{ROLE_LABELS[user?.role] || user?.role}</p>
            </div>
            <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 ${showUserMenu ? 'rotate-180' : ''}`} />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-[#1c2230] border border-gray-100 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden animate-slide-in">
              {/* User info */}
              <div className="px-4 py-3.5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700/50 border-b border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{user?.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{ROLE_LABELS[user?.role]}</p>
                  </div>
                </div>
              </div>
              <div className="py-1.5">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <User size={14} className="text-slate-400" /> My Profile
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <Settings size={14} className="text-slate-400" /> Preferences
                </button>
                <div className="mx-3 my-1 border-t border-gray-100 dark:border-slate-700" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export { };
