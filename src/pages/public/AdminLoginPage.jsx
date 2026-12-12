import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { PageTransition } from '../../components/MotionPrimitives';
import { useAuth } from '../../hooks/useAuth';
import { extractApiError } from '../../utils/apiAdapters';
import './LandingPage.css';

export function AdminLoginPage() {
  const { loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Enter a valid administrator email.';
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
      await loginAsAdmin({ email, password });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setApiError(extractApiError(err, 'Admin authentication failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="container auth-wrapper">
        <div className="auth-split">
          <div
            className="auth-visual"
            style={{
              background: 'linear-gradient(155deg, #1b0c1a 0%, #2d162b 58%, #1a5e3a 100%)',
            }}
          >
            <img
              src="/images/editorial-plate.jpg"
              alt="Fresh produce and botanical ingredients"
              className="auth-visual__img"
              style={{ opacity: 0.25 }}
            />
            <div className="auth-visual__overlay">
              <span className="eyebrow eyebrow--aubergine">
                <ShieldCheck size={14} />
                Restricted Console
              </span>
              <h2 style={{ fontSize: '2.2rem', marginTop: 18, color: '#fff' }}>
                NUTRIFY Admin Studio
              </h2>
            </div>

            <div className="auth-visual__overlay">
              <p style={{ color: 'rgba(253,251,247,0.82)', fontSize: '0.95rem' }}>
                Authenticates through the standard NUTRIFY login endpoint and verifies
                that your account carries the <code style={{ color: 'var(--butter-300)' }}>admin</code> role.
              </p>
            </div>
          </div>

          <div className="auth-form-pane">
            <span className="eyebrow eyebrow--aubergine" style={{ background: 'var(--aubergine-100)', color: 'var(--aubergine-900)', borderColor: 'var(--aubergine-200)', alignSelf: 'flex-start' }}>
              <ShieldCheck size={14} />
              Administrator Sign In
            </span>
            <h1 style={{ fontSize: '2rem', marginTop: 12 }}>Admin Portal Access</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 6, marginBottom: 24 }}>
              Sign in with your administrator credentials to manage the food catalog.
            </p>

            {apiError && (
              <div className="alert alert--error" style={{ marginBottom: 18 }}>
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="field">
                <label className="field__label" htmlFor="admin-email">
                  Admin Email
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Mail size={16} />
                  </span>
                  <input
                    id="admin-email"
                    type="email"
                    className={`input input--with-icon ${errors.email ? 'input--error' : ''}`}
                    placeholder="admin@nutrify.app"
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
                <label className="field__label" htmlFor="admin-password">
                  Password
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`input input--with-icon input--with-action ${
                      errors.password ? 'input--error' : ''
                    }`}
                    placeholder="Enter administrator password"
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
                className="btn btn--aubergine btn--lg"
                style={{ width: '100%', marginTop: 8 }}
                disabled={submitting}
              >
                {submitting ? <span className="spinner" /> : 'Verify & Enter Console'}
              </button>
            </form>

            <p style={{ marginTop: 22, textAlign: 'center', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Looking for member tracking?{' '}
              <Link to="/login" style={{ fontWeight: 700, color: 'var(--coral-600)' }}>
                Member Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
