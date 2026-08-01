import { useState } from 'react';
import {
  Calendar, Clock, Video, MapPin, CheckCircle2,
  XCircle, AlertCircle, ChevronRight, FileText
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { menteeMeetings } from '../../data/mockData';

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="icon-btn w-7 h-7 rounded-lg text-lg leading-none">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function MeetingCard({ meeting, onAccept, onDecline, onViewDetails }) {
  const { menteeStatus } = meeting;

  const statusCfg = {
    pending:   { badge: 'badge-warning', label: 'Awaiting Response' },
    accepted:  { badge: 'badge-success', label: 'Accepted' },
    declined:  { badge: 'badge-danger',  label: 'Declined' },
    completed: { badge: 'badge-slate',   label: 'Completed' },
  };
  const cfg = statusCfg[menteeStatus] || statusCfg.pending;

  return (
    <div className={`card p-5 hover:shadow-md transition-shadow ${menteeStatus === 'completed' ? 'opacity-80' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0 mr-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">{meeting.topic}</h3>
          <p className="text-xs text-slate-400 mt-0.5">with {meeting.mentor}</p>
        </div>
        <span className={`badge ${cfg.badge} flex-shrink-0`}>{cfg.label}</span>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Calendar size={12} className="text-blue-500 flex-shrink-0" />
          {meeting.date}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Clock size={12} className="text-emerald-500 flex-shrink-0" />
          {meeting.time} · {meeting.duration}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 col-span-2">
          {meeting.mode === 'Online'
            ? <Video size={12} className="text-indigo-500 flex-shrink-0" />
            : <MapPin size={12} className="text-amber-500 flex-shrink-0" />
          }
          {meeting.mode === 'Online' ? 'Online' : (meeting.venue || 'In-Person')}
        </div>
      </div>

      {/* Completion notes */}
      {menteeStatus === 'completed' && (
        <div className="space-y-3 mb-3">
          {meeting.menteeNotes && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3.5 border border-blue-100 dark:border-blue-800/30">
              <p className="text-[10px] font-semibold text-blue-500 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                <FileText size={10} /> Note for You
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed italic">"{meeting.menteeNotes}"</p>
            </div>
          )}
          {meeting.completionNotes && (
            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3.5 border border-gray-100 dark:border-slate-700">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                <FileText size={10} /> Meeting Summary
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">"{meeting.completionNotes}"</p>
            </div>
          )}
        </div>
      )}

      {/* Decline reason */}
      {menteeStatus === 'declined' && meeting.declineReason && (
        <div className="bg-rose-50 dark:bg-rose-900/20 rounded-xl p-3 mb-3 border border-rose-100 dark:border-rose-800/30">
          <p className="text-[10px] font-semibold text-rose-500 mb-1">Your reason for declining:</p>
          <p className="text-xs text-rose-600 dark:text-rose-400 italic">"{meeting.declineReason}"</p>
        </div>
      )}

      {/* Actions */}
      {menteeStatus === 'pending' && (
        <div className="flex gap-2">
          <button onClick={() => onDecline(meeting.id)} className="btn btn-secondary btn-sm flex-1 justify-center text-rose-500 hover:text-rose-600">
            <XCircle size={14} /> Decline
          </button>
          <button onClick={() => onAccept(meeting.id)} className="btn btn-success btn-sm flex-1 justify-center">
            <CheckCircle2 size={14} /> Accept
          </button>
        </div>
      )}

      {menteeStatus === 'accepted' && (
        <button onClick={() => onViewDetails(meeting)} className="btn btn-primary btn-sm w-full justify-center">
          {meeting.mode === 'Online' ? <Video size={14} /> : <MapPin size={14} />} 
          {meeting.mode === 'Online' ? 'Join / View Details' : 'View Details'}
        </button>
      )}
    </div>
  );
}

export default function MenteeMeeting() {
  const [meetings, setMeetings] = useState(menteeMeetings);
  const [activeTab, setActiveTab] = useState('pending');
  const [declineModal, setDeclineModal] = useState({ open: false, meetingId: null });
  const [detailsModal, setDetailsModal] = useState({ open: false, meeting: null });
  const [declineReason, setDeclineReason] = useState('');
  const [declineError, setDeclineError] = useState('');

  const handleAccept = (id) => {
    setMeetings(prev =>
      prev.map(m => m.id === id ? { ...m, menteeStatus: 'accepted' } : m)
    );
  };

  const openDecline = (id) => {
    setDeclineModal({ open: true, meetingId: id });
    setDeclineReason('');
    setDeclineError('');
  };

  const handleDeclineSubmit = () => {
    if (!declineReason.trim()) {
      setDeclineError('A reason is required to decline a meeting.');
      return;
    }
    setMeetings(prev =>
      prev.map(m =>
        m.id === declineModal.meetingId
          ? { ...m, menteeStatus: 'declined', declineReason: declineReason.trim() }
          : m
      )
    );
    setDeclineModal({ open: false, meetingId: null });
  };

  const TABS = [
    { id: 'pending',  label: 'Pending',  icon: AlertCircle },
    { id: 'accepted', label: 'Upcoming', icon: CheckCircle2 },
    { id: 'completed',label: 'History',  icon: FileText },
  ];

  const grouped = {
    pending:   meetings.filter(m => m.menteeStatus === 'pending'),
    accepted:  meetings.filter(m => m.menteeStatus === 'accepted'),
    completed: meetings.filter(m => m.menteeStatus === 'completed' || m.menteeStatus === 'declined'),
  };

  return (
    <AppLayout>
      <div className="space-y-5">
        <div>
          <h1 className="page-title">Meetings</h1>
          <p className="page-subtitle mt-0.5">
            {grouped.pending.length > 0 && (
              <span className="text-amber-500 font-semibold">{grouped.pending.length} awaiting your response · </span>
            )}
            {grouped.accepted.length} upcoming · {grouped.completed.length} past
          </p>
        </div>

        {/* Tabs */}
        <div className="tab-bar">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} className={activeTab === id ? 'tab-active' : 'tab-inactive'}>
              <span className="flex items-center gap-2">
                <Icon size={13} />
                {label}
                {grouped[id]?.length > 0 && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    activeTab === id ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                  }`}>
                    {grouped[id].length}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Meeting cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
          {(grouped[activeTab] || []).map(meeting => (
            <MeetingCard
              key={meeting.id}
              meeting={meeting}
              onAccept={handleAccept}
              onDecline={openDecline}
              onViewDetails={(m) => setDetailsModal({ open: true, meeting: m })}
            />
          ))}
          {(grouped[activeTab] || []).length === 0 && (
            <div className="col-span-full card p-12 text-center">
              <Calendar size={36} className="text-slate-200 dark:text-slate-700 mx-auto mb-3" />
              <p className="font-semibold text-slate-500 dark:text-slate-400">
                {activeTab === 'pending' ? "You're all caught up! No pending responses." : `No ${activeTab} meetings.`}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Decline Modal */}
      <Modal open={declineModal.open} onClose={() => setDeclineModal({ open: false, meetingId: null })} title="Decline Meeting Request">
        <div className="modal-body">
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-xl p-3 flex items-start gap-2">
            <AlertCircle size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 dark:text-amber-300">
              Please provide a reason for declining. This will be visible to your mentor.
            </p>
          </div>
          <div>
            <label className="input-label">Reason for declining <span className="text-rose-500">*</span></label>
            <textarea
              value={declineReason}
              onChange={e => { setDeclineReason(e.target.value); setDeclineError(''); }}
              className="textarea"
              placeholder="e.g. I have a prior class commitment at that time. Could we reschedule to..."
            />
            {declineError && <p className="text-xs text-rose-500 mt-1.5">{declineError}</p>}
          </div>
        </div>
        <div className="modal-footer">
          <button onClick={() => setDeclineModal({ open: false, meetingId: null })} className="btn btn-secondary btn-md flex-1 justify-center">Cancel</button>
          <button onClick={handleDeclineSubmit} className="btn btn-danger btn-md flex-1 justify-center">
            <XCircle size={14} /> Decline Meeting
          </button>
        </div>
      </Modal>

      {/* Details Modal */}
      <Modal open={detailsModal.open} onClose={() => setDetailsModal({ open: false, meeting: null })} title="Meeting Details">
        {detailsModal.meeting && (
          <>
            <div className="modal-body">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{detailsModal.meeting.topic}</h4>
                  <p className="text-xs text-slate-500 mt-1">with {detailsModal.meeting.mentor}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-gray-100 dark:border-slate-700">
                  <div>
                    <p className="text-[10px] uppercase font-semibold text-slate-400 mb-1">Date & Time</p>
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {detailsModal.meeting.date} at {detailsModal.meeting.time}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{detailsModal.meeting.duration}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-semibold text-slate-400 mb-1">Location</p>
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      {detailsModal.meeting.mode === 'Online' ? <Video size={12} className="text-indigo-500" /> : <MapPin size={12} className="text-amber-500" />}
                      {detailsModal.meeting.mode === 'Online' ? 'Online Meeting' : (detailsModal.meeting.venue || 'In-Person')}
                    </p>
                    {detailsModal.meeting.mode === 'Online' && detailsModal.meeting.link && (
                      <p className="text-xs text-slate-500 mt-0.5 break-all">{detailsModal.meeting.link}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setDetailsModal({ open: false, meeting: null })} className="btn btn-secondary btn-md flex-1 justify-center">Close</button>
              {detailsModal.meeting.mode === 'Online' && (
                <a href={detailsModal.meeting.link || '#'} target="_blank" rel="noreferrer" className="btn btn-primary btn-md flex-1 justify-center no-underline">
                  <Video size={14} /> Join Meeting
                </a>
              )}
            </div>
          </>
        )}
      </Modal>
    </AppLayout>
  );
}
