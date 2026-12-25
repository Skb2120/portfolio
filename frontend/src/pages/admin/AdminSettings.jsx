import React, { useCallback, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { GlassCard, GlassInput, GlassButton, GlassTextarea, GlassSelect, GlassBadge } from '../../components/ui/GlassCard';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';
import { Loader2, Save, Bell, Shield, Palette, Globe, Database, Moon, Sun, Monitor } from 'lucide-react';

const defaultSettings = {
  site_name: 'SKB Portfolio',
  site_description: 'Embedded Systems & IoT Engineer',
  contact_email: 'contact@skb.dev',
  social_github: 'https://github.com',
  social_linkedin: 'https://linkedin.com',
  social_twitter: '',
  theme: 'system',
  accent_color: 'cyan',
  animations_enabled: true,
  analytics_id: '',
  maintenance_mode: false
};

const preferenceKeys = [
  'theme', 'accent_color', 'animations_enabled', 'analytics_id',
  'maintenance_mode', 'notify_new_message', 'notify_project_inquiry',
  'notify_weekly_digest', 'notify_security_alerts'
];

const toBackendSettings = settings => ({
  name: settings.site_name,
  bio: settings.site_description,
  email: settings.contact_email,
  github_url: settings.social_github,
  linkedin_url: settings.social_linkedin,
  twitter_url: settings.social_twitter
});

const toPreferences = settings => Object.fromEntries(
  preferenceKeys
    .filter(key => Object.prototype.hasOwnProperty.call(settings, key))
    .map(key => [key, settings[key]])
);

const themeOptions = [
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun }
];

const accentColorOptions = [
  { value: 'cyan', label: 'Cyan', color: 'bg-neon-cyan' },
  { value: 'emerald', label: 'Emerald', color: 'bg-neon-emerald' },
  { value: 'amber', label: 'Amber', color: 'bg-neon-amber' },
  { value: 'magenta', label: 'Magenta', color: 'bg-neon-magenta' }
];

