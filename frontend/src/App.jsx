import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './layouts/Layout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import './styles/globals.css';

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminSkills = lazy(() => import('./pages/admin/AdminSkills'));
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects'));
const AdminServices = lazy(() => import('./pages/admin/AdminServices'));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400" /></div>;
  return user ? (children || <Outlet />) : <Navigate to="/admin/login" replace />;
}

class AppErrorBoundary extends React.Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main role="alert" style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', padding: '2rem', background: '#080b12', color: '#e5edf5', fontFamily: 'system-ui, sans-serif' }}>
        <section style={{ maxWidth: 560, padding: '2rem', border: '1px solid #263544', borderRadius: 20, background: '#101722' }}>
          <p style={{ color: '#55d6c2', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase' }}>SKB Portfolio</p>
          <h1 style={{ margin: '0 0 12px', fontSize: 28 }}>The page could not finish rendering.</h1>
          <p style={{ color: '#a9b6c5', lineHeight: 1.6 }}>Reload the page to try again. If this keeps happening, share the error below with the developer.</p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', padding: 12, borderRadius: 10, background: '#080b12', color: '#f3a7a7' }}>{String(this.state.error?.message || this.state.error)}</pre>
          <button onClick={() => window.location.reload()} style={{ padding: '10px 16px', border: 0, borderRadius: 10, background: '#55d6c2', color: '#08120f', fontWeight: 700, cursor: 'pointer' }}>Reload page</button>
        </section>
      </main>
    );
  }
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="skills" element={<AdminSkills />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppErrorBoundary>
          <Suspense fallback={<div className="min-h-screen grid place-items-center bg-bg-deep text-text-secondary" role="status">Loading page…</div>}>
            <AppRoutes />
          </Suspense>
        </AppErrorBoundary>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
