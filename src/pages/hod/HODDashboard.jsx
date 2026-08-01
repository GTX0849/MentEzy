import { useState } from 'react';
import { Users, AlertTriangle, TrendingUp, Filter, Search, Eye, ChevronDown, X, User, ArrowRight } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { StatCard, SectionHeader, RiskBadge, StatusDot } from '../../components/ui/SharedUI';
import { allStudents, allFacultyMentors } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';


function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box !max-w-3xl">
        <div className="modal-header">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="icon-btn"><X size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function HODDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [riskFilter, setRiskFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Modal state for Mentor Details
  const [selectedMentor, setSelectedMentor] = useState(null);

  const highRisk = allStudents.filter(s => s.riskStatus === 'high').length;
  const unassigned = allStudents.filter(s => !s.mentor).length;

  const filtered = allStudents.filter(s => {
    const matchRisk = riskFilter === 'all' || s.riskStatus === riskFilter;
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                        s.program.toLowerCase().includes(search.toLowerCase());
    return matchRisk && matchSearch;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <AppLayout showSemester>
      <div className="space-y-8">
        {/* Header */}
        <div className="card p-5 bg-gradient-to-r from-amber-500 to-orange-600 border-0 text-white">
          <h1 className="text-xl font-bold">Welcome back, {user?.name || 'HOD'}!</h1>
          <p className="text-amber-100 text-sm mt-0.5">Department of Computer Science · {allStudents.length} Students Enrolled</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Users} iconClass="text-blue-500" label="Total Students" value={allStudents.length} sub="Across all sections" />
          <StatCard icon={AlertTriangle} iconClass="text-rose-500" label="Attrition Risk" value={highRisk} sub="Immediate attention needed" />
          <StatCard icon={Users} iconClass="text-amber-500" label="Unassigned" value={unassigned} sub="No mentor yet" />
          <StatCard icon={TrendingUp} iconClass="text-emerald-500" label="Avg Attendance" value={`${(allStudents.reduce((a, s) => a + s.attendance, 0) / allStudents.length).toFixed(1)}%`} sub="Department average" />
        </div>

        {/* Mentor Cards Section */}
        <div>
          <SectionHeader title="Faculty Engagement" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {allFacultyMentors.slice(0,8).map(mentor => {
              const assignedMenteesCount = allStudents.filter(s => s.mentor === mentor.name).length;
              const trendData = [
                { week: 'W1', workload: Math.round(2 + Math.random() * 6) },
                { week: 'W2', workload: Math.round(2 + Math.random() * 6) },
                { week: 'W3', workload: Math.round(2 + Math.random() * 6) },
                { week: 'W4', workload: Math.round(2 + Math.random() * 6) }
              ];
              
              return (
                <div key={mentor.id} onClick={() => setSelectedMentor(mentor)} className="card p-5 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{mentor.name}</h3>
                      <p className="text-xs text-slate-500 font-medium truncate w-40">{mentor.dept}</p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 text-[11px] font-bold">
                      {mentor.name.split(' ').map(n => n[0]).join('').replace(/[^A-Za-z]/g, '').slice(0, 2)}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-semibold text-slate-500">Mentees Assigned</span>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{assignedMenteesCount} / {mentor.max}</span>
                    </div>
                    <div className="h-24 opacity-90 group-hover:opacity-100 transition-opacity bg-slate-50 dark:bg-[#151b2b] rounded-lg p-2 border border-slate-100 dark:border-slate-800">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                          <XAxis dataKey="week" hide={false} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                          <YAxis hide={true} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px', color: '#f8fafc', padding: '4px 8px' }}
                            itemStyle={{ color: '#3b82f6' }}
                            formatter={(value) => [`${value} hrs`, 'Workload']}
                            labelStyle={{ display: 'none' }}
                          />
                          <Line type="monotone" dataKey="workload" stroke="#3b82f6" strokeWidth={3} dot={{ r: 3, fill: '#3b82f6' }} activeDot={{ r: 5 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex justify-end">
            <button 
              onClick={() => navigate('/hod/mentors')}
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1.5 transition-colors"
            >
              Show all mentors
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 max-w-md group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={16} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search students by name or program..."
              className="w-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 
                         text-sm rounded-full pl-11 pr-4 py-2.5 outline-none 
                         focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:focus:ring-blue-500/20
                         text-slate-700 dark:text-slate-200 placeholder-slate-400 
                         transition-all shadow-sm hover:shadow-md"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Risk:</span>
            {['all', 'high', 'medium', 'low'].map(r => (
              <button
                key={r}
                onClick={() => { setRiskFilter(r); setCurrentPage(1); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  riskFilter === r
                    ? r === 'high' ? 'bg-rose-500 text-white' : r === 'medium' ? 'bg-amber-500 text-white' : r === 'low' ? 'bg-emerald-500 text-white' : 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                {r === 'all' ? 'All' : r}
              </button>
            ))}
          </div>
        </div>

        {/* Students Table */}
        <div className="card p-5">
          <SectionHeader
            title="All Students"
            subtitle={`Showing ${filtered.length} of ${allStudents.length}`}
          />
          <div className="overflow-x-auto -mx-1">
            <table className="table-base">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Section</th>
                  <th>Assigned Mentor</th>
                  <th>Risk Status</th>
                  <th>Attendance</th>
                  <th>CGPA</th>
                  <th>Pending Tasks</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="text-xs text-slate-500">{student.program}</span>
                    </td>
                    <td className="py-3 pr-4">
                      {student.mentor ? (
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{student.mentor}</span>
                      ) : (
                        <span className="badge-warning badge">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 pr-4">
                      <RiskBadge level={student.riskStatus} />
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
                      {student.pendingTasks > 0 ? (
                        <span className="badge-warning">{student.pendingTasks}</span>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 dark:border-slate-800">
              <p className="text-xs text-slate-500">
                Showing <span className="font-semibold text-slate-700 dark:text-slate-300">{((currentPage - 1) * itemsPerPage) + 1}</span> to <span className="font-semibold text-slate-700 dark:text-slate-300">{Math.min(currentPage * itemsPerPage, filtered.length)}</span> of <span className="font-semibold text-slate-700 dark:text-slate-300">{filtered.length}</span> students
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <div className="flex items-center gap-1 mx-2">
                  {[...Array(totalPages)].map((_, i) => {
                    // Only show a few page numbers to keep it clean if there are many pages
                    if (totalPages > 7 && (i !== 0 && i !== totalPages - 1 && Math.abs(currentPage - 1 - i) > 1)) {
                      if (i === 1 || i === totalPages - 2) return <span key={i} className="text-slate-400 text-xs">...</span>;
                      return null;
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-7 h-7 flex items-center justify-center rounded-md text-xs font-semibold transition-colors ${
                          currentPage === i + 1 
                            ? 'bg-blue-600 text-white shadow-sm' 
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {i + 1}
                      </button>
                    )
                  })}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mentor Detail Modal */}
      <Modal open={!!selectedMentor} onClose={() => setSelectedMentor(null)} title={`Mentees assigned to ${selectedMentor?.name}`}>
        <div className="modal-body p-0">
          <div className="overflow-x-auto">
            <table className="table-base w-full">
              <thead>
                <tr>
                  <th className="pl-5">Student Name</th>
                  <th>Program</th>
                  <th>Risk</th>
                  <th>Attendance</th>
                </tr>
              </thead>
              <tbody>
                {selectedMentor && allStudents.filter(s => s.mentor === selectedMentor.name).map(student => (
                  <tr key={student.id}>
                    <td className="pl-5 font-semibold text-slate-800 dark:text-slate-200">{student.name}</td>
                    <td className="text-slate-500">{student.program}</td>
                    <td><RiskBadge status={student.riskStatus} /></td>
                    <td className="font-medium text-slate-700 dark:text-slate-300">{student.attendance}%</td>
                  </tr>
                ))}
                {selectedMentor && allStudents.filter(s => s.mentor === selectedMentor.name).length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-slate-500">No students currently assigned to this mentor.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Modal>

    </AppLayout>
  );
}
