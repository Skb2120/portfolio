import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { GlassCard, GlassInput, GlassButton, GlassSelect, GlassTextarea, GlassModal, GlassBadge } from '../../components/ui/GlassCard';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';
import { Plus, Edit, Trash2, Search, Filter, ChevronLeft, ChevronRight, ExternalLink, Briefcase, Loader2, X, Save, Star, Zap, Shield, Globe, Code, Cpu, Wifi, HardDrive } from 'lucide-react';

const domainOptions = [
  { value: '', label: 'All Domains' },
  { value: 'Embedded', label: 'Embedded' },
  { value: 'IoT', label: 'IoT' },
  { value: 'Hardware', label: 'Hardware' },
  { value: 'Wireless', label: 'Wireless' },
  { value: 'Software', label: 'Software' },
  { value: 'Security', label: 'Security' }
];

const domainIcons = {
  Embedded: Cpu,
  IoT: Globe,
  Hardware: HardDrive,
  Wireless: Wifi,
  Software: Code,
  Security: Shield
};

export default function AdminServices() {
  const { user } = useAuth();
  const { success: showSuccess, error: showError } = useToast();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('');
  const [sortBy, setSortBy] = useState('-created_at');
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    domain: '',
    tech_stack: '',
    availability: true,
    price: '',
    timeline: '',
    features: '',
    icon: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 10,
        search,
        domain: domainFilter,
        sort: sortBy
      };
      const res = await adminApi.getServices(params);
      setServices(res.data.data || []);
      setTotalPages(res.data.meta?.total_pages || 1);
    } catch (err) {
      showError('Failed to load services');
    } finally {
      setLoading(false);
    }
  }, [page, search, domainFilter, sortBy, showError]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const handleOpenModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        title: service.title || '',
        description: service.description || '',
        domain: service.domain || '',
        tech_stack: (service.tech_stack || []).join(', '),
        availability: service.availability !== false,
        price: service.price || '',
        timeline: service.timeline || '',
        features: (service.features || []).join('\n'),
        icon: service.icon || ''
      });
    } else {
      setEditingService(null);
      setFormData({
        title: '',
        description: '',
        domain: '',
        tech_stack: '',
        availability: true,
        price: '',
        timeline: '',
        features: '',
        icon: ''
      });
    }
    setFormErrors({});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingService(null);
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.domain) errors.domain = 'Domain is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        domain: formData.domain,
        tech_stack: formData.tech_stack.split(',').map(s => s.trim()).filter(Boolean),
        availability: formData.availability,
        price: formData.price,
        timeline: formData.timeline,
        features: formData.features.split('\n').map(s => s.trim()).filter(Boolean),
        icon: formData.icon
      };

      if (editingService) {
        await adminApi.updateService(editingService.id, payload);
        showSuccess('Service updated successfully');
      } else {
        await adminApi.createService(payload);
        showSuccess('Service created successfully');
      }
      handleCloseModal();
      fetchServices();
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to save service');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await adminApi.deleteService(id);
      showSuccess('Service deleted');
      fetchServices();
    } catch (err) {
      showError('Failed to delete service');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-bg-deep py-8">
      {/* Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Header */}
        <motion.div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary font-display">Services Management</h1>
            <p className="text-text-secondary mt-1">Manage your freelance service offerings</p>
          </div>
          <motion.button
            onClick={() => handleOpenModal()}
            className="btn-primary flex items-center gap-2 magnetic"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            Add Service
          </motion.button>
        </motion.div>

        {/* Filters & Search */}
        <GlassCard className="p-4 mb-6" hover>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg glass border border-border-subtle focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none transition-all text-text-primary placeholder:text-text-muted"
              />
            </div>
            <GlassSelect
              label=""
              value={domainFilter}
              onChange={(e) => { setDomainFilter(e.target.value); setPage(1); }}
              options={domainOptions}
              className="w-full md:w-48"
            />
            <GlassSelect
              label=""
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
              options={[
                { value: '-created_at', label: 'Newest First' },
                { value: 'created_at', label: 'Oldest First' },
                { value: 'title', label: 'Title A-Z' },
                { value: '-title', label: 'Title Z-A' }
              ]}
              className="w-full md:w-40"
            />
          </div>
        </GlassCard>

        {/* Services Table */}
        <GlassCard className="overflow-hidden" hover={false}>
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto" />
            </div>
          ) : services.length === 0 ? (
            <div className="p-12 text-center">
              <Briefcase className="w-16 h-16 mx-auto text-text-muted mb-4 opacity-30" aria-hidden="true" />
              <p className="text-text-secondary mb-4">No services found</p>
              <motion.button
                onClick={() => handleOpenModal()}
                className="btn-primary inline-flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Create First Service
              </motion.button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full" role="grid">
                  <thead>
                    <tr className="border-b border-border-subtle bg-bg-elevated/50">
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Service</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Domain</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Tech Stack</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Pricing</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Created</th>
                      <th className="px-4 py-3 text-right text-text-muted text-xs font-medium uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {services.map((service, i) => {
                        const Icon = domainIcons[service.domain] || Briefcase;
                        return (
                          <motion.tr
                            key={service.id}
                            className="border-b border-border-subtle/50 hover:bg-bg-elevated/30 transition-colors"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ delay: i * 0.03 }}
                          >
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center badge-cyan">
                                  <Icon className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
                                </div>
                                <div>
                                  <p className="font-medium text-text-primary truncate max-w-xs">{service.title}</p>
                                  <p className="text-text-muted text-sm truncate max-w-xs">{service.description?.slice(0, 60)}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <GlassBadge variant="cyan" className="text-xs">{service.domain}</GlassBadge>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex flex-wrap gap-1">
                                {(service.tech_stack || []).slice(0, 3).map((tech, ti) => (
                                  <span key={ti} className="px-2 py-0.5 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded">
                                    {tech}
                                  </span>
                                ))}
                                {(service.tech_stack || []).length > 3 && (
                                  <span className="px-2 py-0.5 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded">
                                    +{(service.tech_stack || []).length - 3} more
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <span className="font-mono text-text-primary">{service.price || 'Custom'}</span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-2">
                                {service.availability ? (
                                  <GlassBadge variant="emerald" className="text-xs flex items-center gap-1">
                                    <Zap className="w-3 h-3" aria-hidden="true" />
                                    Available
                                  </GlassBadge>
                                ) : (
                                  <GlassBadge variant="magenta" className="text-xs">Unavailable</GlassBadge>
                                )}
                                {service.featured && (
                                  <GlassBadge variant="amber" className="text-xs flex items-center gap-1">
                                    <Star className="w-3 h-3" aria-hidden="true" />
                                    Featured
                                  </GlassBadge>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-4 text-text-secondary text-sm">
                              {new Date(service.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </td>
                            <td className="px-4 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <motion.button
                                  onClick={() => handleOpenModal(service)}
                                  className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  aria-label={`Edit ${service.title}`}
                                >
                                  <Edit className="w-4 h-4" aria-hidden="true" />
                                </motion.button>
                                <motion.button
                                  onClick={() => handleDelete(service.id)}
                                  className="p-2 glass rounded-lg text-text-muted hover:text-neon-red hover:border-neon-red/50 transition-all"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  aria-label={`Delete ${service.title}`}
                                >
                                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                                </motion.button>
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-4 py-4 border-t border-border-subtle flex items-center justify-between">
                  <p className="text-text-muted text-sm">
                    Page {page} of {totalPages} • {services.length} services
                  </p>
                  <div className="flex items-center gap-2">
                    <motion.button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              )}
            </>
          )}
        </GlassCard>
      </div>

      {/* Modal */}
      <GlassModal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingService ? 'Edit Service' : 'Add New Service'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <GlassInput
            label="Service Title *"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            error={formErrors.title}
            placeholder="Enter service title"
            required
          />

          <GlassSelect
            label="Domain *"
            value={formData.domain}
            onChange={(e) => setFormData(prev => ({ ...prev, domain: e.target.value }))}
            options={domainOptions.slice(1)}
            error={formErrors.domain}
          />

          <GlassTextarea
            label="Description *"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            error={formErrors.description}
            placeholder="Detailed service description..."
            rows={5}
          />

          <GlassTextarea
            label="Features (one per line)"
            value={formData.features}
            onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
            placeholder="Feature 1\nFeature 2\nFeature 3"
            rows={4}
          />

          <GlassInput
            label="Tech Stack (comma separated)"
            value={formData.tech_stack}
            onChange={(e) => setFormData(prev => ({ ...prev, tech_stack: e.target.value }))}
            placeholder="C++, FreeRTOS, ESP32, MQTT"
          />

          <div className="grid md:grid-cols-3 gap-5">
            <GlassInput
              label="Price"
              value={formData.price}
              onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
              placeholder="e.g., From $2,500"
            />
            <GlassInput
              label="Timeline"
              value={formData.timeline}
              onChange={(e) => setFormData(prev => ({ ...prev, timeline: e.target.value }))}
              placeholder="e.g., 4-8 weeks"
            />
            <GlassInput
              label="Icon (Lucide name)"
              value={formData.icon}
              onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
              placeholder="e.g., Cpu, Globe, Shield"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.availability}
                onChange={(e) => setFormData(prev => ({ ...prev, availability: e.target.checked }))}
                className="w-4 h-4 rounded glass border border-border-subtle text-neon-cyan focus:ring-neon-cyan focus:ring-2 appearance-none"
              />
              <span className="text-text-secondary">Available for booking</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
            <GlassButton type="button" variant="secondary" onClick={handleCloseModal}>
              Cancel
            </GlassButton>
            <GlassButton type="submit" variant="primary" loading={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 w-5 h-5" aria-hidden="true" />
                  {editingService ? 'Update Service' : 'Create Service'}
                </>
              )}
            </GlassButton>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}