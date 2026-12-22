import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { GlassCard, GlassInput, GlassButton } from '../../components/ui/GlassCard';
import { useToast } from '../../context/ToastContext';
import { Mail, Lock, LogIn, Loader2, Cpu, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { error: showError, success: showSuccess } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/admin/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || 'admin@skb.com')
        .split(',')
        .map(value => value.trim().toLowerCase())
        .filter(Boolean);

      if (!adminEmails.includes(normalizedEmail)) {
        throw new Error('Unauthorized: Admin access required');
      }

      const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
      if (!apiKey) throw new Error('Firebase sign-in is not configured. Set VITE_FIREBASE_API_KEY in frontend/.env.local.');

      const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password, returnSecureToken: true })
      });
      const result = await response.json();
      if (!response.ok) {
        const code = result.error?.message;
        const message = code === 'EMAIL_NOT_FOUND' || code === 'INVALID_PASSWORD' || code === 'INVALID_LOGIN_CREDENTIALS'
          ? 'Email or password is incorrect.'
          : code === 'USER_DISABLED'
            ? 'This Firebase account is disabled.'
            : code === 'TOO_MANY_ATTEMPTS_TRY_LATER'
              ? 'Too many sign-in attempts. Please try again later.'
              : 'Firebase sign-in failed. Check the account and Firebase project configuration.';
        throw new Error(message);
      }

      const userData = { email: result.email, uid: result.localId };

      const apiUrl = import.meta.env.VITE_API_URL || (import.meta.env.PROD
        ? 'https://portfolio-4wy1.onrender.com/api'
        : 'http://localhost:5000/api');
      const sessionResponse = await fetch(`${apiUrl}/admin/session`, {
        method: 'POST',
          headers: { Authorization: `Bearer ${result.idToken}` }
      });
      const sessionResult = await sessionResponse.json();
      if (!sessionResponse.ok) {
        throw new Error(sessionResult.message || 'The server could not verify this admin account.');
      }

      login({ idToken: result.idToken, refreshToken: result.refreshToken, expiresIn: result.expiresIn }, userData);
      showSuccess('Welcome back, Admin!');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-bg-deep">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-bg-deep" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-emerald/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,229,255,0.08)_1px,transparent_0)] bg-[size:60px_60px] opacity-50" />
      </div>

      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <GlassCard className="p-8 lg:p-10" strong>
          <div className="text-center mb-10">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-emerald flex items-center justify-center mx-auto mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            >
              <Cpu className="w-9 h-9 text-bg-deep" aria-hidden="true" />
            </motion.div>
            <motion.h1 className="text-3xl font-bold text-gradient-primary font-display mb-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              Admin Login
            </motion.h1>
            <motion.p className="text-text-secondary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              Secure access to portfolio management
            </motion.p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <GlassInput
                label="Admin Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@skb.com"
                icon={Mail}
                required
                autoComplete="email"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <GlassInput
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                icon={Lock}
                required
                autoComplete="current-password"
              />
            </motion.div>

            {error && (
              <motion.div
                className="p-3 rounded-lg glass border border-neon-red/30 text-neon-red text-sm flex items-center gap-2 bg-neon-red/5"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                {error}
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <GlassButton type="submit" variant="primary" className="w-full" size="lg" loading={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                {loading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 w-5 h-5" aria-hidden="true" />
                    Sign In
                  </>
                )}
              </GlassButton>
            </motion.div>
          </form>

          <motion.div
            className="mt-8 pt-6 border-t border-border-subtle text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-text-muted text-sm">Sign in with your authorized Firebase account.</p>
          </motion.div>
        </GlassCard>

        <motion.p
          className="text-center text-text-muted text-sm mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a href="/" className="text-neon-cyan hover:text-neon-cyan-bright hover:underline flex items-center gap-1 justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Portfolio
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
}
