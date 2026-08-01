import { useState, useRef } from 'react';
import { Wand2, Check, ArrowRight, Users, UserCheck, Shuffle, GripVertical } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { allStudents, allFacultyMentors } from '../../data/mockData';

export default function AutoAssign() {
  const unassigned = allStudents.filter(s => !s.mentor);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [assigned, setAssigned] = useState([]);
  const [facultyStats, setFacultyStats] = useState(allFacultyMentors);
  const [autoRunning, setAutoRunning] = useState(false);
  const [autoComplete, setAutoComplete] = useState(false);

  // Drag-and-Drop state
  const dragItem = useRef(null);
  const [dragTargetId, setDragTargetId] = useState(null);

  const handleDragStart = (e, studentId) => {
    dragItem.current = studentId;
  };

  const handleDragOver = (e, mentorId) => {
    e.preventDefault();
    if (dragTargetId !== mentorId) {
      setDragTargetId(mentorId);
    }
  };

  const handleDragLeave = (e, mentorId) => {
    e.preventDefault();
    if (dragTargetId === mentorId) {
      setDragTargetId(null);
    }
  };

  const handleDrop = (e, mentorId) => {
    e.preventDefault();
    setDragTargetId(null);
    const studentId = dragItem.current;
    
    if (!studentId) return;

    setFacultyStats(prev => prev.map(f => {
      if (f.id === mentorId) {
        return { ...f, assigned: f.assigned + 1, available: f.available - 1 };
      }
      return f;
    }));
    
    setAssigned(prev => [...prev, studentId]);
    
    // If they were selected via checkbox, remove them
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(prev => prev.filter(id => id !== studentId));
    }
    dragItem.current = null;
  };

  const toggleStudent = id => {
    setSelectedStudents(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleAssign = () => {
    if (!selectedFaculty || selectedStudents.length === 0) return;
    
    setFacultyStats(prev => prev.map(f => {
      if (f.id === selectedFaculty) {
        return { ...f, assigned: f.assigned + selectedStudents.length, available: f.available - selectedStudents.length };
      }
      return f;
    }));
    
    setAssigned(prev => [...prev, ...selectedStudents]);
    setSelectedStudents([]);
    setSelectedFaculty('');
  };

  const remainingUnassigned = unassigned.filter(s => !assigned.includes(s.id));

  const handleAutoDistribute = () => {
    setAutoRunning(true);
    setTimeout(() => {
      setAutoRunning(false);
      
      let currentStats = [...facultyStats.map(f => ({...f}))];
      const newAssigned = [];
      
      remainingUnassigned.forEach(student => {
        currentStats.sort((a, b) => b.available - a.available);
        if (currentStats[0].available > 0) {
          currentStats[0].assigned += 1;
          currentStats[0].available -= 1;
          newAssigned.push(student.id);
        }
      });
      
      setFacultyStats(currentStats);
      setAssigned(prev => [...prev, ...newAssigned]);
      
      setAutoComplete(true);
      setTimeout(() => setAutoComplete(false), 3000);
    }, 2000);
  };

  return (
    <AppLayout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Auto-Assign Tool</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Map unassigned students to faculty mentors</p>
          </div>
          <button
            onClick={handleAutoDistribute}
            disabled={autoRunning || remainingUnassigned.length === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              autoComplete
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg shadow-purple-500/20'
            } disabled:opacity-50`}
          >
            {autoRunning ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Distributing...
              </>
            ) : autoComplete ? (
              <><Check size={16} /> All Assigned!</>
            ) : (
              <><Wand2 size={16} /> Auto-Distribute</>
            )}
          </button>
        </div>

        {/* Info Bar */}
        <div className="grid grid-cols-3 gap-4">
          <div className="card p-4 text-center">
            <p className="text-2xl font-black text-amber-500">{remainingUnassigned.length}</p>
            <p className="text-xs text-slate-400 mt-0.5">Unassigned Students</p>
          </div>
          <div className="card p-4 text-center">
            <p className="text-2xl font-black text-blue-500">{allFacultyMentors.length}</p>
            <p className="text-xs text-slate-400 mt-0.5">Available Faculty</p>
          </div>
          <div className="card p-4 text-center">
            <p className="text-2xl font-black text-emerald-500">{assigned.length}</p>
            <p className="text-xs text-slate-400 mt-0.5">Assigned This Session</p>
          </div>
        </div>

        {/* Dual List */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-start">
          {/* Left: Unassigned Students */}
          <div className="lg:col-span-5 card p-4">
            <div className="flex items-center gap-2 mb-4">
              <Users size={16} className="text-amber-500" />
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">Unassigned Students</h3>
              <span className="badge-warning ml-auto">{remainingUnassigned.length}</span>
            </div>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {remainingUnassigned.length === 0 ? (
                <div className="text-center py-8">
                  <Check size={24} className="text-emerald-500 mx-auto mb-2" />
                  <p className="text-sm text-slate-400">All students assigned!</p>
                </div>
              ) : remainingUnassigned.map(s => (
                <label
                  key={s.id}
                  draggable="true"
                  onDragStart={(e) => handleDragStart(e, s.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer hover:cursor-grab active:cursor-grabbing transition-all duration-150 ${
                    selectedStudents.includes(s.id)
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-slate-100 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <GripVertical size={14} className="text-slate-300 flex-shrink-0 cursor-grab active:cursor-grabbing" />
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(s.id)}
                    onChange={() => toggleStudent(s.id)}
                    className="accent-blue-600"
                  />
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                    {s.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{s.name}</p>
                    <p className="text-[10px] text-slate-400">{s.program} · CGPA {s.cgpa}</p>
                  </div>
                  <span className={`text-xs font-bold ${s.attendance >= 75 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {s.attendance}%
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Center: Action Arrow */}
          <div className="lg:col-span-1 flex flex-col items-center justify-center gap-3 py-8">
            <div className="text-slate-300 dark:text-slate-600">
              <ArrowRight size={24} />
            </div>
            <button
              onClick={handleAssign}
              disabled={!selectedFaculty || selectedStudents.length === 0}
              className="btn-primary text-xs px-3 py-2 disabled:opacity-40 flex-col h-auto text-center"
            >
              <UserCheck size={16} className="mb-1" />
              Assign
            </button>
          </div>

          {/* Right: Faculty Mentors */}
          <div className="lg:col-span-5 card p-4">
            <div className="flex items-center gap-2 mb-4">
              <UserCheck size={16} className="text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">Faculty Mentors</h3>
            </div>
            <div className="space-y-2">
              {facultyStats.map(f => (
                <label
                  key={f.id}
                  onDragOver={(e) => handleDragOver(e, f.id)}
                  onDragLeave={(e) => handleDragLeave(e, f.id)}
                  onDrop={(e) => handleDrop(e, f.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-150 relative overflow-hidden ${
                    dragTargetId === f.id
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 ring-2 ring-purple-500/50 scale-[1.02]'
                      : selectedFaculty === f.id
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                      : 'border-slate-100 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {dragTargetId === f.id && (
                    <div className="absolute inset-0 bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center pointer-events-none z-10">
                      <span className="text-purple-600 dark:text-purple-300 font-bold text-xs px-3 py-1 bg-white/80 dark:bg-slate-900/80 rounded-full shadow-sm">
                        Drop to Assign
                      </span>
                    </div>
                  )}
                  <input
                    type="radio"
                    name="faculty"
                    checked={selectedFaculty === f.id}
                    onChange={() => setSelectedFaculty(f.id)}
                    className="accent-emerald-600"
                  />
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                    {f.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{f.name}</p>
                    <p className="text-[10px] text-slate-400">{f.assigned}/{f.max} assigned</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-emerald-500">{f.available}</p>
                    <p className="text-[9px] text-slate-400">available</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
