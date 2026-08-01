import { useState } from 'react';
import {
  Plus, Calendar, Clock, Video, MapPin, CheckCircle2,
  AlertCircle, FileText, X, ChevronDown, Bold, Italic, Underline, List, Link,
  Sparkles, BookOpen, Users
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { mentorMeetings, assignedMentees, aiSuggestionsPerMentee } from '../../data/mockData';

function AIAgendaCard({ agenda, onSelect }) {
  const PRIORITY_CFG = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-slate' };
  return (
    <div
      onClick={() => onSelect(agenda)}
      className="ai-suggestion-card group select-none cursor-pointer border border-transparent hover:border-purple-300 dark:hover:border-purple-500/50"
    >
      <div className="flex items-start gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <Sparkles size={11} className="text-purple-500 flex-shrink-0" />
            <span className={`badge ${PRIORITY_CFG[agenda.priority]} text-[10px] py-0`}>{agenda.priority}</span>
          </div>
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-snug">{agenda.title}</h4>
        </div>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-2 pl-4">{agenda.description}</p>
      <div className="pl-4">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5 flex items-center gap-1"><BookOpen size={9} /> {agenda.subject}</p>
        <p className="text-[10px] text-purple-500 italic">{agenda.reason}</p>
      </div>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="text-[9px] text-purple-600 font-semibold bg-purple-100 dark:bg-purple-900/30 px-1.5 py-0.5 rounded border border-purple-200 dark:border-purple-800">Use Agenda</div>
      </div>
    </div>
  );
}

function Modal({ open, onClose, title, children, className = "" }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal-box ${className}`}>
        <div className="modal-header">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="icon-btn"><X size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EditorTextarea({ label, value, onChange, placeholder, error }) {
  return (
    <div className="h-full flex flex-col">
      <label className="input-label mb-1.5">{label} <span className="text-rose-500">*</span></label>
      <div className={`flex-1 flex flex-col border ${error ? 'border-rose-300 dark:border-rose-500/50' : 'border-slate-300 dark:border-slate-700'} rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-shadow bg-white dark:bg-[#111827]`}>
        <div className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 p-1.5 flex gap-1">
          <button type="button" className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors"><Bold size={13}/></button>
          <button type="button" className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors"><Italic size={13}/></button>
          <button type="button" className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors"><Underline size={13}/></button>
          <div className="w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
          <button type="button" className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors"><List size={13}/></button>
          <button type="button" className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-500 dark:text-slate-400 transition-colors"><Link size={13}/></button>
        </div>
        <textarea
          value={value}
          onChange={onChange}
          className="flex-1 w-full bg-transparent p-3 text-sm text-slate-700 dark:text-slate-300 min-h-[160px] outline-none resize-none"
          placeholder={placeholder}
        />
      </div>
      {error && <p className="text-xs text-rose-500 mt-1.5">{error}</p>}
    </div>
  );
}

function MeetingCard({ meeting, onMarkComplete, onCancel }) {
  const STATUS_CFG = {
    pending_acceptance: { badge: 'badge-warning', label: 'Awaiting Mentee' },
    upcoming:           { badge: 'badge-success', label: 'Confirmed' },
    completed:          { badge: 'badge-slate',   label: 'Completed' },
    declined:           { badge: 'badge-danger',  label: 'Declined' },
  };
  const cfg = STATUS_CFG[meeting.status] || STATUS_CFG.upcoming;

  return (
    <div className="card p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 mr-3">
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
              {meeting.mentee.split(' ').map(n => n[0]).join('')}
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{meeting.mentee}</span>
          </div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1.5">{meeting.topic}</h3>
        </div>
        <span className={`badge ${cfg.badge} flex-shrink-0`}>{cfg.label}</span>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Calendar size={11} className="text-blue-500" /> {meeting.date}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Clock size={11} className="text-emerald-500" /> {meeting.time} · {meeting.duration}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 col-span-2">
          {meeting.mode === 'Online'
            ? <Video size={11} className="text-indigo-500" />
            : <MapPin size={11} className="text-amber-500" />
          }
          {meeting.mode} {meeting.mode === 'In-Person' && meeting.venue && `— ${meeting.venue}`}
        </div>
      </div>

      {/* Completion notes */}
      {meeting.completionNotes && (
        <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 mb-3 border border-gray-100 dark:border-slate-700">
          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1"><FileText size={10} /> Meeting Notes</p>
          <p className="text-xs text-slate-600 dark:text-slate-300 italic">"{meeting.completionNotes}"</p>
        </div>
      )}

      {/* Actions */}
      {meeting.status === 'upcoming' && (
        <div className="flex gap-2">
          <button onClick={() => onCancel(meeting.id)} className="btn btn-secondary btn-sm flex-1 justify-center text-rose-500">
            Cancel
          </button>
          <button onClick={() => onMarkComplete(meeting.id)} className="btn btn-success btn-sm flex-1 justify-center">
            <CheckCircle2 size={13} /> Mark Complete
          </button>
        </div>
      )}
      {meeting.status === 'pending_acceptance' && (
        <p className="text-xs text-center text-amber-500 font-medium flex items-center justify-center gap-1.5">
          <AlertCircle size={12} /> Waiting for mentee to accept
        </p>
      )}
    </div>
  );
}

export default function MeetingManagement() {
  const [meetings, setMeetings] = useState(mentorMeetings);
  const [activeTab, setActiveTab] = useState('pending_acceptance');
  const [scheduleModal, setScheduleModal] = useState(false);
  const [completeModal, setCompleteModal] = useState({ open: false, meetingId: null });
  const [notes, setNotes] = useState('');
  const [notesError, setNotesError] = useState('');
  const [menteeNotes, setMenteeNotes] = useState('');
  const [menteeNotesError, setMenteeNotesError] = useState('');

  // Form state
  const [form, setForm] = useState({ menteeId: '', topic: '', date: '', time: '', duration: '45 min', mode: 'Online', link: '', venue: '' });

  const handleSchedule = () => {
    if (!form.menteeId || !form.topic || !form.date || !form.time) return;
    const mentee = assignedMentees.find(m => m.id === form.menteeId);
    const newMeeting = {
      id: `MM${Date.now()}`,
      menteeId: form.menteeId,
      mentee: mentee?.name || '',
      menteeProg: mentee?.program || '',
      date: form.date, time: form.time, duration: form.duration,
      topic: form.topic, mode: form.mode, link: form.link, venue: form.venue,
      status: 'pending_acceptance', menteeResponse: null, completionNotes: null,
    };
    setMeetings(prev => [newMeeting, ...prev]);
    setScheduleModal(false);
    setForm({ menteeId: '', topic: '', date: '', time: '', duration: '45 min', mode: 'Online', link: '', venue: '' });
  };

  const openCompleteModal = (id) => {
    setCompleteModal({ open: true, meetingId: id });
    setNotes('');
    setNotesError('');
    setMenteeNotes('');
    setMenteeNotesError('');
  };

  const handleComplete = () => {
    let hasError = false;
    if (!notes.trim()) { setNotesError('Meeting notes are required.'); hasError = true; }
    if (!menteeNotes.trim()) { setMenteeNotesError('Note for Mentee is required.'); hasError = true; }
    if (hasError) return;

    setMeetings(prev =>
      prev.map(m =>
        m.id === completeModal.meetingId ? { ...m, status: 'completed', completionNotes: notes.trim(), menteeNotes: menteeNotes.trim() } : m
      )
    );
    setCompleteModal({ open: false, meetingId: null });
  };

  const handleCancel = (id) => {
    setMeetings(prev => prev.filter(m => m.id !== id));
  };

  const TABS = [
    { id: 'pending_acceptance', label: 'Pending',   },
    { id: 'upcoming',           label: 'Upcoming',  },
    { id: 'completed',          label: 'History',   },
  ];

  const grouped = {
    pending_acceptance: meetings.filter(m => m.status === 'pending_acceptance'),
    upcoming:           meetings.filter(m => m.status === 'upcoming'),
    completed:          meetings.filter(m => m.status === 'completed' || m.status === 'declined'),
  };

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="page-title">Meetings</h1>
            <p className="page-subtitle">{grouped.pending_acceptance.length} pending · {grouped.upcoming.length} confirmed</p>
          </div>
          <button onClick={() => setScheduleModal(true)} className="btn btn-primary btn-md">
            <Plus size={15} /> Schedule Meeting
          </button>
        </div>

        {/* Tabs */}
        <div className="tab-bar">
          {TABS.map(({ id, label }) => (
            <button key={id} onClick={() => setActiveTab(id)} className={activeTab === id ? 'tab-active' : 'tab-inactive'}>
              {label}
              {grouped[id]?.length > 0 && (
                <span className={`ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  activeTab === id ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                }`}>{grouped[id].length}</span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-fade-in">
          {(grouped[activeTab] || []).map(m => (
            <MeetingCard key={m.id} meeting={m} onMarkComplete={openCompleteModal} onCancel={handleCancel} />
          ))}
          {(grouped[activeTab] || []).length === 0 && (
            <div className="col-span-full card p-12 text-center">
              <Calendar size={32} className="text-slate-200 dark:text-slate-700 mx-auto mb-3" />
              <p className="text-slate-400 font-medium">No meetings in this category</p>
            </div>
          )}
        </div>
      </div>

      {/* Schedule Modal */}
      <Modal open={scheduleModal} onClose={() => setScheduleModal(false)} title="Schedule New Meeting" className="!max-w-4xl p-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side: Detail Collection */}
          <div className="flex flex-col border-r border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#1c2230]">
            <div className="modal-body p-6 space-y-5">
              <div>
                <label className="input-label mb-1.5 flex items-center gap-1.5"><Users size={14} className="text-slate-400"/> Student</label>
                <select className="input" value={form.menteeId} onChange={e => setForm(f => ({...f, menteeId: e.target.value}))}>
                  <option value="">Select student...</option>
                  {assignedMentees.map(m => <option key={m.id} value={m.id}>{m.name} — {m.program}</option>)}
                </select>
              </div>
              
              <div>
                <label className="input-label mb-1.5 flex items-center gap-1.5"><FileText size={14} className="text-slate-400"/> Meeting Topic / Agenda</label>
                <input className="input" placeholder="e.g. Mid-term Review & Goal Setting" value={form.topic} onChange={e => setForm(f => ({...f, topic: e.target.value}))} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label mb-1.5 flex items-center gap-1.5"><Calendar size={14} className="text-slate-400"/> Date</label>
                  <input type="date" className="input" value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))} />
                </div>
                <div>
                  <label className="input-label mb-1.5 flex items-center gap-1.5"><Clock size={14} className="text-slate-400"/> Time</label>
                  <input type="time" className="input" value={form.time} onChange={e => setForm(f => ({...f, time: e.target.value}))} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label mb-1.5 flex items-center gap-1.5"><Clock size={14} className="text-slate-400"/> Duration</label>
                  <select className="input" value={form.duration} onChange={e => setForm(f => ({...f, duration: e.target.value}))}>
                    <option>30 min</option><option>45 min</option><option>60 min</option>
                  </select>
                </div>
                <div>
                  <label className="input-label mb-1.5 flex items-center gap-1.5"><Video size={14} className="text-slate-400"/> Mode</label>
                  <select className="input" value={form.mode} onChange={e => setForm(f => ({...f, mode: e.target.value}))}>
                    <option>Online</option><option>In-Person</option>
                  </select>
                </div>
              </div>
              
              {form.mode === 'Online' && (
                <div className="animate-fade-in">
                  <label className="input-label mb-1.5 flex items-center gap-1.5"><Link size={14} className="text-slate-400"/> Meeting Link</label>
                  <input className="input" placeholder="https://meet.google.com/..." value={form.link} onChange={e => setForm(f => ({...f, link: e.target.value}))} />
                </div>
              )}
              
              {form.mode === 'In-Person' && (
                <div className="animate-fade-in">
                  <label className="input-label mb-1.5 flex items-center gap-1.5"><MapPin size={14} className="text-slate-400"/> Venue</label>
                  <input className="input" placeholder="e.g. Block 2, Room 405" value={form.venue} onChange={e => setForm(f => ({...f, venue: e.target.value}))} />
                </div>
              )}
            </div>
            
            <div className="modal-footer p-5 border-t border-slate-200 dark:border-slate-700/50 mt-auto bg-slate-50 dark:bg-slate-800/20">
              <button onClick={() => setScheduleModal(false)} className="btn btn-secondary btn-md flex-1 justify-center">Cancel</button>
              <button onClick={handleSchedule} className="btn btn-primary btn-md flex-1 justify-center"><Calendar size={14} /> Schedule Meeting</button>
            </div>
          </div>

          {/* Right Side: AI Suggested Meeting Agenda */}
          <div className="bg-slate-50/50 dark:bg-[#151b2b] p-5 flex flex-col h-full overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-purple-500" />
              <h3 className="text-sm font-bold text-purple-600 dark:text-purple-400">AI Suggested Agendas</h3>
            </div>
            
            {!(assignedMentees.find(m => m.id === form.menteeId)) ? (
              <div className="card-inset border border-purple-200 dark:border-purple-800/30 rounded-2xl p-5 text-center mt-8">
                <Sparkles size={24} className="text-purple-300 dark:text-purple-700 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Select a student to see personalized AI meeting agendas.</p>
              </div>
            ) : !(aiSuggestionsPerMentee[form.menteeId] && aiSuggestionsPerMentee[form.menteeId].length > 0) ? (
              <div className="card-inset border border-purple-200 dark:border-purple-800/30 rounded-2xl p-5 text-center mt-8">
                <CheckCircle2 size={24} className="text-emerald-400 mx-auto mb-2" />
                <p className="text-xs text-slate-400">No specific agendas suggested for {(assignedMentees.find(m => m.id === form.menteeId))?.name} at this time.</p>
              </div>
            ) : (
              <>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 leading-relaxed">
                  These agendas are personalized for <span className="font-semibold text-purple-500">{(assignedMentees.find(m => m.id === form.menteeId))?.name}</span> based on their academic progress. Click to apply.
                </p>
                <div className="flex flex-col gap-3">
                  {aiSuggestionsPerMentee[form.menteeId].map(agenda => (
                    <AIAgendaCard 
                      key={agenda.id} 
                      agenda={{...agenda, title: `Meeting: ${agenda.title}`}} 
                      onSelect={(ag) => setForm(f => ({ ...f, topic: ag.title + ': ' + ag.description }))} 
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </Modal>

      {/* Complete Modal */}
      <Modal open={completeModal.open} onClose={() => setCompleteModal({ open: false, meetingId: null })} title="Mark Meeting as Complete" className="!max-w-4xl">
        <div className="modal-body">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/30 rounded-xl p-3 flex items-start gap-2 mb-4">
            <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-700 dark:text-emerald-300">
              Please provide your internal meeting notes and a specific note for the mentee before marking this session as complete.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            <EditorTextarea
              label="Meeting Notes (Internal)"
              value={notes}
              onChange={e => { setNotes(e.target.value); setNotesError(''); }}
              placeholder="Summarize what was discussed, internal action items..."
              error={notesError}
            />
            <EditorTextarea
              label="Note for Mentee"
              value={menteeNotes}
              onChange={e => { setMenteeNotes(e.target.value); setMenteeNotesError(''); }}
              placeholder="Specific feedback, tasks, and follow-ups visible to the student..."
              error={menteeNotesError}
            />
          </div>
        </div>
        <div className="modal-footer">
          <button onClick={() => setCompleteModal({ open: false, meetingId: null })} className="btn btn-secondary btn-md flex-1 justify-center">Cancel</button>
          <button onClick={handleComplete} className="btn btn-success btn-md flex-1 justify-center"><CheckCircle2 size={14} /> Complete</button>
        </div>
      </Modal>
    </AppLayout>
  );
}
