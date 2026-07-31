import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, MessageSquare, ClipboardList, Activity,
  Stethoscope, Trophy, TrendingUp, ChevronRight, Clock
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import {
  menteeProfile, attendanceTimeline, leaveHours,
  unreadMessages, menteeTasks, menteeMeetings
} from '../../data/mockData';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';

// Quick action card
function QuickCard({ icon: Icon, iconBg, label, value, sub, badge, onClick, badgeColor = 'bg-blue-500' }) {
  return (
    <button
      onClick={onClick}
      className="card p-5 text-left w-full group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
          <Icon size={18} className="text-white" />
        </div>
        {badge !== undefined && badge > 0 && (
          <span className={`${badgeColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>
            {badge}
          </span>
        )}
        <ChevronRight size={15} className="text-slate-300 dark:text-slate-600 group-hover:text-slate-400 transition-colors mt-0.5" />
      </div>
      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-black text-slate-800 dark:text-slate-100 leading-none">{value}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{sub}</p>}
    </button>
  );
}

// Leave hours card (Blue for Medical, Yellow for EC)
function LeaveCard({ type, data }) {
  const isMedical = type === 'medical';
  const config = isMedical
    ? { label: 'Medical Leave', icon: Stethoscope, bg: 'bg-blue-600', lightBg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800/40', text: 'text-blue-600 dark:text-blue-400', tag: 'Blue Form' }
    : { label: 'Extra-Curricular', icon: Trophy, bg: 'bg-amber-500', lightBg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800/40', text: 'text-amber-600 dark:text-amber-400', tag: 'Yellow Form' };

  return (
    <div className={`card-inset border ${config.border} p-4`}>
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-9 h-9 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
          <config.icon size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{config.label}</p>
          <span className={`text-[10px] font-bold uppercase tracking-widest ${config.text} border ${config.border} px-1.5 py-0.5 rounded-md bg-white dark:bg-transparent`}>
            {config.tag}
          </span>
        </div>
        <div className="ml-auto text-right">
          <p className={`text-2xl font-black ${config.text}`}>{data.approved}</p>
          <p className="text-[10px] text-slate-400">of {data.total} hrs</p>
        </div>
      </div>
      <div className="progress-track">
        <div
          className={`progress-fill ${isMedical ? 'bg-blue-500' : 'bg-amber-500'}`}
          style={{ width: `${(data.approved / data.total) * 100}%` }}
        />
      </div>
      {data.pending > 0 && (
        <p className="text-[10px] text-slate-400 mt-1.5">{data.pending} hrs pending approval</p>
      )}
    </div>
  );
}

// Custom recharts tooltip
function ChartTooltip({ active, payload, label }) {
  if (active && payload?.length) {
    return (
      <div className="bg-white dark:bg-[#1c2230] border border-gray-100 dark:border-slate-700 rounded-xl px-3 py-2 shadow-xl text-xs">
        <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1">{label}</p>
        <p className="text-blue-500 font-bold">{payload[0].value}% present</p>
      </div>
    );
  }
  return null;
}

export default function MenteeDashboard() {
  const navigate = useNavigate();
  const pendingCount = menteeTasks.filter(t => t.status === 'pending').length;
  const pendingMeeting = menteeMeetings.find(m => m.menteeStatus === 'accepted');
  const pendingAcceptanceMeetings = menteeMeetings.filter(m => m.menteeStatus === 'pending').length;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Welcome header */}
        <div>
          <h1 className="page-title">
            Good evening, {menteeProfile.name.split(' ')[1]} 👋
          </h1>
          <p className="page-subtitle mt-0.5">
            {menteeProfile.rollNo} · {menteeProfile.program} · {menteeProfile.semester}
          </p>
        </div>

        {/* ── Row 1: Attendance big card + 3 quick cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Attendance % — large featured card */}
          <button
            onClick={() => navigate('/mentee/attendance')}
            className="card p-6 text-left group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 sm:col-span-1"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                <Activity size={18} className="text-white" />
              </div>
              <ChevronRight size={15} className="text-slate-300 dark:text-slate-600 group-hover:text-slate-400" />
            </div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Overall Attendance</p>
            <p className="text-4xl font-black text-slate-800 dark:text-slate-100 leading-none">
              {menteeProfile.overallAttendance.percent}
              <span className="text-xl text-slate-400 font-bold">%</span>
            </p>
            <p className="text-xs text-slate-400 mt-1.5">
              {menteeProfile.overallAttendance.attended}/{menteeProfile.overallAttendance.total} hrs
            </p>
            <div className="progress-track mt-3">
              <div
                className="progress-fill bg-emerald-500"
                style={{ width: `${menteeProfile.overallAttendance.percent}%` }}
              />
            </div>
          </button>

          {/* Upcoming Meeting */}
          <QuickCard
            icon={Calendar}
            iconBg="bg-blue-600"
            label="Next Meeting"
            value={pendingMeeting ? pendingMeeting.date : 'None'}
            sub={pendingMeeting ? `${pendingMeeting.time} · ${pendingMeeting.mode}` : 'No upcoming meetings'}
            badge={pendingAcceptanceMeetings > 0 ? pendingAcceptanceMeetings : undefined}
            badgeColor="bg-amber-500"
            onClick={() => navigate('/mentee/meeting')}
          />

          {/* Unread Messages */}
          <QuickCard
            icon={MessageSquare}
            iconBg="bg-indigo-600"
            label="Messages"
            value={unreadMessages > 0 ? `${unreadMessages} unread` : 'All read'}
            sub="From Dr. Priya Sharma"
            badge={unreadMessages}
            badgeColor="bg-rose-500"
            onClick={() => navigate('/mentee/chat')}
          />

          {/* Pending Tasks */}
          <QuickCard
            icon={ClipboardList}
            iconBg="bg-rose-500"
            label="Pending Tasks"
            value={pendingCount}
            sub={`${menteeTasks.filter(t => t.status === 'upcoming').length} upcoming`}
            badge={pendingCount}
            badgeColor="bg-rose-500"
            onClick={() => navigate('/mentee/tasks')}
          />
        </div>

        {/* ── Row 2: Medical + EC leave hours ── */}
        <div>
          <h2 className="section-title mb-3 flex items-center gap-2">
            <span>Leave Hours</span>
            <span className="text-[10px] text-slate-400 font-normal normal-case tracking-normal">Approved leave applied to your attendance</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <LeaveCard type="medical" data={leaveHours.medical} />
            <LeaveCard type="extraCurricular" data={leaveHours.extraCurricular} />
          </div>
        </div>

        {/* ── Row 3: Attendance Timeline ── */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="section-title">Attendance Timeline</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Weekly presence trend · Jun – Jul 2026</p>
            </div>
            <button
              onClick={() => navigate('/mentee/attendance')}
              className="text-xs text-blue-500 hover:text-blue-600 font-semibold flex items-center gap-1"
            >
              Full view <ChevronRight size={13} />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={attendanceTimeline} margin={{ top: 5, right: 5, bottom: 0, left: -25 }}>
              <defs>
                <linearGradient id="attendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="10%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="percent"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fill="url(#attendGrad)"
                dot={{ fill: '#3b82f6', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#3b82f6', strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  );
}
