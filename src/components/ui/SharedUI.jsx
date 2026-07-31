// Reusable Stat Card
export function StatCard({ icon: Icon, iconClass = 'text-blue-500', label, value, sub, progress, progressColor = 'bg-emerald-500', onClick, arrow }) {
  return (
    <div
      className={`stat-card ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg bg-slate-100 dark:bg-slate-700/50 ${iconClass}`}>
          <Icon size={18} />
        </div>
        {arrow && (
          <span className="text-slate-400 dark:text-slate-500">›</span>
        )}
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 leading-tight">{value}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
      {progress !== undefined && (
        <div className="progress-bar mt-3">
          <div
            className={`progress-fill ${progressColor}`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}

// Risk Badge
export function RiskBadge({ level }) {
  const cfg = {
    high: 'badge-danger',
    medium: 'badge-warning',
    low: 'badge-success',
  };
  const labels = { high: '⚠ High Risk', medium: '● Medium', low: '✓ On Track' };
  return <span className={cfg[level] || 'badge-info'}>{labels[level] || level}</span>;
}

// Status Dot
export function StatusDot({ status }) {
  const colors = {
    high: 'bg-rose-500',
    medium: 'bg-amber-500',
    low: 'bg-emerald-500',
    confirmed: 'bg-emerald-500',
    pending: 'bg-amber-500',
    awaiting_acceptance: 'bg-amber-400',
    completed: 'bg-slate-400',
  };
  return (
    <span className={`inline-block w-2.5 h-2.5 rounded-full flex-shrink-0 ${colors[status] || 'bg-slate-400'}`} />
  );
}

// Section Header
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

// Progress Bar Component
export function ProgressBar({ percent, color = 'bg-emerald-500', showLabel = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="progress-bar flex-1">
        <div
          className={`progress-fill ${color}`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-bold text-emerald-500 w-12 text-right">{percent.toFixed(2)}%</span>
      )}
    </div>
  );
}

// Modal Wrapper
export function Modal({ open, onClose, title, children, wide = false }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal-panel ${wide ? 'max-w-2xl' : 'max-w-lg'}`}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 transition-colors">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Empty State
export function EmptyState({ icon: Icon, title, desc }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
        <Icon size={28} className="text-slate-400" />
      </div>
      <h3 className="font-semibold text-slate-600 dark:text-slate-300 mb-1">{title}</h3>
      <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs">{desc}</p>
    </div>
  );
}

// Tabs
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            active === tab.id
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          {tab.icon && <tab.icon size={14} />}
          {tab.label}
          {tab.count !== undefined && (
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
              active === tab.id ? 'bg-blue-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
