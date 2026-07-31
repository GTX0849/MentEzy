import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle, Users, Calendar, MessageSquare,
  ChevronRight, Filter, ArrowRight
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { assignedMentees, mentorMeetings } from '../../data/mockData';

const RISK_CFG = {
  high:   { badge: 'badge-danger',  dot: 'risk-dot-high',   label: 'High Risk' },
  medium: { badge: 'badge-warning', dot: 'risk-dot-medium', label: 'Medium' },
  low:    { badge: 'badge-success', dot: 'risk-dot-low',    label: 'Good' },
};

function StudentRiskCard({ student, onMessage, onSchedule, onClick }) {
  const cfg = RISK_CFG[student.riskStatus];

  return (
    <div className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer" onClick={onClick}>
      <div className="flex items-start gap-3 mb-4">
        {/* Avatar */}
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 bg-gradient-to-br ${
          student.riskStatus === 'high' ? 'from-rose-500 to-pink-600' :
          student.riskStatus === 'medium' ? 'from-amber-500 to-orange-500' :
          'from-blue-500 to-indigo-600'
        }`}>
          {student.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{student.name}</h3>
            <div className={cfg.dot} />
          </div>
          <p className="text-xs text-slate-400">{student.program}</p>
        </div>
        <span className={`badge ${cfg.badge} flex-shrink-0`}>{cfg.label}</span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Attendance', value: `${student.attendance}%`, danger: student.attendance < 75 },
          { label: 'CGPA', value: student.cgpa, danger: student.cgpa < 6 },
          { label: 'Pending', value: student.pendingTasks, danger: student.pendingTasks > 3 },
        ].map(s => (
          <div key={s.label} className="card-inset p-2 text-center rounded-lg">
            <p className={`text-base font-black ${s.danger ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200'}`}>{s.value}</p>
            <p className="text-[9px] text-slate-400 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Last met: {student.lastMeeting}</span>
        <div className="flex gap-2" onClick={e => e.stopPropagation()}>
          <button
            onClick={onMessage}
            className="btn btn-ghost btn-sm py-1 px-2.5 text-xs"
          >
            <MessageSquare size={12} /> Chat
          </button>
          <button
            onClick={onSchedule}
            className="btn btn-primary btn-sm py-1 px-2.5 text-xs"
          >
            <Calendar size={12} /> Schedule
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MentorDashboard() {
  const navigate = useNavigate();
  const [riskFilter, setRiskFilter] = useState('all');

  const totalMentees = assignedMentees.length;
  const highRisk = assignedMentees.filter(s => s.riskStatus === 'high').length;
  const meetingsThisWeek = mentorMeetings.filter(m => m.status === 'upcoming').length;
  const totalUnread = assignedMentees.reduce((sum, s) => sum + s.unreadCount, 0);

  // Filter + sort by risk
  const riskOrder = { high: 0, medium: 1, low: 2 };
  const filtered = assignedMentees
    .filter(s => riskFilter === 'all' || s.riskStatus === riskFilter)
    .sort((a, b) => riskOrder[a.riskStatus] - riskOrder[b.riskStatus])
    .slice(0, 6);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back, Dr. Priya · MCA Department</p>
        </div>

        {/* Stat strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users,        label: 'My Mentees',     value: totalMentees, sub: `${highRisk} at risk`, color: 'bg-blue-100 dark:bg-blue-900/30', iconColor: 'text-blue-600 dark:text-blue-400', onClick: () => navigate('/mentor/mentees') },
            { icon: AlertTriangle,label: 'Needs Attention', value: highRisk,     sub: 'High risk students', color: 'bg-rose-100 dark:bg-rose-900/30',  iconColor: 'text-rose-600 dark:text-rose-400',  onClick: () => setRiskFilter('high') },
            { icon: Calendar,     label: 'This Week',       value: meetingsThisWeek, sub: 'Upcoming meetings', color: 'bg-emerald-100 dark:bg-emerald-900/30', iconColor: 'text-emerald-600 dark:text-emerald-400', onClick: () => navigate('/mentor/meetings') },
            { icon: MessageSquare,label: 'Unread',          value: totalUnread,  sub: 'Student messages',  color: 'bg-purple-100 dark:bg-purple-900/30',iconColor: 'text-purple-600 dark:text-purple-400', onClick: () => navigate('/mentor/session') },
          ].map(stat => (
            <button key={stat.label} onClick={stat.onClick} className="card p-4 text-left group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className={`w-9 h-9 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon size={17} className={stat.iconColor} />
              </div>
              <p className="text-2xl font-black text-slate-800 dark:text-slate-100">{stat.value}</p>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5">{stat.label}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</p>
            </button>
          ))}
        </div>

        {/* Students Needing Attention */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title">Students Needing Attention</h2>
              <p className="text-xs text-slate-400 mt-0.5">Showing top 6 by risk level</p>
            </div>
            <button onClick={() => navigate('/mentor/mentees')} className="btn btn-ghost btn-sm text-blue-500 hover:text-blue-600">
              View all {totalMentees} <ChevronRight size={14} />
            </button>
          </div>

          {/* Risk filter */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <Filter size={13} className="text-slate-400" />
            {['all', 'high', 'medium', 'low'].map(r => (
              <button
                key={r}
                onClick={() => setRiskFilter(r)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all capitalize ${
                  riskFilter === r
                    ? r === 'high'   ? 'bg-rose-500 text-white'    :
                      r === 'medium' ? 'bg-amber-500 text-white'   :
                      r === 'low'    ? 'bg-emerald-500 text-white' :
                                       'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {r === 'all' ? 'All' : r}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(student => (
              <StudentRiskCard
                key={student.id}
                student={student}
                onClick={() => navigate('/mentor/mentees')}
                onMessage={() => navigate('/mentor/session')}
                onSchedule={() => navigate('/mentor/meetings')}
              />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full card p-10 text-center">
                <Users size={32} className="text-slate-200 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-slate-400">No students in this category</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
