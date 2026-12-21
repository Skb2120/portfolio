import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { LayoutDashboard, Code, Box, Briefcase, Mail, TrendingUp, MessageSquare, ArrowUpRight, Users, Cpu, Globe, Shield, BarChart3, Activity } from 'lucide-react';
import { GlassCard, GlassBadge, GlassButton } from '../../components/ui/GlassCard';
import { adminApi } from '../../services/api';

const metricCards = [
  { title: 'Total Skills', key: 'totalSkills', icon: Code, color: 'cyan', trend: '+12%', trendIcon: ArrowUpRight },
  { title: 'Total Projects', key: 'totalProjects', icon: Box, color: 'emerald', trend: '+8%', trendIcon: ArrowUpRight },
  { title: 'Total Services', key: 'totalServices', icon: Briefcase, color: 'amber', trend: '+5%', trendIcon: ArrowUpRight },
  { title: 'Total Messages', key: 'totalMessages', icon: Mail, color: 'magenta', trend: '+23%', trendIcon: ArrowUpRight },
  { title: 'Unread Messages', key: 'unreadMessages', icon: MessageSquare, color: 'red', trend: '3 new', trendIcon: Activity },
];

const quickStats = [
  { label: 'Active Projects', value: '12', icon: Cpu, color: 'cyan' },
  { label: 'IoT Devices', value: '1,247', icon: Globe, color: 'emerald' },
  { label: 'API Requests/day', value: '45.2K', icon: Activity, color: 'amber' },
  { label: 'Uptime', value: '99.9%', icon: Shield, color: 'magenta' }
];

const fallbackMetrics = { totalSkills: 55, totalProjects: 3, totalServices: 6, totalMessages: 0, unreadMessages: 0 };
const fallbackProjects = [
  { id: 'demo-environment-monitor', title: 'Connected Environment Monitor', domain: 'IoT', featured: true, created_at: new Date().toISOString() },
  { id: 'demo-lorawan-tracker', title: 'LoRaWAN Asset Tracker', domain: 'Wireless', featured: false, created_at: new Date().toISOString() },
  { id: 'demo-energy-monitor', title: 'Smart Energy Monitor', domain: 'Embedded', featured: false, created_at: new Date().toISOString() }
];

