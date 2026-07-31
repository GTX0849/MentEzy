import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const ROLES = {
  MENTEE: 'mentee',
  MENTOR: 'mentor',
  HOD: 'hod',
  ADMIN: 'admin',
};

const MOCK_USERS = {
  mentee: { id: 'STU001', name: 'S Anand', role: ROLES.MENTEE, program: '1MCA A', avatar: 'SA' },
  mentor: { id: 'FAC001', name: 'Dr. Priya Sharma', role: ROLES.MENTOR, dept: 'MCA', avatar: 'PS' },
  hod: { id: 'HOD001', name: 'Prof. Rajesh Kumar', role: ROLES.HOD, dept: 'MCA', avatar: 'RK' },
  admin: { id: 'ADM001', name: 'Admin User', role: ROLES.ADMIN, avatar: 'AU' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = (role, onComplete) => {
    setIsLoading(true);
    setTimeout(() => {
      setUser(MOCK_USERS[role]);
      setIsLoading(false);
      onComplete?.();
    }, 3000); // simulate load with loading screen
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, setIsLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
