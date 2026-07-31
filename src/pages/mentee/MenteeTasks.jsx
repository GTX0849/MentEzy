import { useState } from 'react';
import { Clock, CheckCircle2, ArrowUpRight, Sparkles, User, BookOpen, Calendar } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { menteeTasks } from '../../data/mockData';

const PRIORITY_CFG = {
  high:   { badge: 'badge-danger',  label: 'High' },
  medium: { badge: 'badge-warning', label: 'Medium' },
  low:    { badge: 'badge-slate',   label: 'Low' },
};

const STATUS_TABS = [
  { id: 'pending',   label: 'Pending',   icon: Clock },
  { id: 'upcoming',  label: 'Upcoming',  icon: ArrowUpRight },
  { id: 'completed', label: 'Completed', icon: CheckCircle2 },
];

function TaskCard({ task }) {
  const isCompleted = task.status === 'completed';
  const pCfg = PRIORITY_CFG[task.priority];

  return (
    <div className={`card p-5 hover:shadow-md transition-all duration-200 ${isCompleted ? 'opacity-75' : ''}`}>
      <div className="flex items-start gap-3">
        {/* Left: status icon */}
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
          isCompleted ? 'bg-emerald-100 dark:bg-emerald-500/15' :
          task.status === 'upcoming' ? 'bg-blue-100 dark:bg-blue-500/15' :
          'bg-rose-100 dark:bg-rose-500/15'
        }`}>
          {isCompleted
            ? <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400" />
            : task.status === 'upcoming'
              ? <ArrowUpRight size={18} className="text-blue-600 dark:text-blue-400" />
              : <Clock size={18} className="text-rose-600 dark:text-rose-400" />
          }
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className={`text-sm font-bold leading-snug ${isCompleted ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-800 dark:text-slate-100'}`}>
              {task.title}
            </h3>
            <span className={`badge ${pCfg.badge} flex-shrink-0`}>{pCfg.label}</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{task.description}</p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1.5">
              <BookOpen size={11} /> {task.subject}
            </span>
            <span className="flex items-center gap-1.5">
              <User size={11} /><span>{task.assignedBy}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={11} />
              {isCompleted
                ? <span className="text-emerald-500 font-semibold">Completed {task.completedDate}</span>
                : <span>Due {task.dueDate}</span>
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MenteeTasks() {
  const [activeTab, setActiveTab] = useState('pending');

  const tasksByStatus = {
    pending:   menteeTasks.filter(t => t.status === 'pending'),
    upcoming:  menteeTasks.filter(t => t.status === 'upcoming'),
    completed: menteeTasks.filter(t => t.status === 'completed'),
  };

  const counts = {
    pending:   tasksByStatus.pending.length,
    upcoming:  tasksByStatus.upcoming.length,
    completed: tasksByStatus.completed.length,
  };

  return (
    <AppLayout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="page-title">My Tasks</h1>
            <p className="page-subtitle mt-0.5">
              {counts.pending} pending · {counts.upcoming} upcoming · {counts.completed} completed
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="tab-bar">
          {STATUS_TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={activeTab === id ? 'tab-active' : 'tab-inactive'}
            >
              <span className="flex items-center gap-2">
                <Icon size={13} />
                {label}
                {counts[id] > 0 && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    activeTab === id
                      ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                  }`}>
                    {counts[id]}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-3 animate-fade-in">
          {tasksByStatus[activeTab].length === 0 ? (
            <div className="card p-12 text-center">
              <CheckCircle2 size={36} className="text-slate-200 dark:text-slate-700 mx-auto mb-3" />
              <p className="font-semibold text-slate-500 dark:text-slate-400">
                {activeTab === 'completed' ? 'No completed tasks yet' : `No ${activeTab} tasks`}
              </p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                {activeTab === 'pending' ? 'You\'re all caught up!' : 'Check back later'}
              </p>
            </div>
          ) : (
            tasksByStatus[activeTab].map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
}