export default function AdminSettings() {
  const { user } = useAuth();
  const { success: showSuccess, error: showError } = useToast();
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [formErrors, setFormErrors] = useState({});

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await adminApi.getSettings();
      const savedPreferences = JSON.parse(localStorage.getItem('admin_settings') || '{}');
      const data = response.data.data || {};
      setSettings({
        ...defaultSettings,
        ...toPreferences(savedPreferences),
        site_name: data.name ?? defaultSettings.site_name,
        site_description: data.bio ?? defaultSettings.site_description,
        contact_email: data.email ?? defaultSettings.contact_email,
        social_github: data.github_url ?? defaultSettings.social_github,
        social_linkedin: data.linkedin_url ?? defaultSettings.social_linkedin,
        social_twitter: data.twitter_url ?? defaultSettings.social_twitter
      });
    } catch (error) {
      const message = error.response?.data?.message || 'Could not load settings from the backend.';
      setLoadError(message);
      showError(message);
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (formErrors[name]) setFormErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await adminApi.updateSettings(toBackendSettings(settings));
      localStorage.setItem('admin_settings', JSON.stringify(toPreferences(settings)));
      const data = response.data.data || {};
      setSettings(prev => ({
        ...prev,
        site_name: data.name ?? prev.site_name,
        site_description: data.bio ?? prev.site_description,
        contact_email: data.email ?? prev.contact_email,
        social_github: data.github_url ?? prev.social_github,
        social_linkedin: data.linkedin_url ?? prev.social_linkedin,
        social_twitter: data.twitter_url ?? prev.social_twitter
      }));
      showSuccess('Settings saved successfully');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save settings to the backend.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (window.confirm('Reset all settings to defaults?')) {
      setSaving(true);
      try {
        const response = await adminApi.updateSettings(toBackendSettings(defaultSettings));
        localStorage.removeItem('admin_settings');
        const data = response.data.data || {};
        setSettings({
          ...defaultSettings,
          site_name: data.name ?? defaultSettings.site_name,
          site_description: data.bio ?? defaultSettings.site_description,
          contact_email: data.email ?? defaultSettings.contact_email,
          social_github: data.github_url ?? defaultSettings.social_github,
          social_linkedin: data.linkedin_url ?? defaultSettings.social_linkedin,
          social_twitter: data.twitter_url ?? defaultSettings.social_twitter
        });
        showSuccess('Settings reset successfully');
      } catch (error) {
        showError(error.response?.data?.message || 'Failed to reset settings in the backend.');
      } finally {
        setSaving(false);
      }
    }
  };

  if (!user) return null;
  if (loading) return (
    <div className="min-h-screen bg-bg-deep flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan" />
    </div>
  );

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'integrations', label: 'Integrations', icon: Database },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  return (
    <div className="min-h-screen bg-bg-deep py-8">
      {/* Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container max-w-5xl">
        {/* Header */}
        <motion.div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary font-display">Settings</h1>
            <p className="text-text-secondary mt-1">Portfolio details save to the backend; preferences stay in this browser.</p>
          </div>
          <div className="flex gap-3">
            <GlassButton variant="secondary" onClick={handleReset}>
              Reset to Defaults
            </GlassButton>
            <GlassButton variant="primary" onClick={handleSave} loading={saving}>
              <Save className="mr-2 w-5 h-5" aria-hidden="true" />
              Save Changes
            </GlassButton>
          </div>
        </motion.div>

        {loadError && (
          <div className="mb-6 rounded-xl border border-neon-red/30 bg-neon-red/5 p-4 text-sm text-rose-300" role="alert">
            <p>{loadError}</p>
            <GlassButton variant="secondary" className="mt-3" onClick={loadSettings}>Retry loading settings</GlassButton>
          </div>
        )}

        {/* Tab Navigation */}
        <GlassCard className="p-1 mb-6" hover={false}>
          <div className="flex gap-1" role="tablist">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-neon-cyan to-neon-emerald text-bg-deep shadow-glow-cyan'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* General Tab */}
            {activeTab === 'general' && (
              <GlassCard className="p-6 space-y-6" hover>
                <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                  <Globe className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
                  General Settings
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <GlassInput
                    label="Site Name *"
                    name="site_name"
                    value={settings.site_name}
                    onChange={handleChange}
                    placeholder="SKB Portfolio"
                    required
                  />
                  <GlassInput
                    label="Contact Email *"
                    name="contact_email"
                    type="email"
                    value={settings.contact_email}
                    onChange={handleChange}
                    placeholder="contact@skb.dev"
                    required
                  />
                </div>

                <GlassTextarea
                  label="Site Description"
                  name="site_description"
                  value={settings.site_description}
                  onChange={handleChange}
                  placeholder="Brief description for SEO and social sharing"
                  rows={3}
                />

                <div className="pt-4 border-t border-border-subtle">
                  <h3 className="text-sm font-semibold text-text-secondary mb-4">Social Links</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <GlassInput
                      label="GitHub URL"
                      name="social_github"
                      value={settings.social_github}
                      onChange={handleChange}
                      placeholder="https://github.com/username"
                    />
                    <GlassInput
                      label="LinkedIn URL"
                      name="social_linkedin"
                      value={settings.social_linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/username"
                    />
                    <GlassInput
                      label="Twitter/X URL"
                      name="social_twitter"
                      value={settings.social_twitter}
                      onChange={handleChange}
                      placeholder="https://twitter.com/username"
                    />
                  </div>
                </div>
              </GlassCard>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <GlassCard className="p-6 space-y-6" hover>
                  <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                    <Palette className="w-5 h-5 text-neon-emerald" aria-hidden="true" />
                    Theme & Colors
                  </h2>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-3">Theme Mode</label>
                    <div className="grid grid-cols-3 gap-3">
                      {themeOptions.map(opt => {
                        const Icon = opt.icon;
                        return (
                          <motion.button
                            key={opt.value}
                            onClick={() => handleChange({ target: { name: 'theme', value: opt.value } })}
                            className={`p-4 rounded-xl glass border-2 transition-all flex flex-col items-center gap-2 ${
                              settings.theme === opt.value
                                ? 'border-neon-cyan bg-neon-cyan/10'
                                : 'border-border-subtle hover:border-neon-cyan/50'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Icon className={`w-6 h-6 ${settings.theme === opt.value ? 'text-neon-cyan' : 'text-text-muted'}`} aria-hidden="true" />
                            <span className="font-medium text-sm">{opt.label}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-3">Accent Color</label>
                    <div className="flex flex-wrap gap-3">
                      {accentColorOptions.map(opt => (
                        <motion.button
                          key={opt.value}
                          onClick={() => handleChange({ target: { name: 'accent_color', value: opt.value } })}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl glass border-2 transition-all min-w-[140px] ${
                            settings.accent_color === opt.value
                              ? 'border-neon-cyan shadow-glow-cyan'
                              : 'border-border-subtle hover:border-neon-cyan/50'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className={`w-4 h-4 rounded-full ${opt.color}`} aria-hidden="true" />
                          <span className="font-medium text-sm">{opt.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 glass rounded-xl">
                    <div>
                      <p className="font-medium text-text-primary">Animations & Transitions</p>
                      <p className="text-text-muted text-sm">Enable smooth animations throughout the site</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="animations_enabled"
                        checked={settings.animations_enabled}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-bg-elevated peer-focus:ring-4 peer-focus:ring-neon-cyan/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-cyan"></div>
                    </label>
                  </div>
                </GlassCard>

                {/* Live Preview */}
                <GlassCard className="p-6" hover>
                  <h3 className="text-lg font-bold text-text-primary mb-4">Live Preview</h3>
                  <div className="p-4 glass rounded-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Primary Button</span>
                      <GlassButton variant="primary" size="sm">Primary</GlassButton>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Secondary Button</span>
                      <GlassButton variant="secondary" size="sm">Secondary</GlassButton>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Badge</span>
                      <GlassBadge variant={settings.accent_color}>Sample Badge</GlassBadge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Card</span>
                      <GlassCard className="px-4 py-2 text-sm">Sample Card Content</GlassCard>
                    </div>
                  </div>
                </GlassCard>
              </div>
            )}

            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
              <GlassCard className="p-6 space-y-6" hover>
                <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                  <Database className="w-5 h-5 text-neon-amber" aria-hidden="true" />
                  Third-Party Integrations
                </h2>

                <GlassInput
                  label="Google Analytics ID"
                  name="analytics_id"
                  value={settings.analytics_id}
                  onChange={handleChange}
                  placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX-X"
                />

                <div className="pt-4 border-t border-border-subtle">
                  <h3 className="text-sm font-semibold text-text-secondary mb-2">Backend connection</h3>
                  <p className="text-text-muted text-sm">
                    Supabase and Firebase credentials are managed in backend environment variables, not in browser settings.
                  </p>
                </div>
              </GlassCard>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <GlassCard className="p-6 space-y-6" hover>
                <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                  <Shield className="w-5 h-5 text-neon-red" aria-hidden="true" />
                  Security Settings
                </h2>

                <div className="flex items-center justify-between p-4 glass rounded-xl">
                  <div>
                    <p className="font-medium text-text-primary">Maintenance Mode</p>
                    <p className="text-text-muted text-sm">Show maintenance page to visitors</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="maintenance_mode"
                      checked={settings.maintenance_mode}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-bg-elevated peer-focus:ring-4 peer-focus:ring-neon-red/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-red"></div>
                  </label>
                </div>

                <div className="pt-4 border-t border-border-subtle">
                  <h3 className="text-sm font-semibold text-text-secondary mb-4">Admin Access</h3>
                  <p className="text-text-muted text-sm">
                    Admin authorization is controlled by the backend `ADMIN_EMAILS` environment variable.
                  </p>
                </div>
              </GlassCard>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <GlassCard className="p-6 space-y-6" hover>
                <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                  <Bell className="w-5 h-5 text-neon-amber" aria-hidden="true" />
                  Notification Preferences
                </h2>

                {[
                  { name: 'notify_new_message', label: 'New Contact Messages', desc: 'Email notification when someone submits the contact form' },
                  { name: 'notify_project_inquiry', label: 'Project Inquiries', desc: 'Email when a project inquiry is received' },
                  { name: 'notify_weekly_digest', label: 'Weekly Analytics Digest', desc: 'Weekly summary of portfolio views and metrics' },
                  { name: 'notify_security_alerts', label: 'Security Alerts', desc: 'Immediate notifications for security events' }
                ].map(item => (
                  <div key={item.name} className="flex items-center justify-between p-4 glass rounded-xl">
                    <div className="flex-1">
                      <p className="font-medium text-text-primary">{item.label}</p>
                      <p className="text-text-muted text-sm">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name={item.name}
                        checked={settings[item.name] !== false}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-bg-elevated peer-focus:ring-4 peer-focus:ring-neon-amber/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-amber"></div>
                    </label>
                  </div>
                ))}
              </GlassCard>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}