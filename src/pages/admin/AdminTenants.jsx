import { useState } from 'react';
import { Building2, Users, Globe, Plus, Edit2, Check, X } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { SectionHeader, Modal } from '../../components/ui/SharedUI';
import { tenants } from '../../data/mockData';

export default function AdminTenants() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 bg-white dark:bg-[#1c2230] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Building2 size={22} className="text-blue-500" />
              System Administration
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">University Campus Setup & Configurations</p>
          </div>
        </div>

        {/* Global Maximums */}
        <div className="card p-5">
          <SectionHeader title="Global Configuration" subtitle="Platform-wide limits and defaults" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Max Mentees / Faculty', value: 20, color: 'text-blue-500' },
              { label: 'Max AI Tasks / Student', value: 5, color: 'text-purple-500' },
              { label: 'Session Duration (min)', value: 45, color: 'text-emerald-500' },
              { label: 'Attendance Alert Threshold', value: '75%', color: 'text-rose-500' },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 dark:bg-slate-800/30 rounded-xl p-4">
                <p className="text-xs text-slate-400 mb-1">{item.label}</p>
                <p className={`text-2xl font-black ${item.color}`}>{item.value}</p>
                <button className="text-[10px] text-blue-500 hover:text-blue-400 mt-1 flex items-center gap-1">
                  <Edit2 size={9} /> Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Campuses Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#1c2230] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">University Campuses</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{tenants.length} registered campuses</p>
          </div>
          <button onClick={() => setAddOpen(true)} className="flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all">
            <Plus size={16} />
            Add Campus
          </button>
        </div>

        {/* Institutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tenants.map(t => (
            <div key={t.id} className="card p-6 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 text-lg font-black shadow-inner">
                    {t.code.split('-')[1]}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 leading-tight">{t.name}</h3>
                    <p className="font-mono text-xs text-slate-500 mt-0.5">{t.code}</p>
                  </div>
                </div>
                <button className="icon-btn shrink-0">
                  <Edit2 size={14} />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50 dark:border-slate-800/60">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Users</p>
                  <p className="text-lg font-black text-slate-700 dark:text-slate-200 mt-0.5">{t.users.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Departments</p>
                  <p className="text-lg font-black text-slate-700 dark:text-slate-200 mt-0.5">{t.branches}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-end mt-4">
                <span className={`text-xs font-bold flex items-center gap-1.5 ${t.status === 'active' ? 'text-emerald-500' : 'text-slate-500'}`}>
                  <span className={`w-2 h-2 rounded-full ${t.status === 'active' ? 'bg-emerald-500' : 'bg-slate-500'}`} />
                  {t.status === 'active' ? 'Active' : 'Offline'}
                </span>
              </div>
            </div>
          ))}
        </div>


      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Campus">
        <div className="space-y-4">
          <div><label className="input-label">Campus Name</label><input className="input-field" placeholder="e.g. Tech University - Hyderabad" /></div>
          <div><label className="input-label">Campus Code</label><input className="input-field" placeholder="e.g. CU-HYD" /></div>
          <div><label className="input-label">Admin Email</label><input className="input-field" type="email" placeholder="admin@university.edu" /></div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setAddOpen(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button onClick={() => setAddOpen(false)} className="btn-primary flex-1 justify-center"><Plus size={14} />Add Campus</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
