import { useState, useRef, useEffect } from 'react';
import {
  Send, Search, Paperclip, Smile, MoreVertical,
  X, CheckCheck, Check, BookOpen, ClipboardList, Calendar
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { assignedMentees } from '../../data/mockData';

// Per-mentee mock chat history
const CHAT_HISTORY = {
  STU001: [
    { id: 1, sender: 'mentor', text: "Hello Anand! How are you finding the new trimester so far?", time: '09:32 AM', read: true },
    { id: 2, sender: 'mentee', text: "Good morning, Ma'am! It's going well. Full Stack is quite interesting.", time: '09:35 AM', read: true },
    { id: 3, sender: 'mentor', text: "I noticed your DBMS score dipped. Have you been keeping up with SQL practice?", time: '09:37 AM', read: true },
    { id: 4, sender: 'mentee', text: "Window functions are giving me trouble. Could we cover that next session?", time: '09:40 AM', read: true },
    { id: 5, sender: 'mentor', text: "Absolutely, I've added it to the agenda. Please submit the assignment by Friday.", time: '09:42 AM', read: true },
    { id: 6, sender: 'mentee', text: "Sure Ma'am, I'll make sure it is submitted on time. Thank you!", time: '09:44 AM', read: false },
  ],
  STU002: [
    { id: 1, sender: 'mentor', text: "Meera, your attendance is very concerning. We need to discuss this urgently.", time: '08:00 AM', read: true },
    { id: 2, sender: 'mentee', text: "Sorry ma'am, I have been unwell for the past 2 weeks.", time: '08:05 AM', read: true },
    { id: 3, sender: 'mentor', text: "Please submit medical certificates and I will look into the leave application.", time: '08:10 AM', read: true },
    { id: 4, sender: 'mentee', text: "Ok Mam, I will attend from tomorrow.", time: '08:15 AM', read: false },
  ],
  STU003: [
    { id: 1, sender: 'mentee', text: "Sir, I had a doubt about the Networks assignment.", time: 'Yesterday', read: true },
    { id: 2, sender: 'mentor', text: "Sure Rohit, what is the doubt? Ask here or we can cover it in our next session.", time: 'Yesterday', read: true },
    { id: 3, sender: 'mentee', text: "Thank you for the feedback sir.", time: 'Yesterday', read: false },
  ],
  STU004: [{ id: 1, sender: 'mentor', text: "Great work on your last internal, Anjali!", time: '2 days ago', read: true }, { id: 2, sender: 'mentee', text: "Sure, I have already started!", time: '2 days ago', read: true }],
  STU005: [{ id: 1, sender: 'mentor', text: "Kiran, please check your attendance status urgently.", time: '3 days ago', read: true }, { id: 2, sender: 'mentee', text: "I was not well ma'am.", time: '3 days ago', read: false }],
  STU006: [{ id: 1, sender: 'mentor', text: "Divya, please submit the research paper summary.", time: 'Yesterday', read: true }, { id: 2, sender: 'mentee', text: "Will submit by EOD.", time: 'Yesterday', read: false }],
};

const RISK_CFG = {
  high:   { badge: 'badge-danger',  avatar: 'from-rose-500 to-pink-600' },
  medium: { badge: 'badge-warning', avatar: 'from-amber-500 to-orange-500' },
  low:    { badge: 'badge-success', avatar: 'from-blue-500 to-indigo-600' },
};

function StudentDetailsModal({ student, onClose }) {
  if (!student) return null;
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box max-w-sm w-full">
        <div className="modal-header">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Student Details</h3>
          <button onClick={onClose} className="icon-btn"><X size={16} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${RISK_CFG[student.riskStatus]?.avatar} flex items-center justify-center text-white font-bold text-base`}>
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-100">{student.name}</p>
              <p className="text-xs text-slate-400">{student.rollNo} · {student.program}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: 'CGPA',     v: student.cgpa,               danger: student.cgpa < 6 },
              { l: 'Attend.',  v: `${student.attendance}%`,   danger: student.attendance < 75 },
              { l: 'Tasks',    v: student.pendingTasks,        danger: student.pendingTasks > 3 },
            ].map(s => (
              <div key={s.l} className="card-inset p-3 text-center rounded-xl">
                <p className={`text-lg font-black ${s.danger ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200'}`}>{s.v}</p>
                <p className="text-[10px] text-slate-400 uppercase">{s.l}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5"><BookOpen size={10} />Attendance Detail</p>
            {student.attendance_detail?.map(c => (
              <div key={c.code} className="mb-2">
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-slate-500 truncate mr-2">{c.code}</span>
                  <span className={`font-bold flex-shrink-0 ${c.percent >= 75 ? 'text-emerald-500' : 'text-rose-500'}`}>{c.percent.toFixed(1)}%</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill ${c.percent >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${c.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5"><ClipboardList size={10} />Pending Tasks</p>
            {student.tasks?.filter(t => t.status === 'pending').length === 0
              ? <p className="text-xs text-slate-400 italic">No pending tasks</p>
              : student.tasks?.filter(t => t.status === 'pending').map(t => (
                <div key={t.id} className="flex items-center justify-between py-1.5 border-b border-gray-50 dark:border-slate-800">
                  <span className="text-xs text-slate-600 dark:text-slate-300">{t.title}</span>
                  <span className="text-[10px] text-slate-400">Due {t.dueDate}</span>
                </div>
              ))
            }
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar size={12} /> Last meeting: {student.lastMeeting}
          </div>
        </div>
        <div className="px-5 pb-5">
          <button onClick={onClose} className="btn btn-secondary btn-md w-full justify-center">Close</button>
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ msg }) {
  const isOwn = msg.sender === 'mentor';
  return (
    <div className={`flex items-end gap-2 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`flex flex-col gap-1 max-w-[72%] ${isOwn ? 'items-end' : 'items-start'}`}>
        <div className={isOwn ? 'chat-bubble-own' : 'chat-bubble-other'}>{msg.text}</div>
        <div className={`flex items-center gap-1 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="text-[10px] text-slate-400">{msg.time}</span>
          {isOwn && (msg.read ? <CheckCheck size={11} className="text-blue-400" /> : <Check size={11} className="text-slate-400" />)}
        </div>
      </div>
    </div>
  );
}

export default function MentorMessages() {
  const [selectedMentee, setSelectedMentee] = useState(assignedMentees[0]);
  const [chats, setChats] = useState(CHAT_HISTORY);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chats, selectedMentee]);

  const filteredMentees = assignedMentees.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = () => {
    const text = input.trim();
    if (!text || !selectedMentee) return;
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    setChats(prev => ({
      ...prev,
      [selectedMentee.id]: [...(prev[selectedMentee.id] || []), { id: Date.now(), sender: 'mentor', text, time: now, read: false }],
    }));
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setChats(prev => ({
        ...prev,
        [selectedMentee.id]: [...(prev[selectedMentee.id] || []), {
          id: Date.now() + 1, sender: 'mentee',
          text: "Thank you ma'am! I'll look into this.",
          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
          read: true,
        }],
      }));
    }, 1800);
  };

  const currentChat = chats[selectedMentee?.id] || [];
  const cfg = RISK_CFG[selectedMentee?.riskStatus] || RISK_CFG.low;

  return (
    <AppLayout>
      <div className="h-[calc(100vh-6rem)] flex gap-0 card overflow-hidden">
        {/* LEFT: Mentee List */}
        <div className="w-72 flex-shrink-0 border-r border-gray-100 dark:border-slate-700 flex flex-col bg-white dark:bg-[#1c2230]">
          {/* Search */}
          <div className="p-3 border-b border-gray-100 dark:border-slate-700">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search mentees..."
                className="input pl-9 py-2 text-xs"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {filteredMentees.map(mentee => {
              const lastMsg = chats[mentee.id]?.slice(-1)[0];
              const unread = mentee.unreadCount;
              const isSelected = selectedMentee?.id === mentee.id;

              return (
                <button
                  key={mentee.id}
                  onClick={() => setSelectedMentee(mentee)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-600/10 border-r-2 border-blue-500'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${RISK_CFG[mentee.riskStatus]?.avatar} flex items-center justify-center text-white font-bold text-xs`}>
                      {mentee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    {mentee.riskStatus === 'high' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-rose-500 rounded-full border-2 border-white dark:border-[#1c2230]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className={`text-sm font-semibold truncate ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200'}`}>{mentee.name}</p>
                      <span className="text-[10px] text-slate-400 flex-shrink-0 ml-1">{mentee.lastMessageTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-400 truncate flex-1">{mentee.lastMessage}</p>
                      {unread > 0 && (
                        <span className="ml-1 w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">{unread}</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Chat Window */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-100 dark:border-slate-700 bg-white dark:bg-[#1c2230]">
            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${cfg.avatar} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
              {selectedMentee?.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{selectedMentee?.name}</p>
              <div className="flex items-center gap-2">
                <p className="text-[11px] text-slate-400">{selectedMentee?.program}</p>
                <span className={`badge ${cfg.badge} text-[9px] py-0`}>{selectedMentee?.riskStatus}</span>
              </div>
            </div>
            <button
              onClick={() => setDetailsOpen(true)}
              className="btn btn-secondary btn-sm text-xs"
            >
              Show Details
            </button>
            <button className="icon-btn"><MoreVertical size={15} /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-slate-50 dark:bg-[#0d1320]">
            {currentChat.map(msg => (
              <ChatMessage key={msg.id} msg={msg} />
            ))}
            {typing && (
              <div className="flex items-end gap-2">
                <div className="chat-bubble-other py-3 px-4">
                  <div className="flex gap-1">
                    {[0, 150, 300].map(d => (
                      <span key={d} className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 bg-white dark:bg-[#1c2230] border-t border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-600 rounded-2xl px-4 py-2.5">
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                <Paperclip size={16} />
              </button>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
                placeholder={`Message ${selectedMentee?.name?.split(' ')[0]}...`}
                className="flex-1 bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none"
              />
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                <Smile size={16} />
              </button>
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="w-8 h-8 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 flex items-center justify-center text-white transition-all"
              >
                <Send size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <StudentDetailsModal student={detailsOpen ? selectedMentee : null} onClose={() => setDetailsOpen(false)} />
    </AppLayout>
  );
}
