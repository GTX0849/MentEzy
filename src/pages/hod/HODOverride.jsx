import { useState } from 'react';
import { Eye, EyeOff, Shield, ChevronDown } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { assignedMentees } from '../../data/mockData';
import { ProgressBar } from '../../components/ui/SharedUI';
import { BookOpen, Calendar, CheckSquare } from 'lucide-react';
import { menteeProfile, menteeMeetings, menteeTasks } from '../../data/mockData';

function ReadOnlyBadge() {
  return (
    <div className="flex items-center gap-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold px-3 py-1.5 rounded-lg">
      <EyeOff size={12} />
      Read-Only Override
    </div>
  );
}

export default function HODOverride() {
  const [selectedMentee, setSelectedMentee] = useState(assignedMentees[0]);

  return (
    <AppLayout>
      <div className="space-y-5">
        {/* Override Banner */}
        <div className="card p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-amber-500" />
            <div>
              <p className="text-sm font-bold text-amber-800 dark:text-amber-300">HOD Override Mode</p>
              <p className="text-xs text-amber-600 dark:text-amber-400">You are viewing this student's Mentor view in read-only mode</p>
            </div>
          </div>
          <ReadOnlyBadge />
        </div>

        {/* Student Selector */}
        <div className="card p-4 flex items-center gap-4">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex-shrink-0">Viewing:</p>
          <select
            onChange={e => setSelectedMentee(assignedMentees.find(m => m.id === e.target.value))}
            className="input-field max-w-xs"
          >
            {assignedMentees.map(m => <option key={m.id} value={m.id}>{m.name} — {m.program}</option>)}
          </select>
        </div>

        {/* Mentor View Content (Read-Only) */}
        <div className="relative">
          {/* Overlay to prevent interaction */}
          <div className="absolute inset-0 z-10 bg-transparent cursor-not-allowed" style={{ pointerEvents: 'none' }} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 opacity-90">
            {/* Student Profile */}
            <div className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                  {selectedMentee.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">{selectedMentee.name}</h2>
                  <p className="text-xs text-slate-400">{selectedMentee.program}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-xs text-slate-500">Attendance</span>
                  <span className={`text-sm font-bold ${selectedMentee.attendance >= 85 ? 'text-emerald-500' : 'text-rose-500'}`}>{selectedMentee.attendance}%</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-xs text-slate-500">CGPA</span>
                  <span className="text-sm font-bold text-blue-500">{selectedMentee.cgpa}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-slate-500">Last Meeting</span>
                  <span className="text-xs text-slate-600 dark:text-slate-300">{selectedMentee.lastMeeting}</span>
                </div>
              </div>
            </div>

            {/* Attendance */}
            <div className="card p-5">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                <BookOpen size={14} className="text-blue-500" />
                Course Attendance
              </h3>
              <div className="space-y-3">
                {menteeProfile.attendance.map(a => (
                  <div key={a.code}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500 truncate flex-1 mr-2">{a.code}</span>
                      <span className={`font-bold ${a.percent >= 90 ? 'text-emerald-500' : 'text-amber-500'}`}>{a.percent}%</span>
                    </div>
                    <ProgressBar percent={a.percent} color={a.percent >= 90 ? 'bg-emerald-500' : 'bg-amber-500'} />
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Meeting */}
            <div className="card p-5">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Calendar size={14} className="text-emerald-500" />
                Recent Meeting Notes
              </h3>
              {menteeMeetings.filter(m => m.completionNotes).slice(0, 1).map(m => (
                <div key={m.id} className="space-y-3">
                  <div className="bg-slate-50 dark:bg-slate-800/30 rounded-lg p-3">
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{m.topic}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{m.date} at {m.time}</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">"{m.completionNotes}"</p>
                </div>
              ))}
              <div className="mt-4">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <CheckSquare size={11} /> Active Tasks
                </h4>
                {menteeTasks.slice(0, 2).map(t => (
                  <div key={t.id} className="flex items-center gap-2 py-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <span className={`w-1.5 h-1.5 rounded-full ${t.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {t.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
