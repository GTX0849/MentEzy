import { useState, useMemo } from 'react';
import { Download, BarChart3, TrendingUp, Users, Activity } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { SectionHeader } from '../../components/ui/SharedUI';
import { allStudents, allFacultyMentors } from '../../data/mockData';
import { useAuth, ROLES } from '../../contexts/AuthContext';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1c2230] border border-slate-700 rounded-lg p-3 shadow-xl">
        <p className="text-xs font-bold text-slate-300 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs" style={{ color: p.color }}>
            {p.name}: <span className="font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminReports() {
  const { user } = useAuth();
  const isAdmin = user?.role === ROLES.ADMIN;
  const [selectedInst, setSelectedInst] = useState('Tech University - North Campus');
  const [selectedDept, setSelectedDept] = useState('Computer Science');

  // Filter Data by Institution and Department
  const filteredStudents = useMemo(() => allStudents.filter(s => s.department === selectedDept && s.institution === selectedInst), [selectedDept, selectedInst]);
  const filteredMentors = useMemo(() => allFacultyMentors.filter(m => m.dept === selectedDept && m.institution === selectedInst), [selectedDept, selectedInst]);

  // Derived KPIs
  const totalMentees = filteredStudents.length;
  const totalMentors = filteredMentors.length;
  const avgAttendance = filteredStudents.length ? (filteredStudents.reduce((acc, curr) => acc + curr.attendance, 0) / filteredStudents.length).toFixed(1) : 0;
  
  // Dynamic Charts
  const engagementData = [
    { month: 'Apr', mentors: Math.max(1, Math.floor(totalMentors * 0.8)), mentees: Math.max(5, Math.floor(totalMentees * 0.7)) },
    { month: 'May', mentors: Math.max(2, Math.floor(totalMentors * 0.85)), mentees: Math.max(8, Math.floor(totalMentees * 0.8)) },
    { month: 'Jun', mentors: Math.max(2, Math.floor(totalMentors * 0.9)), mentees: Math.max(10, Math.floor(totalMentees * 0.85)) },
    { month: 'Jul', mentors: totalMentors, mentees: Math.max(12, Math.floor(totalMentees * 0.95)) },
  ];

  // Derive task completion from students' cgpa and risk status (mock mapping)
  const taskCompletionData = [
    { label: 'Week 1', rate: 65 + (selectedDept.length % 5) * 2 },
    { label: 'Week 2', rate: 72 + (selectedDept.length % 5) * 2 },
    { label: 'Week 3', rate: 78 + (selectedDept.length % 5) * 2 },
    { label: 'Week 4', rate: 85 + (selectedDept.length % 5) * 2 },
  ];

  // Mentor Activity log
  const mentorActivity = filteredMentors.map((m, i) => ({
    name: m.name,
    meetings: Math.floor(Math.random() * 15 + 5),
    tasks: Math.floor(Math.random() * 30 + 10),
    notes: Math.floor(Math.random() * 10 + 2),
  })).sort((a, b) => b.meetings - a.meetings);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header with Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#1c2230] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BarChart3 size={22} className="text-blue-500" />
              Platform Analytics
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Filter by institution and department</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <>
                {/* Institution Dropdown */}
                <div className="relative inline-block">
                  <select
                    value={selectedInst}
                    onChange={e => setSelectedInst(e.target.value)}
                    className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-xl pl-4 pr-10 py-2.5 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm cursor-pointer"
                  >
                    {['Tech University - North Campus', 'Tech University - South Campus', 'Tech University - East Campus'].map(inst => (
                      <option key={inst} value={inst}>{inst}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>

                {/* Department Dropdown */}
                <div className="relative inline-block">
                  <select
                    value={selectedDept}
                    onChange={e => setSelectedDept(e.target.value)}
                    className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-xl pl-4 pr-10 py-2.5 outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all shadow-sm cursor-pointer"
                  >
                    {['Computer Science', 'Data Science', 'Management'].map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </>
            )}
            <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all">
              <Download size={16} />
              Export Data
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Mentees', value: totalMentees, change: '+12%', color: 'text-blue-500', icon: Users },
            { label: 'Total Mentors', value: totalMentors, change: '+2', color: 'text-emerald-500', icon: Users },
            { label: 'Meetings This Month', value: mentorActivity.reduce((acc, curr) => acc + curr.meetings, 0), change: '+15%', color: 'text-purple-500', icon: Activity },
            { label: 'Avg Attendance', value: `${avgAttendance}%`, change: '+3%', color: 'text-amber-500', icon: TrendingUp },
          ].map(kpi => (
            <div key={kpi.label} className="card p-5 border-l-4" style={{ borderLeftColor: kpi.color.split('-')[1] === 'blue' ? '#3b82f6' : kpi.color.split('-')[1] === 'emerald' ? '#10b981' : kpi.color.split('-')[1] === 'purple' ? '#a855f7' : '#f59e0b' }}>
              <div className="flex items-center justify-between mb-2">
                <kpi.icon size={16} className={kpi.color} />
                <span className="text-xs font-bold text-emerald-500">{kpi.change}</span>
              </div>
              <p className={`text-2xl font-black ${kpi.color}`}>{kpi.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Platform Engagement */}
          <div className="card p-5">
            <SectionHeader title="Department Engagement" subtitle="Mentor & Mentee Monthly Active Users" />
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={engagementData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="mentors" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Mentors" />
                <Line type="monotone" dataKey="mentees" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Mentees" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Task Completion */}
          <div className="card p-5">
            <SectionHeader title="Task Completion Trend" subtitle="Weekly Completion Rate (%)" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={taskCompletionData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="rate" name="Completion %" radius={[4, 4, 0, 0]}>
                  {taskCompletionData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mentor Activity Log */}
        <div className="card p-6">
          <SectionHeader title={`${selectedDept} Mentor Activity`} subtitle="Platform engagement score based on meetings, tasks, and notes" />
          {mentorActivity.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">No mentors found for this department.</div>
          ) : (
            <div className="space-y-3 mt-4">
              {mentorActivity.map((m, i) => {
                const score = m.meetings * 3 + m.tasks * 1.5 + m.notes * 2;
                return (
                  <div key={m.name} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50 bg-slate-50/50 dark:bg-slate-800/30 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${i === 0 ? 'bg-amber-400 text-white shadow-lg shadow-amber-500/30' : i === 1 ? 'bg-slate-300 dark:bg-slate-500 text-white shadow-lg shadow-slate-500/20' : i === 2 ? 'bg-orange-400 text-white shadow-lg shadow-orange-500/20' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                      {i + 1}
                    </div>
                    <div className="flex items-center gap-3 w-48 flex-shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                        {m.name.split(' ').slice(-1)[0][0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{m.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Faculty Mentor</p>
                      </div>
                    </div>
                    
                    <div className="flex-1 grid grid-cols-3 gap-4 border-y sm:border-y-0 sm:border-x border-slate-200 dark:border-slate-700 py-3 sm:py-0 sm:px-6">
                      <div className="text-center">
                        <p className="text-lg font-black text-blue-500">{m.meetings}</p>
                        <p className="text-[10px] uppercase font-bold text-slate-400 mt-0.5">Meetings</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-black text-emerald-500">{m.tasks}</p>
                        <p className="text-[10px] uppercase font-bold text-slate-400 mt-0.5">Tasks</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-black text-purple-500">{m.notes}</p>
                        <p className="text-[10px] uppercase font-bold text-slate-400 mt-0.5">Notes</p>
                      </div>
                    </div>

                    <div className="sm:w-48">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Activity Score</span>
                        <span className="text-sm font-black text-slate-700 dark:text-slate-200">{score.toFixed(0)}</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-1000 ${i === 0 ? 'bg-amber-400' : 'bg-blue-500'}`} style={{ width: `${Math.min((score / 150) * 100, 100)}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Student Directory */}
        <div className="card p-6 mt-8 border-t-4 border-t-purple-500">
          <SectionHeader 
            title={`${selectedDept} Student Directory`}
            subtitle={`Showing ${filteredStudents.length} students at ${selectedInst.split(' - ')[1]}`}
          />
          <div className="overflow-x-auto mt-4">
            <table className="table-base w-full">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Program</th>
                  <th>Risk Status</th>
                  <th>Attendance</th>
                  <th>CGPA</th>
                  <th>Assigned Mentor</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.slice(0, 10).map(student => (
                  <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="text-xs text-slate-500">{student.program}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`badge ${student.riskStatus === 'high' ? 'badge-danger' : student.riskStatus === 'medium' ? 'badge-warning' : 'badge-success'} capitalize`}>
                        {student.riskStatus}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`text-sm font-bold ${student.attendance >= 85 ? 'text-emerald-500' : student.attendance >= 75 ? 'text-amber-500' : 'text-rose-500'}`}>
                        {student.attendance}%
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{student.cgpa}</span>
                    </td>
                    <td className="py-3 pr-4">
                      {student.mentor ? (
                        <span className="text-xs text-slate-600 dark:text-slate-300">{student.mentor}</span>
                      ) : (
                        <span className="text-[10px] uppercase font-bold text-slate-400">Unassigned</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredStudents.length > 10 && (
            <div className="mt-4 flex justify-center">
              <button className="text-sm text-blue-500 font-semibold hover:underline">View All {filteredStudents.length} Students →</button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
