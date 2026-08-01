import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth, ROLES } from './contexts/AuthContext';

// Pages
import LoginPage from './pages/LoginPage';
import LoadingScreen from './pages/LoadingScreen';

// Mentee
import MenteeDashboard from './pages/mentee/MenteeDashboard';
import MenteeProfile from './pages/mentee/MenteeProfile';
import MenteeChat from './pages/mentee/MenteeChat';
import MenteeMeeting from './pages/mentee/MenteeMeeting';
import MenteeAttendance from './pages/mentee/MenteeAttendance';
import MenteeTasks from './pages/mentee/MenteeTasks';

// Mentor
import MentorDashboard from './pages/mentor/MentorDashboard';
import MyMentees from './pages/mentor/MyMentees';
import AITaskAssigner from './pages/mentor/AITaskAssigner';
import MeetingManagement from './pages/mentor/MeetingManagement';
import SessionExecution from './pages/mentor/SessionExecution';

// HOD
import HODDashboard from './pages/hod/HODDashboard';
import HodMentors from './pages/hod/HodMentors';
import HodMentees from './pages/hod/HodMentees';
import AutoAssign from './pages/hod/AutoAssign';
import HODOverride from './pages/hod/HODOverride';

// Admin
import AdminTenants from './pages/admin/AdminTenants';
import AdminAISettings from './pages/admin/AdminAISettings';
import AdminReports from './pages/admin/AdminReports';
import AdminRoles from './pages/admin/AdminRoles';

const HOME_ROUTES = {
  [ROLES.MENTEE]: '/mentee/dashboard',
  [ROLES.MENTOR]: '/mentor/dashboard',
  [ROLES.HOD]: '/hod/dashboard',
  [ROLES.ADMIN]: '/admin/tenants',
};

function RoleRouter() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;

  return (
    <Routes>
      {/* Mentee */}
      <Route path="/mentee/dashboard" element={<MenteeDashboard />} />
      <Route path="/mentee/profile" element={<MenteeProfile />} />
      <Route path="/mentee/chat" element={<MenteeChat />} />
      <Route path="/mentee/meeting" element={<MenteeMeeting />} />
      <Route path="/mentee/tasks" element={<MenteeTasks />} />
      <Route path="/mentee/attendance" element={<MenteeAttendance />} />

      {/* Mentor */}
      <Route path="/mentor/dashboard" element={<MentorDashboard />} />
      <Route path="/mentor/mentees" element={<MyMentees />} />
      <Route path="/mentor/meetings" element={<MeetingManagement />} />
      <Route path="/mentor/session" element={<SessionExecution />} />
      <Route path="/mentor/tasks" element={<AITaskAssigner />} />

      {/* HOD */}
      <Route path="/hod/dashboard" element={<HODDashboard />} />
      <Route path="/hod/mentors" element={<HodMentors />} />
      <Route path="/hod/mentees" element={<HodMentees />} />
      <Route path="/hod/assign" element={<AutoAssign />} />
      <Route path="/hod/override" element={<HODOverride />} />
      <Route path="/hod/reports" element={<AdminReports />} />

      {/* Admin */}
      <Route path="/admin/tenants" element={<AdminTenants />} />
      <Route path="/admin/ai-settings" element={<AdminAISettings />} />
      <Route path="/admin/reports" element={<AdminReports />} />
      <Route path="/admin/roles" element={<AdminRoles />} />

      {/* Catch-all → role home */}
      <Route path="*" element={<Navigate to={HOME_ROUTES[user.role]} replace />} />
    </Routes>
  );
}

function AppContent() {
  const { user, login } = useAuth();
  const [phase, setPhase] = useState('login'); // 'login' | 'loading' | 'app'

  const handleLoginStart = (role) => {
    login(role, () => setPhase('app'));
    setPhase('loading');
  };

  if (phase === 'loading') {
    return <LoadingScreen onComplete={() => setPhase('app')} />;
  }

  if (phase === 'login' || !user) {
    return <LoginPage onLoginStart={handleLoginStart} />;
  }

  return <RoleRouter />;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
