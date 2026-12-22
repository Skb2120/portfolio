import React, { createContext, useContext, useState, useEffect } from 'react';
import { clearAdminSession, refreshAdminToken, saveAdminSession } from '../services/adminAuth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('admin_user');
    if (!userData) { setLoading(false); return; }
    // Legacy sessions created before refresh-token storage cannot be safely
    // revalidated. Clear them locally instead of making a doomed API request.
    if (!localStorage.getItem('admin_refresh_token')) {
      clearAdminSession();
      setLoading(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        // Refresh on app boot so an old ID token never generates a 401
        // while restoring the admin session.
        const token = await refreshAdminToken();
        if (!token) throw new Error('Missing token');
        const apiUrl = import.meta.env.VITE_API_URL || (import.meta.env.PROD
          ? 'https://portfolio-4wy1.onrender.com/api'
          : 'http://localhost:5000/api');
        const response = await fetch(`${apiUrl}/admin/session`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
        if (!response.ok) throw new Error('Session is no longer valid');
        if (active) setUser(JSON.parse(userData));
      } catch {
        clearAdminSession();
        if (active) setUser(null);
      } finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, []);

  const login = (session, userData) => {
    saveAdminSession(session, userData);
    setUser(userData);
  };

  const logout = () => {
    clearAdminSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
