import { useState } from 'react';
import {
  Search, X, BookOpen, ClipboardList, Calendar,
  MessageSquare, TrendingUp, AlertTriangle
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { assignedMentees } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const RISK_CFG = {
  high:   { badge: 'badge-danger',  label: 'High Risk',  avatar: 'from-rose-500 to-pink-600' },
  medium: { badge: 'badge-warning', label: 'Medium',     avatar: 'from-amber-500 to-orange-500' },
  low:    { badge: 'badge-success', label: 'Good',       avatar: 'from-blue-500 to-indigo-600' },
};

function StudentDetailModal({ student, onClose }) {
  if (!student) return null;
  const cfg = RISK_CFG[student.riskStatus];

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box max-w-xl w-full">
        <div className="modal-header">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cfg.avatar} flex items-center justify-center text-white font-bold`}>
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{student.name}</h3>
              <p className="text-xs text-slate-400">{student.rollNo} · {student.program}</p>
            </div>
          </div>
          <button onClick={onClose} className="icon-btn"><X size={16} /></button>
        </div>

        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Risk + Stats row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'CGPA', value: student.cgpa, color: student.cgpa >= 7.5 ? 'text-emerald-500' : student.cgpa >= 6 ? 'text-amber-500' : 'text-rose-500' },
              { label: 'Attendance', value: `${student.attendance}%`, color: student.attendance >= 85 ? 'text-emerald-500' : student.attendance >= 75 ? 'text-amber-500' : 'text-rose-500' },
              { label: 'Tasks Due', value: student.pendingTasks, color: student.pendingTasks > 3 ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200' },
              { label: 'Risk', value: cfg.label, color: student.riskStatus === 'high' ? 'text-rose-500' : student.riskStatus === 'medium' ? 'text-amber-500' : 'text-emerald-500' },
            ].map(s => (
              <div key={s.label} className="card-inset p-3 text-center rounded-xl">
                <p className={`text-lg font-black ${s.color}`}>{s.value}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Attendance detail */}
          <div>
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <BookOpen size={11} /> Course Attendance
            </h4>
            <div className="space-y-2.5">
              {student.attendance_detail.map(c => (
                <div key={c.code}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500 dark:text-slate-400 truncate flex-1 mr-2">{c.code} – {c.subject?.slice(0, 28)}</span>
                    <span className={`font-bold flex-shrink-0 ${c.percent >= 90 ? 'text-emerald-500' : c.percent >= 75 ? 'text-amber-500' : 'text-rose-500'}`}>{c.percent.toFixed(1)}%</span>
                  </div>
                  <div className="progress-track">
                    <div className={`progress-fill ${c.percent >= 90 ? 'bg-emerald-500' : c.percent >= 75 ? 'bg-amber-400' : 'bg-rose-500'}`} style={{ width: `${c.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending tasks */}
          {student.tasks?.length > 0 && (
            <div>
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ClipboardList size={11} /> Pending Tasks ({student.tasks.filter(t => t.status === 'pending').length})
              </h4>
              <div className="space-y-2">
                {student.tasks.map(t => (
                  <div key={t.id} className="flex items-center justify-between p-3 card-inset rounded-xl">
                    <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">{t.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">Due {t.dueDate}</span>
                      <span className={`badge ${t.status === 'pending' ? 'badge-warning' : 'badge-info'}`}>{t.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          <div className="flex gap-3 border-t border-gray-100 dark:border-slate-700 pt-4">
            <div className="flex-1">
              <p className="text-[10px] text-slate-400 uppercase tracking-wide">Email</p>
              <p className="text-xs text-blue-500 font-medium">{student.email}</p>
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-slate-400 uppercase tracking-wide">Last Meeting</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">{student.lastMeeting}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-5 pb-5">
          <button onClick={onClose} className="btn btn-secondary btn-md flex-1 justify-center">Close</button>
          <button className="btn btn-primary btn-md flex-1 justify-center">
            <MessageSquare size={14} /> Send Message
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MyMentees() {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filtered = assignedMentees.filter(s => {
    const matchRisk = riskFilter === 'all' || s.riskStatus === riskFilter;
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                        s.program.toLowerCase().includes(search.toLowerCase());
    return matchRisk && matchSearch;
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        {/* Header */}
        <div>
          <h1 className="page-title">My Mentees</h1>
          <p className="page-subtitle">{assignedMentees.length} students assigned · Click any card for details</p>
        </div>

        {/* Filter row */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or program..."
              className="input pl-9"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'high', 'medium', 'low'].map(r => (
              <button
                key={r}
                onClick={() => setRiskFilter(r)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all capitalize ${
                  riskFilter === r
                    ? r === 'high' ? 'bg-rose-500 text-white' : r === 'medium' ? 'bg-amber-500 text-white' : r === 'low' ? 'bg-emerald-500 text-white' : 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
                }`}
              >
                {r === 'all' ? `All (${assignedMentees.length})` : r}
              </button>
            ))}
          </div>
        </div>

        {/* Student Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-fade-in">
          {filtered.map(student => {
            const cfg = RISK_CFG[student.riskStatus];
            return (
              <div
                key={student.id}
                className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                onClick={() => setSelectedStudent(student)}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cfg.avatar} flex items-center justify-center text-white font-bold`}>
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{student.name}</h3>
                    <p className="text-xs text-slate-400">{student.program}</p>
                  </div>
                  <span className={`badge ${cfg.badge}`}>{cfg.label}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { label: 'CGPA', value: student.cgpa, danger: student.cgpa < 6 },
                    { label: 'Attend.', value: `${student.attendance}%`, danger: student.attendance < 75 },
                    { label: 'Tasks', value: student.pendingTasks, danger: student.pendingTasks > 3 },
                  ].map(s => (
                    <div key={s.label} className="card-inset p-2 text-center rounded-lg">
                      <p className={`text-sm font-black ${s.danger ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200'}`}>{s.value}</p>
                      <p className="text-[9px] text-slate-400 uppercase">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Last met: {student.lastMeeting}</span>
                  {student.unreadCount > 0 && (
                    <span className="flex items-center gap-1 text-blue-500 font-semibold">
                      <MessageSquare size={10} /> {student.unreadCount} unread
                    </span>
                  )}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full card p-12 text-center">
              <p className="text-slate-400">No students match your filters</p>
            </div>
          )}
        </div>
      </div>

      <StudentDetailModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />
    </AppLayout>
  );
}
