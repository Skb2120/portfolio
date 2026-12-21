import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Eye, Trash2, Mail, User, Clock, ChevronLeft, ChevronRight, Loader2, X, Reply, Flag, Archive } from 'lucide-react';
import { GlassCard, GlassButton, GlassModal, GlassSelect, GlassBadge, GlassInput, GlassTextarea } from '../../components/ui/GlassCard';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const statuses = ['New', 'Read', 'Contacted', 'Closed'];
const statusColors = {
  New: 'amber',
  Read: 'emerald',
  Contacted: 'cyan',
  Closed: 'magenta'
};

export default function AdminMessages() {
  const { success: showSuccess, error: showError } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewingMessage, setViewingMessage] = useState(null);
  const [replyData, setReplyData] = useState({ subject: '', body: '' });
  const [showReplyModal, setShowReplyModal] = useState(false);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await adminApi.getMessages({
        page: pagination.page,
        limit: pagination.limit,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: search || undefined
      });
      setMessages(res.data.data || []);
      setPagination(prev => ({ ...prev, ...res.data.pagination }));
    } catch (err) {
      const message = err.response?.data?.message || 'Could not load messages. Check your admin session and backend connection.';
      setLoadError(message);
      showError(message);
    }
    finally { setLoading(false); }
  }, [pagination.page, statusFilter, search, showError]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await adminApi.updateMessage(id, { status: newStatus });
      showSuccess('Status updated');
      fetchMessages();
    } catch (err) { showError('Failed to update status'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await adminApi.deleteMessage(id);
      showSuccess('Message deleted');
      fetchMessages();
    } catch (err) { showError('Failed to delete'); }
  };

  const handleView = (msg) => {
    setViewingMessage(msg);
    if (msg.status === 'New') {
      handleStatusChange(msg.id, 'Read');
    }
  };

  const handleReply = (msg) => {
    setReplyData({
      subject: `Re: ${msg.subject || 'Your inquiry'}`,
      body: `\n\n---\nOn ${new Date(msg.created_at).toLocaleString()}, ${msg.name} <${msg.email}> wrote:\n${msg.message}`
    });
    setShowReplyModal(true);
  };

  const handleSendReply = async () => {
    // In a real app, this would send an email
    showSuccess('Reply sent (simulated)');
    setShowReplyModal(false);
    handleStatusChange(viewingMessage.id, 'Contacted');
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
            <h1 className="text-3xl font-bold text-gradient-primary font-display">Messages</h1>
            <p className="text-text-secondary mt-1">Manage contact form submissions and inquiries</p>
          </div>
          <div className="flex gap-2">
            <span className="self-center text-text-muted text-sm">
              {pagination.total} message{pagination.total !== 1 ? 's' : ''}
            </span>
          </div>
        </motion.div>

        {/* Filters & Search */}
        <GlassCard className="p-4 mb-6" hover>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search messages..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPagination(prev => ({ ...prev, page: 1 })); }}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg glass border border-border-subtle focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none transition-all text-text-primary placeholder:text-text-muted"
              />
            </div>
            <GlassSelect
              label=""
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPagination(prev => ({ ...prev, page: 1 })); }}
              options={[{ value: 'all', label: 'All Status' }, ...statuses.map(s => ({ value: s, label: s }))]}
              className="w-full md:w-40"
            />
          </div>
        </GlassCard>

        {/* Messages Table */}
        <GlassCard className="overflow-hidden" hover={false}>
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan mx-auto" />
            </div>
          ) : loadError ? (
            <div className="p-12 text-center">
              <p className="text-rose-300 mb-4">{loadError}</p>
              <GlassButton variant="secondary" onClick={fetchMessages}>Retry loading messages</GlassButton>
            </div>
          ) : messages.length === 0 ? (
            <div className="p-12 text-center">
              <Mail className="w-16 h-16 mx-auto text-text-muted mb-4 opacity-30" aria-hidden="true" />
              <p className="text-text-secondary mb-4">No messages found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full" role="grid">
                  <thead>
                    <tr className="border-b border-border-subtle bg-bg-elevated/50">
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">From</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Subject</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-text-muted text-xs font-medium uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-right text-text-muted text-xs font-medium uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {messages.map((msg, i) => (
                        <motion.tr
                          key={msg.id}
                          className={`border-b border-border-subtle/50 hover:bg-bg-elevated/30 transition-colors ${msg.status === 'New' ? 'bg-neon-amber/5' : ''}`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center badge-cyan">
                                <User className="w-5 h-5 text-neon-cyan" aria-hidden="true" />
                              </div>
                              <div>
                                <p className="font-medium text-text-primary">{msg.name}</p>
                                <p className="text-text-muted text-sm">{msg.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 max-w-xs">
                            <p className="font-medium text-text-primary truncate">{msg.subject || 'No subject'}</p>
                            <p className="text-text-secondary text-sm truncate mt-0.5">{msg.message?.slice(0, 80)}...</p>
                          </td>
                          <td className="px-4 py-4">
                            <GlassSelect
                              value={msg.status}
                              onChange={(e) => handleStatusChange(msg.id, e.target.value)}
                              options={statuses.map(s => ({ value: s, label: s }))}
                              className="w-36"
                            />
                          </td>
                          <td className="px-4 py-4 text-text-secondary text-sm whitespace-nowrap">
                            {new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <motion.button
                                onClick={() => handleView(msg)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`View message from ${msg.name}`}
                              >
                                <Eye className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                              <motion.button
                                onClick={() => handleReply(msg)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-emerald hover:border-neon-emerald/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Reply to ${msg.name}`}
                              >
                                <Reply className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                              <motion.button
                                onClick={() => handleDelete(msg.id)}
                                className="p-2 glass rounded-lg text-text-muted hover:text-neon-red hover:border-neon-red/50 transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Delete message from ${msg.name}`}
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
              {pagination.totalPages > 1 && (
                <div className="px-4 py-4 border-t border-border-subtle flex items-center justify-between">
                  <p className="text-text-muted text-sm">
                    Page {pagination.page} of {pagination.totalPages}
                  </p>
                  <div className="flex items-center gap-2">
                    <motion.button
                      onClick={() => setPagination(prev => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
                      disabled={pagination.page === 1}
                      className="p-2 glass rounded-lg text-text-muted hover:text-neon-cyan disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      onClick={() => setPagination(prev => ({ ...prev, page: Math.min(pagination.totalPages, prev.page + 1) }))}
                      disabled={pagination.page === pagination.totalPages}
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

      {/* View Message Modal */}
      <GlassModal
        isOpen={!!viewingMessage}
        onClose={() => setViewingMessage(null)}
        title="Message Details"
        size="lg"
      >
        {viewingMessage && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4 p-4 glass rounded-xl">
              <div>
                <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-1">From</p>
                <p className="font-medium text-text-primary">{viewingMessage.name}</p>
              </div>
              <div>
                <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-1">Email</p>
                <a href={`mailto:${viewingMessage.email}`} className="text-neon-cyan hover:underline">{viewingMessage.email}</a>
              </div>
              <div>
                <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-1">Status</p>
                <GlassBadge variant={statusColors[viewingMessage.status] || 'cyan'}>
                  {viewingMessage.status}
                </GlassBadge>
              </div>
              <div className="md:col-span-2">
                <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-1">Subject</p>
                <p className="font-medium text-text-primary">{viewingMessage.subject || 'No subject'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-1">Received</p>
                <p className="text-text-secondary">{new Date(viewingMessage.created_at).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2">Message</p>
              <div className="p-4 glass rounded-xl whitespace-pre-wrap text-text-secondary leading-relaxed">
                {viewingMessage.message}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
              <GlassButton variant="secondary" onClick={() => handleReply(viewingMessage)}>
                <Reply className="mr-2 w-4 h-4" aria-hidden="true" />
                Reply
              </GlassButton>
              <GlassButton variant="secondary" onClick={() => handleStatusChange(viewingMessage.id, 'Contacted')}>
                <Flag className="mr-2 w-4 h-4" aria-hidden="true" />
                Mark Contacted
              </GlassButton>
              <GlassButton variant="ghost" onClick={() => setViewingMessage(null)}>
                Close
              </GlassButton>
            </div>
          </div>
        )}
      </GlassModal>

      {/* Reply Modal */}
      <GlassModal
        isOpen={showReplyModal}
        onClose={() => setShowReplyModal(false)}
        title="Send Reply"
        size="lg"
      >
        <form onSubmit={(e) => { e.preventDefault(); handleSendReply(); }} className="space-y-5" noValidate>
          <GlassInput
            label="To"
            value={viewingMessage?.email || ''}
            readOnly
            className="bg-bg-elevated/50"
          />
          <GlassInput
            label="Subject"
            value={replyData.subject}
            onChange={(e) => setReplyData(prev => ({ ...prev, subject: e.target.value }))}
          />
          <GlassTextarea
            label="Message"
            value={replyData.body}
            onChange={(e) => setReplyData(prev => ({ ...prev, body: e.target.value }))}
            rows={8}
            placeholder="Type your reply here..."
          />
          <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
            <GlassButton type="button" variant="secondary" onClick={() => setShowReplyModal(false)}>
              Cancel
            </GlassButton>
            <GlassButton type="submit" variant="primary">
              <Reply className="mr-2 w-5 h-5" aria-hidden="true" />
              Send Reply
            </GlassButton>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}
