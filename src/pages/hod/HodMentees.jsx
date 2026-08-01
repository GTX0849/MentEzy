import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, AlertTriangle, BookOpen, User, X } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { allStudents, allFacultyMentors } from '../../data/mockData';
import { SectionHeader } from '../../components/ui/SharedUI';

const RISK_CFG = {
  high:   { badge: 'badge-danger',  label: 'High Risk',  avatar: 'from-rose-500 to-pink-600' },
  medium: { badge: 'badge-warning', label: 'Medium',     avatar: 'from-amber-500 to-orange-500' },
  low:    { badge: 'badge-success', label: 'Good',       avatar: 'from-blue-500 to-indigo-600' },
};

export default function HodMentees() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [mentorFilter, setMentorFilter] = useState('all');

  // Parse URL parameters on load to set the mentor filter
  useEffect(() => {
    const urlMentor = searchParams.get('mentor');
    if (urlMentor) {
      setMentorFilter(urlMentor);
    }
  }, [searchParams]);

  // Filter logic
  const filteredStudents = allStudents.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
                          s.program.toLowerCase().includes(search.toLowerCase());
    
    const matchesRisk = riskFilter === 'all' || s.riskStatus === riskFilter;
    const matchesMentor = mentorFilter === 'all' || s.mentor === mentorFilter;

    return matchesSearch && matchesRisk && matchesMentor;
  });

  // Calculate some stats for the header
  const highRiskCount = filteredStudents.filter(s => s.riskStatus === 'high').length;
  
  // Clear filters function
  const clearFilters = () => {
    setSearch('');
    setRiskFilter('all');
    setMentorFilter('all');
    setSearchParams({}); // Clear URL params
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="page-title">Department Mentees</h1>
            <p className="page-subtitle">View and filter all {allStudents.length} students across the department</p>
          </div>
          {mentorFilter !== 'all' && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 px-4 py-2 rounded-xl flex items-center gap-3 text-sm font-semibold">
              <span>Filtered by Mentor: {mentorFilter}</span>
              <button onClick={clearFilters} className="p-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded transition-colors"><X size={14}/></button>
            </div>
          )}
        </div>

        {/* Filters Bar */}
        <div className="card p-4 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, roll no, or program..."
              className="input pl-9 w-full"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Filter size={16} className="text-slate-400 hidden sm:block" />
            <select className="input min-w-[140px]" value={riskFilter} onChange={e => setRiskFilter(e.target.value)}>
              <option value="all">All Risks</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Good Standing</option>
            </select>
            <select className="input min-w-[180px]" value={mentorFilter} onChange={e => {
                setMentorFilter(e.target.value);
                if (e.target.value === 'all') {
                  setSearchParams({});
                } else {
                  setSearchParams({ mentor: e.target.value });
                }
              }}>
              <option value="all">All Mentors</option>
              <option value="Unassigned">Unassigned</option>
              {allFacultyMentors.map(m => (
                <option key={m.id} value={m.name}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex gap-4 items-center">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Showing {filteredStudents.length} {filteredStudents.length === 1 ? 'student' : 'students'}
          </span>
          {highRiskCount > 0 && (
            <span className="badge badge-danger ml-auto">
              {highRiskCount} High Risk
            </span>
          )}
        </div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredStudents.length === 0 ? (
            <div className="col-span-full card p-12 text-center text-slate-500">
              No students found matching your filters.
            </div>
          ) : (
            filteredStudents.map(student => {
              const cfg = RISK_CFG[student.riskStatus] || RISK_CFG.low;
              return (
                <div key={student.id} className="card p-5 hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${cfg.avatar}`} />
                  
                  <div className="flex items-start gap-3 mb-4 pl-2">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cfg.avatar} flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm`}>
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{student.name}</h3>
                      <p className="text-[10px] text-slate-500 font-medium truncate">{student.rollNo} · {student.program}</p>
                    </div>
                    <span className={`badge ${cfg.badge} scale-90 origin-top-right`}>{cfg.label}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4 pl-2">
                    <div className="bg-slate-50 dark:bg-slate-800/40 p-2 rounded-lg border border-slate-100 dark:border-slate-700/50">
                      <p className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">CGPA</p>
                      <p className={`text-sm font-bold ${student.cgpa >= 7.5 ? 'text-emerald-500' : student.cgpa >= 6 ? 'text-amber-500' : 'text-rose-500'}`}>
                        {student.cgpa}
                      </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/40 p-2 rounded-lg border border-slate-100 dark:border-slate-700/50">
                      <p className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Attendance</p>
                      <p className={`text-sm font-bold ${student.attendance >= 75 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {student.attendance}%
                      </p>
                    </div>
                  </div>

                  <div className="pl-2 border-t border-slate-100 dark:border-slate-800 pt-3 mt-3">
                    <p className="text-[10px] text-slate-400 font-semibold mb-1 uppercase">Assigned Mentor</p>
                    <div className="flex items-center gap-2">
                      <User size={12} className={student.mentor ? "text-blue-500" : "text-amber-500"} />
                      <span className={`text-xs font-semibold ${student.mentor ? "text-slate-700 dark:text-slate-300" : "text-amber-500"}`}>
                        {student.mentor || 'Unassigned'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AppLayout>
  );
}
