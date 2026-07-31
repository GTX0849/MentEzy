import { useState } from 'react';
import { Settings2, Search, Shield } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { SectionHeader, Modal } from '../../components/ui/SharedUI';

export default function AdminRoles() {
  const [manageOpen, setManageOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [search, setSearch] = useState('');

  const roles = [
    { id: 'admin', name: 'System Admin', count: 3, color: 'text-rose-500', bg: 'bg-rose-500', desc: 'Full platform access across all institutions' },
    { id: 'hod', name: 'HOD', count: 12, color: 'text-amber-500', bg: 'bg-amber-500', desc: 'Department level access and analytics' },
    { id: 'mentor', name: 'Faculty Mentor', count: 48, color: 'text-blue-500', bg: 'bg-blue-500', desc: 'Student mentorship and task assignment' },
    { id: 'student', name: 'Student', count: 1840, color: 'text-emerald-500', bg: 'bg-emerald-500', desc: 'Mentee access to dashboard and tasks' },
  ];

  // Dummy users for the modal
  const dummyUsers = [
    { name: 'Dr. John Doe', email: 'john.doe@university.edu', role: 'System Admin' },
    { name: 'Jane Smith', email: 'jane.smith@university.edu', role: 'HOD' },
    { name: 'Dr. Priya Sharma', email: 'priya.s@university.edu', role: 'Faculty Mentor' },
    { name: 'S Anand', email: 'anand.s@university.edu', role: 'Student' },
  ];

  const handleManage = (role) => {
    setSelectedRole(role);
    setManageOpen(true);
  };

  const usersToShow = dummyUsers.filter(u => !selectedRole || u.role === selectedRole.name);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 bg-white dark:bg-[#1c2230] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Settings2 size={22} className="text-blue-500" />
              Access Control
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage user roles and permissions</p>
          </div>
        </div>

        {/* Roles List */}
        <div className="card p-5">
          <SectionHeader title="Role Provisioning" subtitle="Platform roles and current active users" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {roles.map(role => (
              <div key={role.id} className="p-5 border border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 hover:border-blue-200 dark:hover:border-blue-900/50 transition-all duration-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${role.bg} flex items-center justify-center text-white shadow-md shadow-${role.bg.split('-')[1]}-500/30`}>
                      <Shield size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-slate-100">{role.name}</h3>
                      <p className="text-xs text-slate-500">{role.desc}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/50 pt-4 mt-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Assigned Users</p>
                    <p className={`text-lg font-black ${role.color} mt-0.5`}>{role.count.toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => handleManage(role)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                  >
                    Manage Access
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Manage Access Modal */}
      <Modal open={manageOpen} onClose={() => setManageOpen(false)} title={`Manage ${selectedRole?.name} Access`}>
        <div className="space-y-6">
          {/* Modal Header Summary */}
          <div className={`p-4 rounded-2xl flex items-center gap-4 bg-gradient-to-r ${selectedRole?.color.replace('text', 'from').replace('500', '500/10')} to-transparent border border-${selectedRole?.bg.split('-')[1]}-200/50 dark:border-${selectedRole?.bg.split('-')[1]}-500/20`}>
            <div className={`w-12 h-12 rounded-full ${selectedRole?.bg} flex items-center justify-center text-white shadow-lg`}>
              <Shield size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {selectedRole?.count.toLocaleString()} Active Users
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {selectedRole?.desc}
              </p>
            </div>
          </div>

          {/* Premium Search */}
          <div className="relative group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              value={search} 
              onChange={e => setSearch(e.target.value)} 
              className="w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-xl pl-12 pr-4 py-3 text-sm font-medium outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 text-slate-700 dark:text-slate-200 transition-all shadow-sm"
              placeholder="Search users by name, email, or ID..." 
            />
          </div>

          {/* User List */}
          <div className="max-h-[320px] overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
            {usersToShow.length > 0 ? (
              usersToShow.map((u, i) => (
                <div key={i} className="group flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-800/40 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-sm font-black text-slate-600 dark:text-slate-300 shadow-sm border border-white dark:border-slate-600`}>
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{u.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{u.email}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-white px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900/50 hover:bg-rose-500 hover:border-rose-500 hover:shadow-lg hover:shadow-rose-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
                    Revoke
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 mx-auto bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3">
                  <Search size={24} className="text-slate-400" />
                </div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No users found</p>
                <p className="text-xs text-slate-500 mt-1">Try adjusting your search terms.</p>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <button className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-bold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
              Assign New {selectedRole?.name}
            </button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
