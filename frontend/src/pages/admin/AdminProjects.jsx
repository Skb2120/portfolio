import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { GlassCard, GlassInput, GlassButton, GlassSelect, GlassTextarea, GlassModal, GlassBadge } from '../../components/ui/GlassCard';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';
import { Plus, Edit, Trash2, Search, Filter, ChevronLeft, ChevronRight, ExternalLink, Github, Loader2, X, Upload, Image, FileText, Save, Star } from 'lucide-react';

const domainOptions = [
  { value: '', label: 'All Domains' },
  { value: 'Embedded Systems', label: 'Embedded Systems' },
  { value: 'IoT', label: 'IoT' },
  { value: 'Hardware', label: 'Hardware' },
  { value: 'Wireless', label: 'Wireless' },
  { value: 'Software', label: 'Software' },
  { value: 'Security', label: 'Security' }
];

export default function AdminProjects() {
  const { user } = useAuth();
  const { success: showSuccess, error: showError } = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('');
  const [sortBy, setSortBy] = useState('-created_at');
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    short_description: '',
    domain: '',
    tech_stack: '',
    github_url: '',
    project_url: '',
    image_url: '',
    featured: false,
    highlights: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 10,
        search,
        domain: domainFilter,
        sort: sortBy
      };
      const res = await adminApi.getProjects(params);
      setProjects(res.data.data || []);
      setTotalPages(res.data.meta?.total_pages || 1);
    } catch (err) {
      showError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, [page, search, domainFilter, sortBy, showError]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title || '',
        description: project.description || '',
        short_description: project.short_description || '',
        domain: project.domain || '',
        tech_stack: (project.tech_stack || []).join(', '),
        github_url: project.github_url || '',
        project_url: project.project_url || '',
        image_url: project.image_url || '',
        featured: project.featured || false,
        highlights: (project.highlights || []).join('\n')
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        description: '',
        short_description: '',
        domain: '',
        tech_stack: '',
        github_url: '',
        project_url: '',
        image_url: '',
        featured: false,
        highlights: ''
      });
    }
    setFormErrors({});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProject(null);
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
        short_description: formData.short_description,
        domain: formData.domain,
        tech_stack: formData.tech_stack.split(',').map(s => s.trim()).filter(Boolean),
        github_url: formData.github_url,
        project_url: formData.project_url,
        image_url: formData.image_url,
        featured: formData.featured,
        highlights: formData.highlights.split('\n').map(s => s.trim()).filter(Boolean)
      };

      if (editingProject) {
        await adminApi.updateProject(editingProject.id, payload);
        showSuccess('Project updated successfully');
      } else {
        await adminApi.createProject(payload);
        showSuccess('Project created successfully');
      }
      handleCloseModal();
      fetchProjects();
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to save project');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await adminApi.deleteProject(id);
      showSuccess('Project deleted');
      fetchProjects();
    } catch (err) {
      showError('Failed to delete project');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showError('Image must be less than 5MB');
      return;
    }
    setImageUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminApi.uploadImage(formData);
      setFormData(prev => ({ ...prev, image_url: res.data.data.url }));
      showSuccess('Image uploaded');
    } catch (err) {
      try {
        const imageUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not read image'));
          reader.readAsDataURL(file);
        });
        setFormData(prev => ({ ...prev, image_url: imageUrl }));
        showSuccess('Image added to this project');
      } catch {
        showError('Could not read the selected image');
      }
    } finally {
      setImageUploading(false);
      e.target.value = '';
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
            <h1 className="text-3xl font-bold text-gradient-primary font-display">Projects Management</h1>
            <p className="text-text-secondary mt-1">Manage your portfolio projects</p>
          </div>
          <motion.button
            onClick={() => handleOpenModal()}
            className="btn-primary flex items-center gap-2 magnetic"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            Add Project
          </motion.button>
        </motion.div>

        {/* Filters & Search */}
        <GlassCard className="p-4 mb-6" hover>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search projects..."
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

        {/* Projects Table */}
        <GlassCard className="overflow-hidden" hover={false}>
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto" />
            </div>
          ) : projects.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-16 h-16 mx-auto text-text-muted mb-4 opacity-30" aria-hidden="true" />
              <p className="text-text-secondary mb-4">No projects found</p>
              <motion.button
                onClick={() => handleOpenModal()}
                className="btn-primary inline-flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Create First Project
              </motion.button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full" role="grid">
                  <thead>
                    <tr className="border-b border-border-subtle bg-bg-elevated/50">
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Project</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Domain</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Tech Stack</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Links</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Created</th>
                      <th className="px-4 py-3 text-right text-text-muted text-xs font-medium uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {projects.map((project, i) => (
                        <motion.tr
                          key={project.id}
                          className="border-b border-border-subtle/50 hover:bg-bg-elevated/30 transition-colors"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              {project.image_url && (
                                <img
                                  src={project.image_url}
                                  alt=""
                                  className="w-10 h-10 rounded-lg object-cover glass"
                                />
                              )}
                              <div>
                                <p className="font-medium text-text-primary truncate max-w-xs">{project.title}</p>
                                <p className="text-text-muted text-sm truncate max-w-xs">{project.short_description || project.description?.slice(0, 60)}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <GlassBadge variant="cyan" className="text-xs">{project.domain}</GlassBadge>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex flex-wrap gap-1">
                              {(project.tech_stack || []).slice(0, 3).map((tech, ti) => (
                                <span key={ti} className="px-2 py-0.5 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded">
                                  {tech}
                                </span>
                              ))}
                              {(project.tech_stack || []).length > 3 && (
                                <span className="px-2 py-0.5 text-xs font-mono text-text-muted bg-bg-elevated/50 border border-border-subtle rounded">
                                  +{(project.tech_stack || []).length - 3} more
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              {project.github_url && (
                                <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-neon-cyan transition-colors" aria-label="GitHub">
                                  <Github className="w-4 h-4" aria-hidden="true" />
                                </a>
                              )}
                              {project.project_url && (
                                <a href={project.project_url} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-neon-emerald transition-colors" aria-label="Live Demo">
                                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              {project.featured && (
                                <GlassBadge variant="amber" className="text-xs flex items-center gap-1">
                                  <Star className="w-3 h-3" aria-hidden="true" />
                                  Featured
                                </GlassBadge>
                              )}
                              {!project.featured && (
                                <span className="text-text-muted text-xs">Normal</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-text-secondary text-sm">
                            {new Date(project.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <motion.button
                                onClick={() => handleOpenModal(project)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Edit ${project.title}`}
                              >
                                <Edit className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                              <motion.button
                                onClick={() => handleDelete(project.id)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-red hover:border-neon-red/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Delete ${project.title}`}
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-4 py-4 border-t border-border-subtle flex items-center justify-between">
                  <p className="text-text-muted text-sm">
                    Page {page} of {totalPages} • {projects.length} projects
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
        title={editingProject ? 'Edit Project' : 'Add New Project'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <GlassInput
            label="Project Title *"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            error={formErrors.title}
            placeholder="Enter project title"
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
            label="Short Description"
            value={formData.short_description}
            onChange={(e) => setFormData(prev => ({ ...prev, short_description: e.target.value }))}
            placeholder="Brief summary for card display (1-2 sentences)"
            rows={3}
          />

          <GlassTextarea
            label="Full Description *"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            error={formErrors.description}
            placeholder="Detailed project description..."
            rows={5}
          />

          <GlassTextarea
            label="Highlights (one per line)"
            value={formData.highlights}
            onChange={(e) => setFormData(prev => ({ ...prev, highlights: e.target.value }))}
            placeholder="Key achievement 1\nKey achievement 2\nKey achievement 3"
            rows={4}
          />

          <GlassInput
            label="Tech Stack (comma separated)"
            value={formData.tech_stack}
            onChange={(e) => setFormData(prev => ({ ...prev, tech_stack: e.target.value }))}
            placeholder="C++, FreeRTOS, ESP32, MQTT, LoRaWAN"
          />

          <div className="grid md:grid-cols-2 gap-5">
            <GlassInput
              label="GitHub URL"
              value={formData.github_url}
              onChange={(e) => setFormData(prev => ({ ...prev, github_url: e.target.value }))}
              placeholder="https://github.com/username/repo"
            />
            <GlassInput
              label="Live Demo URL"
              value={formData.project_url}
              onChange={(e) => setFormData(prev => ({ ...prev, project_url: e.target.value }))}
              placeholder="https://project-demo.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Project Image</label>
            <div className="flex items-center gap-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="flex-1 px-4 py-3 rounded-lg glass border border-border-subtle focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none transition-all text-text-primary"
                disabled={imageUploading}
              />
              {formData.image_url && (
                <a href={formData.image_url} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm flex items-center gap-1">
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  View Current
                </a>
              )}
              {imageUploading && <Loader2 className="animate-spin w-5 h-5 text-neon-cyan" aria-hidden="true" />}
            </div>
            {formData.image_url && (
              <div className="mt-2 flex items-center gap-2">
                <img src={formData.image_url} alt="Preview" className="w-16 h-16 rounded-lg object-cover glass" />
                <span className="text-text-muted text-sm">Current image</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 rounded glass border border-border-subtle text-neon-cyan focus:ring-neon-cyan focus:ring-2 appearance-none"
              />
              <span className="text-text-secondary">Featured Project</span>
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
                  {editingProject ? 'Update Project' : 'Create Project'}
                </>
              )}
            </GlassButton>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}
