import React from 'react';
import { motion } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';

export function GlassCard({ children, className = '', hover = true, glow = false, strong = false, ...props }) {
  return (
    <motion.div
      className={`${strong ? 'glass-strong' : 'glass-card'} ${hover ? 'hover-enabled' : ''} ${glow ? 'neon-border' : ''} ${className}`}
      {...props}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      whileTap={hover ? { scale: 0.99 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export function GlassPanel({ children, className = '', strong = false, ...props }) {
  return (
    <div className={`${strong ? 'glass-strong' : 'glass'} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function GlassModal({ isOpen, onClose, children, className = '', title, size = 'md' }) {
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-[90vw]'
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        aria-hidden="true"
      />
      <motion.div
        className={`relative ${sizes[size]} w-full max-h-[90vh] overflow-y-auto ${className} glass-strong`}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {title && (
          <div className="flex items-center justify-between p-6 border-b border-border-subtle sticky top-0 bg-bg-glass-strong backdrop-blur-xl z-10">
            <h2 id="modal-title" className="text-xl font-bold text-gradient-primary font-display">{title}</h2>
            <motion.button
              onClick={onClose}
              className="glass rounded-full p-2 text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          </div>
        )}
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function GlassInput({ label, error, icon: Icon, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-2">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
        <input
          className={`w-full px-4 py-3 rounded-lg glass border border-border-subtle focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none transition-all duration-150 ${
            Icon ? 'pl-10' : ''
          } ${error ? 'border-neon-red/50' : ''}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-neon-red">{error}</p>}
    </div>
  );
}

export function GlassSelect({ label, options, error, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-2">{label}</label>
      )}
      <select
        className="w-full px-4 py-3 rounded-lg glass border border-border-subtle focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none transition-all duration-150 appearance-none bg-bg-glass"
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-neon-red">{error}</p>}
    </div>
  );
}

export function GlassTextarea({ label, error, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-2">{label}</label>
      )}
      <textarea
        className="w-full px-4 py-3 rounded-lg glass border border-border-subtle focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none transition-all duration-150 resize-none bg-bg-glass"
        {...props}
      />
      {error && <p className="mt-1 text-sm text-neon-red">{error}</p>}
    </div>
  );
}

export function GlassButton({ children, variant = 'primary', className = '', disabled, loading, size = 'md', ...props }) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      className={`${variants[variant]} ${sizes[size]} ${className} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.02 } : undefined}
      whileTap={!disabled && !loading ? { scale: 0.98 } : undefined}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" aria-hidden="true" />
          Loading...
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}

// Export additional components
export function GlassBadge({ children, variant = 'cyan', className = '', ...props }) {
  const variants = {
    cyan: 'badge-cyan',
    emerald: 'badge-emerald',
    amber: 'badge-amber',
    magenta: 'badge-magenta'
  };
  return <span className={`badge ${variants[variant]} ${className}`} {...props}>{children}</span>;
}

export function GlassTag({ children, removable, onRemove, className = '', ...props }) {
  return (
    <span className={`badge badge-cyan flex items-center gap-1.5 ${className}`} {...props}>
      {children}
      {removable && (
        <button
          onClick={onRemove}
          className="p-0.5 rounded hover:bg-white/10 transition-colors"
          aria-label={`Remove ${children}`}
        >
          <X className="w-3 h-3" aria-hidden="true" />
        </button>
      )}
    </span>
  );
}

export function GlassDivider({ className = '', ...props }) {
  return <hr className={`border-border-subtle ${className}`} {...props} />;
}

export function GlassTooltip({ children, content, position = 'top', className = '' }) {
  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  return (
    <div className="relative inline-block" {...props}>
      {children}
      <motion.div
        className={`absolute ${positions[position]} glass-strong px-3 py-1.5 rounded-lg text-sm text-text-primary whitespace-nowrap z-10 pointer-events-none`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.15 }}
      >
        {content}
        <div className={`absolute w-0 h-0 border-4 ${
          position === 'top' ? 'border-t-transparent border-b-neon-cyan/80 bottom-[-8px]' :
          position === 'bottom' ? 'border-b-transparent border-t-neon-cyan/80 top-[-8px]' :
          position === 'left' ? 'border-l-transparent border-r-neon-cyan/80 right-[-8px]' :
          'border-r-transparent border-l-neon-cyan/80 left-[-8px]'
        }`} />
      </motion.div>
    </div>
  );
}