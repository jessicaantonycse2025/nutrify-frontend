import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { PageTransition } from '../../components/MotionPrimitives';
import { useAuth } from '../../hooks/useAuth';
import { extractApiError } from '../../utils/apiAdapters';
import './LandingPage.css';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.registeredEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const session = await login({ email, password });
      const role = String(session.user?.role || '').toLowerCase();
      if (role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        const dest = location.state?.from?.pathname || '/dashboard';
        navigate(dest, { replace: true });
      }
    } catch (err) {
      setApiError(extractApiError(err, 'Invalid email or password.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="container auth-wrapper">
        <div className="auth-split">
          <div className="auth-visual">
            <img
              src="/images/hero-bowl.jpg"
              alt="Colorful nourish bowl"
              className="auth-visual__img"
            />
            <div className="auth-visual__overlay">
              <span className="eyebrow eyebrow--aubergine">
                <Sparkles size={13} />
                Welcome Back
              </span>
              <h2 style={{ fontSize: '2.2rem', marginTop: 18, color: '#fff' }}>
                Continue your nourishment streak.
              </h2>
            </div>

            <div className="auth-visual__overlay">
              <p style={{ color: 'rgba(253,251,247,0.84)', fontSize: '0.95rem' }}>
                Sign in to review your daily nutrition summary, browse verified foods,
                and explore your historical Food Journal.
              </p>
            </div>
          </div>

          <div className="auth-form-pane">
            <span className="eyebrow eyebrow--coral" style={{ alignSelf: 'flex-start' }}>
              Member Sign In
            </span>
            <h1 style={{ fontSize: '2rem', marginTop: 12 }}>Log in to NUTRIFY</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 6, marginBottom: 24 }}>
              Enter your registered email and password.
            </p>

            {apiError && (
              <div className="alert alert--error" style={{ marginBottom: 18 }}>
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="field">
                <label className="field__label" htmlFor="login-email">
                  Email Address
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Mail size={16} />
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    className={`input input--with-icon ${errors.email ? 'input--error' : ''}`}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                    }}
                  />
                </div>
                {errors.email && <span className="field__error">{errors.email}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="login-password">
                  Password
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`input input--with-icon input--with-action ${
                      errors.password ? 'input--error' : ''
                    }`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((p) => ({ ...p, password: '' }));
                    }}
                  />
                  <button
                    type="button"
                    className="field__toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.password && <span className="field__error">{errors.password}</span>}
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--lg"
                style={{ width: '100%', marginTop: 8 }}
                disabled={submitting}
              >
                {submitting ? <span className="spinner" /> : 'Sign In'}
              </button>
            </form>

            <div
              style={{
                marginTop: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                textAlign: 'center',
                fontSize: '0.92rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>
                New to NUTRIFY?{' '}
                <Link to="/register" style={{ fontWeight: 700, color: 'var(--coral-600)' }}>
                  Create an account
                </Link>
              </span>
              <span>
                Managing the food catalog?{' '}
                <Link to="/admin/login" style={{ fontWeight: 700, color: 'var(--aubergine-900)' }}>
                  Admin Login
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
