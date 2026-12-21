import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Pencil, Plus, Trash2, X, Loader2, Save, ArrowUpDown, Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { GlassButton, GlassCard, GlassInput, GlassSelect, GlassBadge, GlassModal, GlassTextarea } from '../../components/ui/GlassCard';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';

const emptySkill = { name: '', category: '', level: 0, icon: '', description: '' };

const categoryOptions = [
  { value: '', label: 'Select Category' },
  { value: 'Embedded & Firmware', label: 'Embedded & Firmware' },
  { value: 'Microcontrollers', label: 'Microcontrollers' },
  { value: 'Connectivity & Protocols', label: 'Connectivity & Protocols' },
  { value: 'Hardware Design', label: 'Hardware Design' },
  { value: 'Cloud & Backend', label: 'Cloud & Backend' },
  { value: 'Web & Mobile', label: 'Web & Mobile' }
];

const levelOptions = Array.from({ length: 101 }, (_, i) => i).map(i => ({ value: i, label: `${i}%` }));

export default function AdminSkills() {
  const { error: showError, success: showSuccess } = useToast();
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptySkill);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'category', direction: 'asc' });
  const [filterCategory, setFilterCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadSkills = useCallback(async () => {
    setLoadError('');
    try {
      const res = await adminApi.getSkills({ page, limit: 20, sort: `${sortConfig.direction === 'asc' ? '' : '-'}${sortConfig.key}`, category: filterCategory });
      setSkills(res.data.data || []);
      setTotalPages(res.data.meta?.total_pages || 1);

      // Extract unique categories
      const allSkillsRes = await adminApi.getSkills({ limit: 500 });
      const allSkills = allSkillsRes.data.data || [];
      const uniqueCats = [...new Set(allSkills.map(s => s.category).filter(Boolean))];
      setCategories(uniqueCats);
    } catch (error) {
      const message = error.response?.data?.message || 'Could not load skills. Check your admin session and backend connection.';
      setLoadError(message);
      showError(message);
    } finally {
      setLoading(false);
    }
  }, [showError, page, sortConfig, filterCategory]);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  const resetForm = () => {
    setForm(emptySkill);
    setEditingId(null);
    setShowModal(false);
  };

  const handleOpenModal = (skill = null) => {
    if (skill) {
      setEditingId(skill.id);
      setForm({
        name: skill.name,
        category: skill.category,
        level: skill.level,
        icon: skill.icon || '',
        description: skill.description || ''
      });
    } else {
      setEditingId(null);
      setForm(emptySkill);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const data = { ...form, level: Number(form.level) };
      if (editingId) {
        await adminApi.updateSkill(editingId, data);
        showSuccess('Skill updated');
      } else {
        await adminApi.createSkill(data);
        showSuccess('Skill added');
      }
      resetForm();
      await loadSkills();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save skill');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;
    try {
      await adminApi.deleteSkill(id);
      showSuccess('Skill deleted');
      await loadSkills();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to delete skill');
    }
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
    setPage(1);
  };

  const sortedSkills = [...skills].sort((a, b) => {
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const getLevelColor = (level) => {
    if (level >= 90) return 'emerald';
    if (level >= 75) return 'cyan';
    if (level >= 60) return 'amber';
    return 'magenta';
  };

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
            <h1 className="text-3xl font-bold text-gradient-primary font-display">Skills Management</h1>
            <p className="text-text-secondary mt-1">Manage technical skills and proficiency levels</p>
          </div>
          <motion.button
            onClick={() => handleOpenModal()}
            className="btn-primary flex items-center gap-2 magnetic"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            Add Skill
          </motion.button>
        </motion.div>

        {/* Filters */}
        <GlassCard className="p-4 mb-6" hover>
          <div className="flex flex-col md:flex-row gap-4">
            <GlassSelect
              label=""
              value={filterCategory}
              onChange={(e) => { setFilterCategory(e.target.value); setPage(1); }}
              options={[{ value: 'all', label: 'All Categories' }, ...categories.map(c => ({ value: c, label: c }))]}
              className="w-full md:w-56"
            />
            <div className="flex-1" />
            <span className="self-center text-text-muted text-sm">
              {skills.length} skill{skills.length !== 1 ? 's' : ''} • Page {page} of {totalPages}
            </span>
          </div>
        </GlassCard>

        {/* Skills Grid */}
        <GlassCard className="overflow-hidden" hover={false}>
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto" />
            </div>
          ) : loadError ? (
            <div className="p-12 text-center">
              <p className="text-rose-300 mb-4">{loadError}</p>
              <GlassButton variant="secondary" onClick={loadSkills}>Retry loading skills</GlassButton>
            </div>
          ) : skills.length === 0 ? (
            <div className="p-12 text-center">
              <Code className="w-16 h-16 mx-auto text-text-muted mb-4 opacity-30" aria-hidden="true" />
              <p className="text-text-secondary mb-4">No skills added yet</p>
              <motion.button
                onClick={() => handleOpenModal()}
                className="btn-primary inline-flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Create First Skill
              </motion.button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full" role="grid">
                  <thead>
                    <tr className="border-b border-border-subtle bg-bg-elevated/50">
                      <th className="px-4 py-3 text-left">
                        <motion.button
                          onClick={() => handleSort('name')}
                          className="flex items-center gap-1 text-text-muted text-xs font-medium uppercase tracking-wider hover:text-neon-cyan transition-colors"
                        >
                          Skill <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </motion.button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <motion.button
                          onClick={() => handleSort('category')}
                          className="flex items-center gap-1 text-text-muted text-xs font-medium uppercase tracking-wider hover:text-neon-cyan transition-colors"
                        >
                          Category <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </motion.button>
                      </th>
                      <th className="px-4 py-3 text-left">
                        <motion.button
                          onClick={() => handleSort('level')}
                          className="flex items-center gap-1 text-text-muted text-xs font-medium uppercase tracking-wider hover:text-neon-cyan transition-colors"
                        >
                          Level <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </motion.button>
                      </th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Description</th>
                      <th className="px-4 py-3 text-right text-text-muted text-xs font-medium uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {sortedSkills.map((skill, i) => (
                        <motion.tr
                          key={skill.id}
                          className="border-b border-border-subtle/50 hover:bg-bg-elevated/30 transition-colors"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <Code className="w-5 h-5 text-neon-cyan flex-shrink-0" aria-hidden="true" />
                              <p className="font-medium text-text-primary truncate max-w-xs">{skill.name}</p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <GlassBadge variant="cyan" className="text-xs">{skill.category}</GlassBadge>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-24 h-2 bg-bg-elevated rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full bg-gradient-to-r ${
                                    getLevelColor(skill.level) === 'emerald' ? 'from-neon-emerald to-neon-cyan' :
                                    getLevelColor(skill.level) === 'cyan' ? 'from-neon-cyan to-neon-emerald' :
                                    getLevelColor(skill.level) === 'amber' ? 'from-neon-amber to-neon-emerald' :
                                    'from-neon-magenta to-neon-cyan'
                                  }`}
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                              <span className={`font-mono font-bold text-sm ${getLevelColor(skill.level) === 'emerald' ? 'text-neon-emerald' : getLevelColor(skill.level) === 'cyan' ? 'text-neon-cyan' : getLevelColor(skill.level) === 'amber' ? 'text-neon-amber' : 'text-neon-magenta'}`}>
                                {skill.level}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-text-secondary text-sm truncate max-w-md">
                            {skill.description || '—'}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <motion.button
                                onClick={() => handleOpenModal(skill)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Edit ${skill.name}`}
                              >
                                <Pencil className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                              <motion.button
                                onClick={() => handleDelete(skill.id)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-red hover:border-neon-red/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Delete ${skill.name}`}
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
        title={editingId ? 'Edit Skill' : 'Add New Skill'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <GlassInput
            label="Skill Name *"
            value={form.name}
            onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., C++, FreeRTOS, ESP32"
            required
          />

          <GlassSelect
            label="Category *"
            value={form.category}
            onChange={(e) => setForm(prev => ({ ...prev, category: e.target.value }))}
            options={categoryOptions}
            required
          />

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Proficiency Level *</label>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="100"
                value={form.level}
                onChange={(e) => setForm(prev => ({ ...prev, level: Number(e.target.value) }))}
                className="w-full h-2 bg-bg-elevated rounded-lg appearance-none accent-neon-cyan cursor-pointer"
              />
              <div className="flex justify-between text-xs text-text-muted mt-1">
                <span>0%</span>
                <span className="font-mono text-neon-cyan">{form.level}%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          <GlassInput
            label="Icon (Lucide name, optional)"
            value={form.icon}
            onChange={(e) => setForm(prev => ({ ...prev, icon: e.target.value }))}
            placeholder="e.g., Cpu, Code, Globe, Wifi"
          />

          <GlassTextarea
            label="Description (optional)"
            value={form.description}
            onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Brief description of this skill..."
            rows={3}
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
            <GlassButton type="button" variant="secondary" onClick={handleCloseModal}>
              Cancel
            </GlassButton>
            <GlassButton type="submit" variant="primary" loading={saving}>
              {saving ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 w-5 h-5" aria-hidden="true" />
                  {editingId ? 'Update Skill' : 'Add Skill'}
                </>
              )}
            </GlassButton>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}
