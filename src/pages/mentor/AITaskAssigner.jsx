import { useState, useRef } from 'react';
import {
  Plus, Sparkles, GripVertical, X, ChevronRight,
  Search, CheckCircle2, Calendar, BookOpen, AlertTriangle
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { assignedMentees, aiSuggestionsPerMentee, mentorAssignedTasks } from '../../data/mockData';

const RISK_CFG = {
  high:   { badge: 'badge-danger',  avatar: 'from-rose-500 to-pink-600' },
  medium: { badge: 'badge-warning', avatar: 'from-amber-500 to-orange-500' },
  low:    { badge: 'badge-success', avatar: 'from-blue-500 to-indigo-600' },
};

const PRIORITY_OPTS = ['high', 'medium', 'low'];
const PRIORITY_CFG = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-slate' };

const EMPTY_FORM = { title: '', description: '', subject: '', dueDate: '', priority: 'medium' };

function AISuggestionCard({ suggestion, onDragStart }) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(suggestion)}
      className="ai-suggestion-card group select-none"
    >
      <div className="flex items-start gap-2 mb-2">
        <GripVertical size={14} className="text-purple-400 flex-shrink-0 mt-0.5 opacity-60 group-hover:opacity-100" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <Sparkles size={11} className="text-purple-500 flex-shrink-0" />
            <span className={`badge badge-purple text-[10px] py-0`}>{suggestion.priority}</span>
          </div>
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-snug">{suggestion.title}</h4>
        </div>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-2 pl-4">{suggestion.description}</p>
      <div className="pl-4">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5 flex items-center gap-1"><BookOpen size={9} /> {suggestion.subject}</p>
        <p className="text-[10px] text-purple-500 italic">{suggestion.reason}</p>
      </div>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="text-[9px] text-purple-400 font-semibold bg-purple-100 dark:bg-purple-900/30 px-1.5 py-0.5 rounded">Drag to assign</div>
      </div>
    </div>
  );
}

function AssignedTaskRow({ task, onRemove }) {
  return (
    <div className="flex items-center gap-3 p-3 card-inset rounded-xl">
      <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{task.title}</p>
        <p className="text-[10px] text-slate-400">{task.subject} · Due {task.dueDate}</p>
      </div>
      <span className={`badge ${PRIORITY_CFG[task.priority]}`}>{task.priority}</span>
      <button onClick={() => onRemove(task.id)} className="text-slate-400 hover:text-rose-500 transition-colors ml-1">
        <X size={13} />
      </button>
    </div>
  );
}

