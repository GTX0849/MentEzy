import { useState } from 'react';
import { Eye, EyeOff, ChevronDown, Mail, Lock } from 'lucide-react';

const ROLES = [
  { value: 'mentee', label: 'Student (Mentee)', desc: 'View your academic progress and tasks' },
  { value: 'mentor', label: 'Faculty Mentor', desc: 'Manage your assigned students' },
  { value: 'hod', label: 'HOD / Department Admin', desc: 'Department-wide oversight' },
  { value: 'admin', label: 'System Administrator', desc: 'Platform-level configuration' },
];

export default function LoginPage({ onLoginStart }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('mentee');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    onLoginStart?.(role);
  };

  return (
    <div className="min-h-screen geo-bg flex flex-col items-center justify-center p-4">
      {/* Login Card */}
      <div className="w-full max-w-md bg-[#1c2230] rounded-xl border-t-4 border-blue-600 shadow-2xl shadow-black/40 p-8 animate-slide-in">
        <h2 className="text-xl font-semibold text-slate-100 mb-6">Sign in to your account</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Role Selector */}
          <div>
            <label className="input-label">Login as</label>
            <div className="relative">
              {/* Custom Dropdown Trigger */}
              <div 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full bg-[#111827] border border-slate-600 hover:border-slate-500 rounded-lg px-3 py-2.5 text-sm text-slate-100 flex items-center justify-between cursor-pointer transition-colors shadow-inner"
              >
                <span>{ROLES.find(r => r.value === role)?.label}</span>
                <ChevronDown size={15} className={`text-slate-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </div>

              {/* Custom Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute z-50 top-full left-0 mt-2 w-full bg-[#1c2230] border border-slate-700 rounded-lg shadow-xl overflow-hidden py-1 animate-fade-in">
                  {ROLES.map(r => (
                    <div 
                      key={r.value}
                      onClick={() => {
                        setRole(r.value);
                        setIsDropdownOpen(false);
                      }}
                      className={`px-4 py-3 text-sm cursor-pointer transition-colors ${role === r.value ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
                    >
                      <div className="font-semibold">{r.label}</div>
                      <div className={`text-[10px] mt-0.5 ${role === r.value ? 'text-blue-200' : 'text-slate-500'}`}>{r.desc}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <p className="text-[10px] text-slate-500 mt-1 ml-1">
              {ROLES.find(r => r.value === role)?.desc}
            </p>
          </div>

          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Username or email</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                <Mail size={16} />
              </div>
              <input
                id="username"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="e.g. 23mca0142@techuniversity.in"
                className="w-full bg-[#111827]/80 border border-slate-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-200 shadow-inner shadow-black/20"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                <Lock size={16} />
              </div>
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#111827]/80 border border-slate-700/80 rounded-xl pl-10 pr-10 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-200 shadow-inner shadow-black/20"
              />
              <button
                type="button"
                onClick={() => setShowPass(p => !p)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end -mt-2">
            <button type="button" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <button
            id="sign-in-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </>
            ) : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-[11px] text-slate-600 mt-6">
          Protected by Tech University IT Security Policy
        </p>
      </div>

      {/* Demo hint */}
      <div className="mt-4 text-center">
        <p className="text-[11px] text-slate-600">
          🔐 Demo mode — select any role above and click Sign In
        </p>
      </div>
    </div>
  );
}
