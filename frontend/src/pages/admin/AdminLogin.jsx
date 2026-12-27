import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { GlassCard, GlassInput, GlassButton } from '../../components/ui/GlassCard';
import { useToast } from '../../context/ToastContext';
import { Mail, Lock, LogIn, Loader2, Cpu, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { API_URL } from '../../services/api';

function getAuthErrorMessage(code) {
  switch (code) {
    case 'EMAIL_NOT_FOUND':
    case 'INVALID_PASSWORD':
    case 'INVALID_LOGIN_CREDENTIALS':
      return 'Invalid email or password.';
    case 'USER_DISABLED':
      return 'This Firebase account has been disabled.';
    case 'TOO_MANY_ATTEMPTS_TRY_LATER':
      return 'Too many sign-in attempts. Try again later.';
    case 'OPERATION_NOT_ALLOWED':
      return 'Email/password sign-in is not enabled for this Firebase project.';
    case 'API_KEY_INVALID':
      return 'Firebase authentication is misconfigured. Check the frontend Firebase API key.';
    default:
      return 'Firebase sign-in failed. Check the account and Firebase configuration.';
  }
}

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { error: showError, success: showSuccess } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigationTimer = useRef(null);

  const from = location.state?.from?.pathname || '/admin/dashboard';

  useEffect(() => () => window.clearTimeout(navigationTimer.current), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoginSuccess(false);
    window.clearTimeout(navigationTimer.current);
    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '')
        .split(',')
        .map(value => value.trim().toLowerCase())
        .filter(Boolean);

      if (!adminEmails.includes(normalizedEmail)) {
        throw new Error('Unauthorized: Admin access required');
      }
      if (!password) throw new Error('Enter your Firebase password.');

      const firebaseApiKey = import.meta.env.VITE_FIREBASE_API_KEY;
      if (!firebaseApiKey) {
        throw new Error('Firebase is not configured. Set VITE_FIREBASE_API_KEY in the frontend environment.');
      }

      const signInResponse = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(firebaseApiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: normalizedEmail, password, returnSecureToken: true }),
          signal: AbortSignal.timeout(10000)
        }
      );
      const session = await signInResponse.json().catch(() => ({}));
      if (!signInResponse.ok || !session.idToken || !session.refreshToken) {
        throw new Error(getAuthErrorMessage(session.error?.message));
      }

      const validationResponse = await fetch(`${API_URL}/admin/session`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.idToken}` },
        signal: AbortSignal.timeout(90000)
      });
      const validation = await validationResponse.json().catch(() => ({}));
      if (!validationResponse.ok) {
        throw new Error(validation.message || 'The backend rejected this admin account. Check Firebase and ADMIN_EMAILS configuration.');
      }

      const userData = {
        email: validation.user?.email || session.email || normalizedEmail,
        uid: validation.user?.uid || session.localId
      };
      login({
        idToken: session.idToken,
        refreshToken: session.refreshToken,
        expiresIn: session.expiresIn
      }, userData);
      setLoginSuccess(true);
      showSuccess('Welcome back, SKB-Admin!');
      navigationTimer.current = window.setTimeout(() => navigate(from, { replace: true }), 480);
    } catch (err) {
      const message = err.name === 'TimeoutError'
        ? 'Sign-in timed out. Check your network and try again.'
        : err instanceof TypeError
          ? 'Could not connect to Firebase or the backend. Check the network and backend status.'
          : err.message || 'Sign-in failed.';
      setError(message);
      setLoginSuccess(false);
      showError(message);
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
                error={error}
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
                type={showPassword ? 'text' : 'password'}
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
              <GlassButton
                type="submit"
                variant="primary"
                className={`login-submit-button inline-flex w-full items-center justify-center gap-2 ${loginSuccess ? 'is-success' : ''}`}
                size="lg"
                disabled={loading || loginSuccess}
                aria-busy={loading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <motion.span
                  key={loginSuccess ? 'success' : loading ? 'loading' : 'idle'}
                  className="inline-flex items-center"
                  initial={{ opacity: 0, scale: 0.7, rotate: -16 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                >
                  {loading
                    ? <Loader2 className="login-button-icon h-5 w-5 animate-spin" aria-hidden="true" />
                    : loginSuccess
                      ? <CheckCircle2 className="login-button-icon h-5 w-5" aria-hidden="true" />
                      : <LogIn className="login-button-icon h-5 w-5" aria-hidden="true" />}
                </motion.span>
                <span>{loading ? 'Signing in...' : loginSuccess ? 'Signed in' : 'Sign In'}</span>
              </GlassButton>
            </motion.div>
            {loginSuccess && (
              <motion.p
                className="login-success-note"
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                Secure session ready. Opening your dashboard...
              </motion.p>
            )}
          </form>

          <motion.div
            className="mt-8 pt-6 border-t border-border-subtle text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-text-muted text-sm">
              Sign in with an enabled Firebase account authorized for admin access.
            </p>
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