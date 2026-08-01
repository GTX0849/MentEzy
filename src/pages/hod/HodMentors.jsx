import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { SectionHeader } from '../../components/ui/SharedUI';
import { allFacultyMentors, allStudents } from '../../data/mockData';
import { Mail, Phone, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HodMentors() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filteredMentors = allFacultyMentors.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="page-title">Department Mentors</h1>
          <p className="page-subtitle">Detailed directory and workload overview of all faculty mentors.</p>
        </div>

        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="Search mentors by name..."
            className="input max-w-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
          {filteredMentors.map(mentor => {
            const assignedMentees = allStudents.filter(s => s.mentor === mentor.name);
            const highRisk = assignedMentees.filter(s => s.riskStatus === 'high').length;
            const avgAttendance = assignedMentees.length > 0 
              ? (assignedMentees.reduce((a, s) => a + s.attendance, 0) / assignedMentees.length).toFixed(1)
              : 0;

            return (
              <div key={mentor.id} className="card p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold text-lg">
                    {mentor.name.split(' ').map(n => n[0]).join('').replace('.', '')}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">{mentor.name}</h3>
                    <p className="text-xs text-slate-500">{mentor.dept}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-xs text-slate-600 dark:text-slate-400">
                  <p className="flex items-center gap-2"><Mail size={14} className="text-slate-400"/> {mentor.name.split(' ').pop().toLowerCase()}@techuniversity.in</p>
                  <p className="flex items-center gap-2"><Phone size={14} className="text-slate-400"/> +91 98765 00000</p>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div 
                    onClick={() => navigate(`/hod/mentees?mentor=${encodeURIComponent(mentor.name)}`)}
                    className="text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg p-1 transition-colors group"
                  >
                    <p className="text-lg font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">{assignedMentees.length}</p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold group-hover:text-blue-500 transition-colors">Mentees</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-rose-500">{highRisk}</p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">At Risk</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-emerald-500">{avgAttendance}%</p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Avg Attd</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