export default function TaskAssignment() {
  const [selectedMentee, setSelectedMentee] = useState(null);
  const [tasks, setTasks] = useState(mentorAssignedTasks);
  const [form, setForm] = useState(EMPTY_FORM);
  const [dropActive, setDropActive] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [search, setSearch] = useState('');
  const dragItem = useRef(null);

  const handleDragStart = (suggestion) => {
    dragItem.current = suggestion;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDropActive(false);
    if (dragItem.current) {
      setForm({
        title: dragItem.current.title,
        description: dragItem.current.description,
        subject: dragItem.current.subject,
        priority: dragItem.current.priority,
        dueDate: form.dueDate,
      });
      dragItem.current = null;
    }
  };

  const handleAssign = () => {
    if (!selectedMentee || !form.title || !form.dueDate) return;
    const newTask = {
      id: `TN${Date.now()}`,
      title: form.title,
      subject: form.subject,
      description: form.description,
      dueDate: form.dueDate,
      priority: form.priority,
      status: 'pending',
      assignedOn: new Date().toISOString().slice(0, 10),
    };
    setTasks(prev => ({
      ...prev,
      [selectedMentee.id]: [newTask, ...(prev[selectedMentee.id] || [])],
    }));
    setForm(EMPTY_FORM);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  const removeTask = (taskId) => {
    if (!selectedMentee) return;
    setTasks(prev => ({
      ...prev,
      [selectedMentee.id]: prev[selectedMentee.id].filter(t => t.id !== taskId),
    }));
  };

  const aiSuggestions = selectedMentee ? (aiSuggestionsPerMentee[selectedMentee.id] || []) : [];
  const assignedList = selectedMentee ? (tasks[selectedMentee.id] || []) : [];

  const filteredMentees = assignedMentees.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-4">
        <div>
          <h1 className="page-title">Assign Tasks</h1>
          <p className="page-subtitle">Select a student, fill the task form, or drag AI suggestions to populate</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* ── LEFT: Mentee List ── */}
          <div className="lg:col-span-3 card overflow-hidden">
            <div className="p-3 border-b border-gray-100 dark:border-slate-700">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="input pl-8 py-2 text-xs"
                />
              </div>
            </div>
            <div className="overflow-y-auto max-h-[520px]">
              {filteredMentees.map(mentee => {
                const cfg = RISK_CFG[mentee.riskStatus];
                const isSelected = selectedMentee?.id === mentee.id;
                return (
                  <button
                    key={mentee.id}
                    onClick={() => { setSelectedMentee(mentee); setForm(EMPTY_FORM); }}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 text-left border-b border-gray-50 dark:border-slate-800 transition-colors ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-600/10 border-r-2 border-r-blue-500'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cfg.avatar} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                      {mentee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200'}`}>{mentee.name}</p>
                      <p className="text-[10px] text-slate-400">{mentee.program}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`badge ${cfg.badge} text-[9px] py-0`}>{mentee.riskStatus}</span>
                      {(tasks[mentee.id] || []).length > 0 && (
                        <span className="text-[9px] text-slate-400">{(tasks[mentee.id] || []).length} tasks</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── CENTER: Task Assignment Form ── */}
          <div className="lg:col-span-6 space-y-4">
            {!selectedMentee ? (
              <div className="card p-12 text-center">
                <ChevronRight size={32} className="text-slate-200 dark:text-slate-700 mx-auto mb-3 rotate-180" />
                <p className="text-slate-400 font-medium">Select a student from the left</p>
                <p className="text-sm text-slate-300 dark:text-slate-600 mt-1">Then fill the form or drag an AI suggestion to assign a task</p>
              </div>
            ) : (
              <>
                {/* Mentee header */}
                <div className="card p-4 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${RISK_CFG[selectedMentee.riskStatus]?.avatar} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                    {selectedMentee.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Assigning task to {selectedMentee.name}</p>
                    <p className="text-xs text-slate-400">{selectedMentee.program} · CGPA {selectedMentee.cgpa} · Attendance {selectedMentee.attendance}%</p>
                  </div>
                  {selectedMentee.riskStatus === 'high' && (
                    <div className="flex items-center gap-1 text-xs text-rose-500 font-semibold">
                      <AlertTriangle size={13} /> High Risk
                    </div>
                  )}
                </div>

                {/* Task Form — can be drag target */}
                <div
                  className={`card p-5 transition-all duration-200 ${dropActive ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDropActive(true); }}
                  onDragLeave={() => setDropActive(false)}
                  onDrop={handleDrop}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="section-title">New Task</h3>
                    {dropActive && (
                      <span className="text-xs text-blue-500 font-semibold animate-pulse">Drop here to populate</span>
                    )}
                    {!dropActive && (
                      <span className="text-[10px] text-slate-400">← Drag AI suggestions here</span>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="input-label">Task Title <span className="text-rose-500">*</span></label>
                      <input
                        className="input"
                        placeholder="e.g. Complete DBMS Assignment"
                        value={form.title}
                        onChange={e => setForm(f => ({...f, title: e.target.value}))}
                      />
                    </div>
                    <div>
                      <label className="input-label">Description</label>
                      <textarea
                        className="textarea"
                        placeholder="Describe what the student needs to do..."
                        value={form.description}
                        onChange={e => setForm(f => ({...f, description: e.target.value}))}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="input-label">Subject</label>
                        <input
                          className="input"
                          placeholder="e.g. Advanced Database Tech"
                          value={form.subject}
                          onChange={e => setForm(f => ({...f, subject: e.target.value}))}
                        />
                      </div>
                      <div>
                        <label className="input-label">Due Date <span className="text-rose-500">*</span></label>
                        <input
                          type="date"
                          className="input"
                          value={form.dueDate}
                          onChange={e => setForm(f => ({...f, dueDate: e.target.value}))}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="input-label">Priority</label>
                      <div className="flex gap-2">
                        {PRIORITY_OPTS.map(p => (
                          <button
                            key={p}
                            onClick={() => setForm(f => ({...f, priority: p}))}
                            className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${
                              form.priority === p
                                ? p === 'high' ? 'bg-rose-500 text-white' : p === 'medium' ? 'bg-amber-500 text-white' : 'bg-slate-400 text-white'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                    <button onClick={() => setForm(EMPTY_FORM)} className="btn btn-secondary btn-md flex-1 justify-center">
                      <X size={14} /> Clear
                    </button>
                    <button
                      onClick={handleAssign}
                      disabled={!form.title || !form.dueDate}
                      className={`btn btn-md flex-1 justify-center ${submitted ? 'btn-success' : 'btn-primary'}`}
                    >
                      {submitted ? <><CheckCircle2 size={14} /> Assigned!</> : <><Plus size={14} /> Assign Task</>}
                    </button>
                  </div>
                </div>

                {/* Already assigned tasks */}
                {assignedList.length > 0 && (
                  <div className="card p-5">
                    <h3 className="section-title mb-3">Assigned Tasks ({assignedList.length})</h3>
                    <div className="space-y-2.5">
                      {assignedList.map(task => (
                        <AssignedTaskRow key={task.id} task={task} onRemove={removeTask} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* ── RIGHT: AI Suggestions ── */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-purple-500" />
              <h3 className="section-title text-purple-600 dark:text-purple-400">AI Suggestions</h3>
            </div>
            {!selectedMentee ? (
              <div className="card-inset border border-purple-200 dark:border-purple-800/30 rounded-2xl p-5 text-center">
                <Sparkles size={24} className="text-purple-300 dark:text-purple-700 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Select a student to see personalized AI task suggestions</p>
              </div>
            ) : aiSuggestions.length === 0 ? (
              <div className="card-inset border border-purple-200 dark:border-purple-800/30 rounded-2xl p-5 text-center">
                <CheckCircle2 size={24} className="text-emerald-400 mx-auto mb-2" />
                <p className="text-xs text-slate-400">No AI suggestions at this time for {selectedMentee.name}</p>
              </div>
            ) : (
              <>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  These suggestions are personalized for <span className="font-semibold text-purple-500">{selectedMentee.name}</span> based on their attendance, grades, and profile.
                  Drag any card into the form to use it.
                </p>
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-0.5">
                  {aiSuggestions.map(s => (
                    <AISuggestionCard key={s.id} suggestion={s} onDragStart={handleDragStart} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
