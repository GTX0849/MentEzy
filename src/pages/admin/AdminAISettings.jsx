import { useState } from 'react';
import { Brain, Clock, Sliders, ToggleLeft, ToggleRight, Save, AlertTriangle, Check } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { SectionHeader } from '../../components/ui/SharedUI';
import { aiSettings } from '../../data/mockData';

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${value ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${value ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );
}

function NumberInput({ value, onChange, min, max, step = 1 }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - step))}
        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 font-bold transition-colors"
      >
        −
      </button>
      <span className="text-lg font-bold text-slate-800 dark:text-slate-100 w-10 text-center">{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + step))}
        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 font-bold transition-colors"
      >
        +
      </button>
    </div>
  );
}

export default function AdminAISettings() {
  const [settings, setSettings] = useState(aiSettings);
  const [saved, setSaved] = useState(false);

  const update = (key, val) => setSettings(prev => ({ ...prev, [key]: val }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Brain size={22} className="text-purple-500" />
              Global AI Settings
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Configure platform-wide AI behaviour and buffer pool</p>
          </div>
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl text-white shadow-md transition-all duration-300 ${
              saved 
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-emerald-500/20' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5'
            }`}
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? 'Settings Saved' : 'Save Changes'}
          </button>
        </div>

        {/* Warning */}
        <div className="card p-4 border-amber-200 dark:border-amber-700/30 bg-amber-50 dark:bg-amber-900/20 flex items-center gap-3">
          <AlertTriangle size={16} className="text-amber-500 flex-shrink-0" />
          <p className="text-xs text-amber-700 dark:text-amber-300">
            Changes to AI settings affect all tenants. Test in staging before applying to production.
          </p>
        </div>

        {/* Feature Toggles */}
        <div className="card p-5">
          <SectionHeader title="Feature Toggles" subtitle="Enable or disable platform-wide AI features" />
          <div className="space-y-4">
            {[
              { label: 'AI Task Suggestions', key: 'enableAiSuggestions', desc: 'Allow AI to generate personalized task suggestions for students' },
              { label: 'Auto-Assignment', key: 'enableAutoAssign', desc: 'Enable automatic mentor-mentee assignment based on workload balancing' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl">
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                </div>
                <Toggle value={settings[item.key]} onChange={val => update(item.key, val)} />
              </div>
            ))}
          </div>
        </div>

        {/* Buffer Pool Settings */}
        <div className="card p-5">
          <SectionHeader title="Buffer Pool Configuration" subtitle="Control AI task generation limits and timing" />
          <div className="space-y-4">
            {[
              { label: 'Max AI Tasks per Student', key: 'maxAiTasksPerStudent', min: 1, max: 20, desc: 'Maximum number of AI-generated tasks a student can have at once' },
              { label: 'AI Task Cooldown (Days)', key: 'aiTaskCooldownDays', min: 1, max: 30, desc: 'Minimum days between new AI task suggestions for the same student' },
              { label: 'Buffer Pool Size', key: 'bufferPoolSize', min: 10, max: 200, step: 10, desc: 'Number of pre-generated task suggestions to keep in the buffer' },
              { label: 'Risk Alert - Attendance Threshold (%)', key: 'riskThresholdAttendance', min: 50, max: 90, step: 5, desc: 'Below this attendance %, a student is flagged as at-risk' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl">
                <div className="flex-1 mr-4">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                </div>
                <NumberInput
                  value={settings[item.key]}
                  onChange={val => update(item.key, val)}
                  min={item.min}
                  max={item.max}
                  step={item.step || 1}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Cron Job */}
        <div className="card p-5">
          <SectionHeader title="Scheduled Jobs" subtitle="Cron job configuration for automated tasks" />
          <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Clock size={16} className="text-purple-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">AI Analysis Cron Job</p>
                <p className="text-xs text-slate-400">Runs daily student analysis and refills the AI task buffer pool</p>
              </div>
            </div>
            <div className="text-right">
              <div className="relative inline-block">
                <select
                  value={settings.cronJobTime}
                  onChange={e => update('cronJobTime', e.target.value)}
                  className="appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-xl pl-4 pr-10 py-2 outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  {['12:00 AM', '01:00 AM', '02:00 AM', '03:00 AM', '04:00 AM'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 text-right">Daily execution time</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
