import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const hideToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const success = useCallback((message) => showToast(message, 'success'), [showToast]);
  const error = useCallback((message) => showToast(message, 'error'), [showToast]);
  const info = useCallback((message) => showToast(message, 'info'), [showToast]);
  const warning = useCallback((message) => showToast(message, 'warning'), [showToast]);

  return (
    <ToastContext.Provider value={{ toasts, showToast, hideToast, success, error, info, warning }}>
      {children}
      <AnimatePresence>
        {toasts.map(toast => (
          <Toast key={toast.id} {...toast} onClose={hideToast} />
        ))}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

function Toast({ id, message, type, onClose }) {
  const configs = {
    success: {
      bg: 'bg-neon-emerald/20 border-neon-emerald/50',
      icon: CheckCircle,
      iconColor: 'text-neon-emerald',
      title: 'Success'
    },
    error: {
      bg: 'bg-neon-red/20 border-neon-red/50',
      icon: AlertCircle,
      iconColor: 'text-neon-red',
      title: 'Error'
    },
    info: {
      bg: 'bg-neon-cyan/20 border-neon-cyan/50',
      icon: Info,
      iconColor: 'text-neon-cyan',
      title: 'Info'
    },
    warning: {
      bg: 'bg-neon-amber/20 border-neon-amber/50',
      icon: AlertTriangle,
      iconColor: 'text-neon-amber',
      title: 'Warning'
    }
  };

  const config = configs[type] || configs.info;
  const Icon = config.icon;

  return (
    <motion.div
      className={`fixed top-4 right-4 z-50 flex items-start gap-3 px-4 py-3.5 rounded-xl glass-strong border ${config.bg} shadow-glow-cyan`}
      style={{ minWidth: '320px', maxWidth: '420px' }}
      initial={{ opacity: 0, x: 100, y: -20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 100, y: -20 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
    >
      <div className="flex items-center gap-3 flex-1">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${config.iconColor}/20`}>
          <Icon className={`w-5 h-5 ${config.iconColor}`} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-text-primary text-sm">{config.title}</p>
          <p className="text-text-secondary text-sm mt-0.5">{message}</p>
        </div>
        <motion.button
          onClick={() => onClose(id)}
          className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors flex-shrink-0"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </div>
      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 rounded-b-xl"
        style={{ background: `linear-gradient(90deg, var(--color-cyan), var(--color-emerald))` }}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 5000, ease: 'linear' }}
      />
    </motion.div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}