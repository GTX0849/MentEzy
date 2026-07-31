import { useState } from 'react';
import {
  Plus, Calendar, Clock, Video, MapPin, CheckCircle2,
  AlertCircle, FileText, X, ChevronDown
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { mentorMeetings, assignedMentees } from '../../data/mockData';

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="icon-btn"><X size={16} /></button>
        </div>
        {children}
      </div>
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
  };

  const handleComplete = () => {
    if (!notes.trim()) { setNotesError('Meeting notes are required to mark a session as complete.'); return; }
    setMeetings(prev =>
      prev.map(m =>
        m.id === completeModal.meetingId ? { ...m, status: 'completed', completionNotes: notes.trim() } : m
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
      <Modal open={scheduleModal} onClose={() => setScheduleModal(false)} title="Schedule New Meeting">
        <div className="modal-body">
          <div>
            <label className="input-label">Student</label>
            <select className="input" value={form.menteeId} onChange={e => setForm(f => ({...f, menteeId: e.target.value}))}>
              <option value="">Select student...</option>
              {assignedMentees.map(m => <option key={m.id} value={m.id}>{m.name} — {m.program}</option>)}
            </select>
          </div>
          <div>
            <label className="input-label">Meeting Topic / Agenda</label>
            <input className="input" placeholder="e.g. Mid-term Review & Goal Setting" value={form.topic} onChange={e => setForm(f => ({...f, topic: e.target.value}))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="input-label">Date</label>
              <input type="date" className="input" value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))} />
            </div>
            <div>
              <label className="input-label">Time</label>
              <input type="time" className="input" value={form.time} onChange={e => setForm(f => ({...f, time: e.target.value}))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="input-label">Duration</label>
              <select className="input" value={form.duration} onChange={e => setForm(f => ({...f, duration: e.target.value}))}>
                <option>30 min</option><option>45 min</option><option>60 min</option>
              </select>
            </div>
            <div>
              <label className="input-label">Mode</label>
              <select className="input" value={form.mode} onChange={e => setForm(f => ({...f, mode: e.target.value}))}>
                <option>Online</option><option>In-Person</option>
              </select>
            </div>
          </div>
          {form.mode === 'Online' && (
            <div>
              <label className="input-label">Meeting Link</label>
              <input className="input" placeholder="https://meet.google.com/..." value={form.link} onChange={e => setForm(f => ({...f, link: e.target.value}))} />
            </div>
          )}
          {form.mode === 'In-Person' && (
            <div>
              <label className="input-label">Venue</label>
              <input className="input" placeholder="e.g. Block 2, Room 405" value={form.venue} onChange={e => setForm(f => ({...f, venue: e.target.value}))} />
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button onClick={() => setScheduleModal(false)} className="btn btn-secondary btn-md flex-1 justify-center">Cancel</button>
          <button onClick={handleSchedule} className="btn btn-primary btn-md flex-1 justify-center"><Calendar size={14} /> Schedule</button>
        </div>
      </Modal>

      {/* Complete Modal */}
      <Modal open={completeModal.open} onClose={() => setCompleteModal({ open: false, meetingId: null })} title="Mark Meeting as Complete">
        <div className="modal-body">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/30 rounded-xl p-3 flex items-start gap-2">
            <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-700 dark:text-emerald-300">
              Please provide your meeting notes before marking this session as complete. Notes are visible to the student.
            </p>
          </div>
          <div>
            <label className="input-label">Meeting Notes <span className="text-rose-500">*</span></label>
            <textarea
              value={notes}
              onChange={e => { setNotes(e.target.value); setNotesError(''); }}
              className="textarea min-h-[120px]"
              placeholder="Summarize what was discussed, action items assigned, and any follow-ups..."
            />
            {notesError && <p className="text-xs text-rose-500 mt-1.5">{notesError}</p>}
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
