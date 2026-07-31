import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing system...');

  const steps = [
    { at: 20, text: 'Authenticating your credentials...' },
    { at: 45, text: 'Fetching your ERP data...' },
    { at: 68, text: 'Personalizing your journey...' },
    { at: 85, text: 'Loading AI recommendations...' },
    { at: 100, text: 'Almost there!' },
  ];

  useEffect(() => {
    let val = 0;
    const interval = setInterval(() => {
      val = Math.min(val + Math.random() * 4 + 1, 100);
      setProgress(Math.floor(val));

      const step = steps.findLast(s => s.at <= val);
      if (step) setStatusText(step.text);

      if (val >= 100) {
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Glassmorphic Card */}
      <div className="relative z-10 bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-2xl shadow-black/50 p-12 w-full max-w-md text-center animate-fade-in flex flex-col items-center">
        
        {/* Animated Logo Ring */}
        <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-indigo-500 animate-spin" />
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
              <rect x="8" y="3" width="8" height="18" rx="2" fill="white" opacity="0.9"/>
              <rect x="3" y="9" width="18" height="6" rx="2" fill="white" opacity="0.6"/>
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 tracking-widest mb-2">MentEzy</h1>
        
        {/* Status */}
        <p className="text-slate-400 text-sm mb-8 animate-pulse">
          {statusText}
        </p>

        {/* Neon Progress Bar */}
        <div className="w-full mb-3">
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden shadow-inner relative">
            <div
              className="absolute top-0 left-0 h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #3b82f6, #6366f1, #8b5cf6)',
                boxShadow: '0 0 10px rgba(99, 102, 241, 0.5)'
              }}
            />
          </div>
          <div className="flex justify-between items-center mt-2 px-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Loading</span>
            <span className="text-xs font-bold text-blue-400">{progress}%</span>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-6 w-full text-center z-10">
        <p className="text-[11px] text-slate-500 font-medium tracking-widest uppercase">Tech University</p>
      </div>
    </div>
  );
}
