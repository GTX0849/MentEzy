import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, MoreVertical, CheckCheck, Check, ImageIcon } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { chatMessages, menteeProfile } from '../../data/mockData';

function DateDivider({ date }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <div className="flex-1 h-px bg-slate-100 dark:bg-slate-700/60" />
      <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2">{date}</span>
      <div className="flex-1 h-px bg-slate-100 dark:bg-slate-700/60" />
    </div>
  );
}

function Message({ msg, isOwn }) {
  return (
    <div className={`flex items-end gap-2.5 ${isOwn ? 'flex-row-reverse' : 'flex-row'} group`}>
      {!isOwn && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 mb-1">
          PS
        </div>
      )}
      <div className={`flex flex-col gap-1 max-w-[72%] ${isOwn ? 'items-end' : 'items-start'}`}>
        <div className={isOwn ? 'chat-bubble-own' : 'chat-bubble-other'}>
          {msg.text}
        </div>
        <div className={`flex items-center gap-1 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
          <span className="text-[10px] text-slate-400">{msg.time}</span>
          {isOwn && (
            msg.read
              ? <CheckCheck size={12} className="text-blue-400" />
              : <Check size={12} className="text-slate-400" />
          )}
        </div>
      </div>
    </div>
  );
}

export default function MenteeChat() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    setMessages(prev => [...prev, { id: Date.now(), sender: 'mentee', name: menteeProfile.name, text, time: now, date: 'Today', read: false }]);
    setInput('');

    // Simulate mentor typing + reply
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'mentor',
        name: 'Dr. Priya Sharma',
        text: "Thank you for the message! I'll get back to you shortly. 😊",
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        date: 'Today',
        read: true,
      }]);
    }, 1800);
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-6rem)] flex flex-col card overflow-hidden">
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 dark:border-slate-700 bg-white dark:bg-[#1c2230]">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              PS
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white dark:border-[#1c2230]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Dr. Priya Sharma</p>
            <p className="text-[11px] text-emerald-500 font-medium">
              {typing ? (
                <span className="flex items-center gap-1">
                  <span className="flex gap-0.5">
                    <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                  typing...
                </span>
              ) : 'Online · Faculty Mentor'}
            </p>
          </div>
          <button className="icon-btn"><MoreVertical size={16} /></button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-slate-50 dark:bg-[#0d1320]">
          <DateDivider date="Today, Jul 31" />
          {messages.map(msg => (
            <Message key={msg.id} msg={msg} isOwn={msg.sender === 'mentee'} />
          ))}
          {typing && (
            <div className="flex items-end gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold">PS</div>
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

        {/* Input Bar */}
        <div className="px-4 py-3 bg-white dark:bg-[#1c2230] border-t border-gray-100 dark:border-slate-700">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-600 rounded-2xl px-4 py-2.5">
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors flex-shrink-0">
              <Paperclip size={17} />
            </button>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none"
            />
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors flex-shrink-0">
              <Smile size={17} />
            </button>
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="w-8 h-8 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 flex items-center justify-center text-white transition-all duration-200 flex-shrink-0"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
