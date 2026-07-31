import TopNav from './TopNav';
import Sidebar from './Sidebar';

export default function AppLayout({ children }) {
  return (
    <div className="h-screen bg-slate-50 dark:bg-[#0b0f19] flex flex-col overflow-hidden">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-5 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