export default function AdminDashboard() {
  const { ref: dashboardRef, isInView } = useInView({ once: true, margin: '-100px' });
  const [metrics, setMetrics] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentMessages, setRecentMessages] = useState([]);
  const [recentProjects, setRecentProjects] = useState([]);
  const [demoMode, setDemoMode] = useState(false);
  const [loadWarning, setLoadWarning] = useState('');

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setLoadWarning('');
    try {
      const response = await adminApi.getDashboard();
      const dashboard = response.data.data || {};
      setMetrics(dashboard);
      setRecentMessages(dashboard.recentMessages || []);
      setRecentProjects(dashboard.recentProjects || []);
      setDemoMode(response.data.mode === 'demo');
    } catch {
      setMetrics(fallbackMetrics);
      setRecentMessages([]);
      setRecentProjects(fallbackProjects);
      setDemoMode(true);
      setLoadWarning('Dashboard data is temporarily unavailable. Showing sample portfolio data; check the backend connection and refresh.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

  useEffect(() => {
    if (isInView) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.metric-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
        gsap.fromTo('.quick-stat', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.section-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.4 });
      }, dashboardRef.current);
      return () => ctx.revert();
    }
  }, [isInView, dashboardRef]);

  if (loading) return (
    <div className="p-8 text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto mb-4" />
      <p className="text-text-muted">Loading dashboard...</p>
    </div>
  );

  return (
    <div className="space-y-8" ref={dashboardRef}>
      {/* Header */}
      <motion.div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gradient-primary font-display">Dashboard</h1>
          <p className="text-text-secondary mt-1">Overview of your portfolio management system</p>
        </div>
        <div className="flex gap-3">
          <GlassButton variant="ghost" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" /> Export Report
          </GlassButton>
          <GlassButton variant="primary" size="sm" onClick={fetchDashboard}>
            <LayoutDashboard className="w-4 h-4 mr-2" /> Refresh
          </GlassButton>
        </div>
      </motion.div>

      {(demoMode || loadWarning) && (
        <div role="status" className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-sm text-amber-100">
          {loadWarning || 'Demo mode: sample data and edits are saved locally on this backend. Configure Supabase to share records across deployments.'}
        </div>
      )}

      {/* Metric Cards */}
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        {metricCards.map((card, i) => {
          const Icon = card.icon;
          const TrendIcon = card.trendIcon;
          const value = metrics[card.key] || 0;
          const colorClasses = {
            cyan: { badge: 'badge-cyan', glow: 'from-neon-cyan to-neon-emerald', icon: 'text-neon-cyan' },
            emerald: { badge: 'badge-emerald', glow: 'from-neon-emerald to-neon-cyan', icon: 'text-neon-emerald' },
            amber: { badge: 'badge-amber', glow: 'from-neon-amber to-neon-emerald', icon: 'text-neon-amber' },
            magenta: { badge: 'badge-magenta', glow: 'from-neon-magenta to-neon-cyan', icon: 'text-neon-magenta' },
            red: { badge: 'badge-magenta', glow: 'from-neon-red to-neon-amber', icon: 'text-neon-red' }
          }[card.color] || { badge: 'badge-cyan', glow: 'from-neon-cyan to-neon-emerald', icon: 'text-neon-cyan' };

          return (
            <GlassCard key={card.key} className="metric-card p-5 relative overflow-hidden group" hover>
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-text-secondary text-sm font-medium mb-1">{card.title}</p>
                  <div className="text-3xl lg:text-4xl font-bold text-text-primary font-display">{value.toLocaleString()}</div>
                  <div className="flex items-center gap-1 mt-2 text-xs font-medium text-neon-emerald">
                    <TrendIcon className="w-3 h-3" aria-hidden="true" />
                    <span>{card.trend}</span>
                    <span className="text-text-muted">vs last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-2xl glass flex items-center justify-center badge-${card.color} group-hover:border-neon-cyan/50 transition-all`}>
                  <Icon className={`w-6 h-6 ${colorClasses.icon}`} aria-hidden="true" />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Quick Stats Row */}
      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        {quickStats.map((stat, i) => {
          const colorClasses = {
            cyan: { badge: 'badge-cyan', icon: 'text-neon-cyan' },
            emerald: { badge: 'badge-emerald', icon: 'text-neon-emerald' },
            amber: { badge: 'badge-amber', icon: 'text-neon-amber' },
            magenta: { badge: 'badge-magenta', icon: 'text-neon-magenta' }
          }[stat.color];

          return (
            <GlassCard key={stat.label} className="quick-stat p-5 text-center hover-enabled" hover>
              <div className={`w-12 h-12 rounded-2xl glass flex items-center justify-center mx-auto mb-3 badge-${stat.color}`}>
                <stat.icon className={`w-6 h-6 ${colorClasses.icon}`} aria-hidden="true" />
              </div>
              <div className="text-3xl font-bold text-text-primary font-display mb-1">{stat.value}</div>
              <div className="text-text-secondary text-sm font-medium">{stat.label}</div>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Main Content Grid */}
      <motion.div className="grid lg:grid-cols-3 gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        {/* Recent Messages */}
        <GlassCard className="lg:col-span-2 section-card p-6 flex flex-col" hover>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center badge-cyan">
                <MessageSquare className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary">Recent Messages</h3>
                <p className="text-text-muted text-sm">{recentMessages.filter(m => m.status === 'New').length} unread</p>
              </div>
            </div>
            <GlassButton variant="ghost" size="sm" onClick={() => window.location.href = '/admin/messages'}>
              View All
            </GlassButton>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {recentMessages.length === 0 ? (
              <div className="text-center py-8 text-text-muted">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" aria-hidden="true" />
                <p>No messages yet</p>
              </div>
            ) : (
              recentMessages.map((msg, i) => (
                <motion.div
                  key={msg.id || i}
                  className="flex items-start gap-3 p-3 glass rounded-xl hover:bg-bg-elevated transition-colors group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 badge-cyan">
                    <MessageSquare className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-text-primary truncate">{msg.name}</p>
                      <span className="text-text-muted text-xs whitespace-nowrap">
                        {new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-text-secondary text-sm truncate mt-0.5">{msg.subject || msg.message?.slice(0, 80)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <GlassBadge variant={msg.status === 'New' ? 'amber' : msg.status === 'Read' ? 'emerald' : 'cyan'} className="text-xs">
                        {msg.status}
                      </GlassBadge>
                      {msg.project && <GlassBadge variant="cyan" className="text-xs">{msg.project}</GlassBadge>}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </GlassCard>

        {/* Recent Projects */}
        <GlassCard className="section-card p-6 flex flex-col" hover>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center badge-emerald">
                <Box className="w-5 h-5 text-neon-emerald" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary">Recent Projects</h3>
                <p className="text-text-muted text-sm">{recentProjects.length} total</p>
              </div>
            </div>
            <GlassButton variant="ghost" size="sm" onClick={() => window.location.href = '/admin/projects'}>
              View All
            </GlassButton>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {recentProjects.length === 0 ? (
              <div className="text-center py-8 text-text-muted">
                <Box className="w-12 h-12 mx-auto mb-3 opacity-30" aria-hidden="true" />
                <p>No projects yet</p>
              </div>
            ) : (
              recentProjects.map((proj, i) => (
                <motion.div
                  key={proj.id || i}
                  className="flex items-center gap-3 p-3 glass rounded-xl hover:bg-bg-elevated transition-colors group"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 badge-emerald">
                    <Cpu className="w-5 h-5 text-neon-emerald" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-text-primary truncate">{proj.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {proj.domain && <GlassBadge variant="cyan" className="text-xs">{proj.domain}</GlassBadge>}
                      {proj.featured && <GlassBadge variant="amber" className="text-xs">Featured</GlassBadge>}
                    </div>
                    <p className="text-text-muted text-xs mt-1">
                      {new Date(proj.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </GlassCard>
      </motion.div>

      {/* System Health / Activity */}
      <motion.div className="grid md:grid-cols-2 gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <GlassCard className="section-card p-6" hover>
          <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
            System Health
          </h3>
          <div className="space-y-4">
            {[
              { label: 'API Response Time', value: '127ms', status: 'good', threshold: '< 200ms' },
              { label: 'Database Connections', value: '12/100', status: 'good', threshold: '< 80%' },
              { label: 'Memory Usage', value: '45%', status: 'good', threshold: '< 70%' },
              { label: 'Error Rate (24h)', value: '0.02%', status: 'good', threshold: '< 1%' },
              { label: 'SSL Certificate', value: 'Valid', status: 'good', threshold: 'Expires in 89 days' }
            ].map((item, i) => (
              <motion.div key={item.label} className="flex items-center justify-between p-3 glass rounded-xl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div>
                  <p className="font-medium text-text-primary">{item.label}</p>
                  <p className="text-text-muted text-sm">{item.threshold}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`font-mono text-text-primary ${item.status === 'good' ? 'text-neon-emerald' : 'text-neon-amber'}`}>{item.value}</span>
                  <div className={`w-2 h-2 rounded-full ${item.status === 'good' ? 'bg-neon-emerald' : 'bg-neon-amber'}`} aria-hidden="true" />
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="section-card p-6" hover>
          <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-neon-emerald" aria-hidden="true" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add Project', icon: Box, href: '/admin/projects', color: 'cyan' },
              { label: 'New Service', icon: Briefcase, href: '/admin/services', color: 'emerald' },
              { label: 'Manage Skills', icon: Code, href: '/admin/skills', color: 'amber' },
              { label: 'View Messages', icon: MessageSquare, href: '/admin/messages', color: 'magenta' },
              { label: 'Settings', icon: LayoutDashboard, href: '/admin/settings', color: 'cyan' },
              { label: 'Analytics', icon: BarChart3, href: '#', color: 'emerald' }
            ].map((action, i) => (
              <motion.a
                key={action.label}
                href={action.href}
                className={`p-4 glass rounded-xl text-center hover-enabled group transition-all ${action.color === 'cyan' ? 'hover:border-neon-cyan/50' : action.color === 'emerald' ? 'hover:border-neon-emerald/50' : action.color === 'amber' ? 'hover:border-neon-amber/50' : 'hover:border-neon-magenta/50'}`}
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
              >
                <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center mx-auto mb-2 badge-${action.color} group-hover:border-neon-cyan/50 transition-all`}>
                  <action.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-text-primary">{action.label}</p>
              </motion.a>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
