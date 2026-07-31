import { useState } from 'react';
import { BookOpen, Calendar } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { menteeProfile, attendanceTimeline } from '../../data/mockData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';

function AttendanceCard({ course }) {
  const pct = course.percent;
  const color = pct >= 90 ? '#10b981' : pct >= 75 ? '#f59e0b' : '#ef4444';
  const textColor = pct >= 90 ? 'text-emerald-500' : pct >= 75 ? 'text-amber-500' : 'text-rose-500';
  const badgeColor = pct >= 90 ? 'badge-success' : pct >= 75 ? 'badge-warning' : 'badge-danger';

  return (
    <div className="card p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
          <BookOpen size={17} className="text-blue-600 dark:text-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">{course.code} · {course.type}</p>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">{course.subject}</p>
        </div>
        <span className={`text-xl font-black ${textColor} flex-shrink-0`}>{pct.toFixed(2)}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="flex items-center justify-between mt-2">
        <p className="text-xs text-slate-400">{course.attended} of {course.total} hrs attended</p>
        <span className={`badge ${badgeColor}`}>
          {pct >= 90 ? 'On Track' : pct >= 75 ? 'Borderline' : 'At Risk'}
        </span>
      </div>
    </div>
  );
}

const ChartTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-white dark:bg-[#1c2230] border border-gray-100 dark:border-slate-700 rounded-xl px-3 py-2 shadow-xl text-xs">
      <p className="font-semibold text-slate-500 mb-1">{label}</p>
      <p className="text-emerald-500 font-bold">Present: {payload[0]?.value}</p>
      <p className="text-slate-400">Total: {payload[1]?.value}</p>
    </div>
  );
  return null;
};

export default function MenteeAttendance() {
  const [activeTab, setActiveTab] = useState('course');
  const overall = menteeProfile.overallAttendance;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">{menteeProfile.semester} · {menteeProfile.program}</p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Overall', value: `${overall.percent}%`, sub: 'attendance rate', color: 'from-emerald-500 to-teal-600' },
            { label: 'Present', value: `${overall.attended} hrs`, sub: 'attended', color: 'from-blue-500 to-indigo-600' },
            { label: 'Absent', value: `${overall.total - overall.attended} hrs`, sub: 'missed', color: 'from-rose-500 to-pink-600' },
          ].map(item => (
            <div key={item.label} className="card p-5 text-center">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{item.label}</p>
              <p className={`text-2xl font-black bg-gradient-to-br ${item.color} bg-clip-text text-transparent`}>{item.value}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tab-bar">
          {['course', 'timeline'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? 'tab-active' : 'tab-inactive'}
            >
              {tab === 'course' ? (
                <span className="flex items-center gap-2"><BookOpen size={13} />Course Overview</span>
              ) : (
                <span className="flex items-center gap-2"><Calendar size={13} />Weekly Timeline</span>
              )}
            </button>
          ))}
        </div>

        {/* Course Overview */}
        {activeTab === 'course' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
            {menteeProfile.attendance.map(course => (
              <AttendanceCard key={course.code} course={course} />
            ))}
          </div>
        )}

        {/* Weekly Timeline */}
        {activeTab === 'timeline' && (
          <div className="card p-5 animate-fade-in">
            <h2 className="section-title mb-5">Weekly Attendance — Jun to Jul 2026</h2>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={attendanceTimeline} margin={{ top: 5, right: 5, bottom: 5, left: -20 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 8]} tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="present" name="Present" radius={[4, 4, 0, 0]} fill="#10b981" />
                <Bar dataKey="total" name="Total" radius={[4, 4, 0, 0]} fill="rgba(148,163,184,0.2)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
