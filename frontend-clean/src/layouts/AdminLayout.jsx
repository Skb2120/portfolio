import React from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Code, Box, Briefcase, Mail, Settings, LogOut, Menu, X, ChevronRight, Cpu, Bell, User } from 'lucide-react';

const navItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/skills', label: 'Skills', icon: Code },
  { path: '/admin/projects', label: 'Projects', icon: Box },
  { path: '/admin/services', label: 'Services', icon: Briefcase },
  { path: '/admin/messages', label: 'Messages', icon: Mail },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    window.location.href = '/admin/login';
  };

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-bg-deep relative">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
      </div>

      {/* Mobile Sidebar Toggle */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden glass-strong p-2 rounded-lg"
        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        aria-label={mobileSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        whileTap={{ scale: 0.9 }}
      >
        {mobileSidebarOpen ? <X className="w-6 h-6 text-text-primary" /> : <Menu className="w-6 h-6 text-text-primary" />}
      </button>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 z-40 h-full glass-strong border-r border-border-subtle transition-all duration-300 md:translate-x-0 ${sidebarOpen ? 'w-64' : 'w-20'} ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative`}
        initial={{ width: sidebarOpen ? '16rem' : '5rem' }}
        animate={{ width: sidebarOpen ? '16rem' : '5rem' }}
        style={{ backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)' }}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-border-subtle">
            <Link to="/admin/dashboard" className="flex items-center gap-3" aria-label="Admin Dashboard">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-emerald flex items-center justify-center flex-shrink-0">
                <Cpu className="w-6 h-6 text-bg-deep" aria-hidden="true" />
              </div>
              {sidebarOpen && <span className="font-bold text-xl text-gradient-primary font-display">Admin</span>}
            </Link>
            <button
              className="md:hidden p-1 text-text-muted hover:text-text-primary transition-colors"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close sidebar"
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-4 px-2 overflow-y-auto" aria-label="Admin navigation">
            <ul className="space-y-1" role="list">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-neon-cyan/10 to-neon-emerald/10 text-text-primary border-l-4 border-neon-cyan'
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                      whileHover={{ x: sidebarOpen ? 2 : 0 }}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                        isActive ? 'bg-gradient-to-r from-neon-cyan to-neon-emerald' : 'glass'
                      }`}>
                        <Icon className={`w-5 h-5 ${isActive ? 'text-bg-deep' : 'text-text-secondary'}`} aria-hidden="true" />
                      </div>
                      {sidebarOpen && <span className="font-medium">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Divider */}
            <div className="my-4 border-t border-border-subtle" />

            {/* User Menu */}
            <div className="px-2">
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-all ${!sidebarOpen ? 'justify-center' : ''}`}>
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
                </div>
                {sidebarOpen && (
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-text-primary truncate">{user.email || 'Admin'}</p>
                    <p className="text-xs text-text-muted">Administrator</p>
                  </div>
                )}
              </div>
            </div>

            {/* Logout */}
            <div className="pt-2">
              <button
                onClick={handleLogout}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all text-text-secondary hover:text-neon-red hover:bg-neon-red/10 ${sidebarOpen ? '' : 'justify-center'}`}
                whileHover={{ x: sidebarOpen ? -2 : 0 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0">
                  <LogOut className="w-5 h-5" aria-hidden="true" />
                </div>
                {sidebarOpen && <span className="font-medium">Logout</span>}
              </button>
            </div>
          </nav>

          {/* Toggle Button */}
          <button
            className="p-3 border-t border-border-subtle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className={`w-5 h-5 text-text-muted transition-transform duration-300 ${sidebarOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={`md:ml-64 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <div className="p-6 md:p-8 pt-16">
          <Outlet />
        </div>
      </main>
    </div>
  );
}