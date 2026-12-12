import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff, Lock, Mail, Ruler, Scale, Sparkles, User } from 'lucide-react';
import { PageTransition } from '../../components/MotionPrimitives';
import { useAuth } from '../../hooks/useAuth';
import { extractApiError } from '../../utils/apiAdapters';
import './LandingPage.css';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    password: '',
    height: '',
    weight: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    const ageNum = Number(form.age);
    if (!form.age || !Number.isFinite(ageNum) || ageNum < 10 || ageNum > 120) {
      next.age = 'Enter a valid age (10–120).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    const heightNum = Number(form.height);
    if (!form.height || !Number.isFinite(heightNum) || heightNum <= 0) {
      next.height = 'Enter a valid height.';
    }
    const weightNum = Number(form.weight);
    if (!form.weight || !Number.isFinite(weightNum) || weightNum <= 0) {
      next.weight = 'Enter a valid weight.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register(form);
      setSuccessMsg('Account created successfully! Redirecting you to sign in...');
      setTimeout(() => {
        navigate('/login', { state: { registeredEmail: form.email.trim().toLowerCase() } });
      }, 1100);
    } catch (err) {
      setApiError(extractApiError(err, 'Registration failed. Please review your details.'));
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
              src="/images/wellness-table.jpg"
              alt="Morning sourdough fig toast and iced matcha"
              className="auth-visual__img"
            />
            <div className="auth-visual__overlay">
              <span className="eyebrow eyebrow--aubergine">
                <Sparkles size={13} />
                Join NUTRIFY
              </span>
              <h2 style={{ fontSize: '2.2rem', marginTop: 18, color: '#fff' }}>
                Your personal wellness ledger starts here.
              </h2>
            </div>

            <div className="auth-visual__overlay">
              <p style={{ color: 'rgba(253,251,247,0.85)', fontSize: '0.96rem' }}>
                &ldquo;Make every bite count with honest macro clarity, daily food
                journaling, and a vibrant space built for consistency.&rdquo;
              </p>
            </div>
          </div>

          <div className="auth-form-pane">
            <span className="eyebrow eyebrow--botanical" style={{ alignSelf: 'flex-start' }}>
              Create Account
            </span>
            <h1 style={{ fontSize: '2rem', marginTop: 12 }}>Sign up for NUTRIFY</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 6, marginBottom: 24 }}>
              Enter your details below to calibrate your nutrition profile.
            </p>

            {apiError && (
              <div className="alert alert--error" style={{ marginBottom: 18 }}>
                {apiError}
              </div>
            )}

            {successMsg && (
              <div className="alert alert--success" style={{ marginBottom: 18 }}>
                <CheckCircle2 size={18} />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="form-grid form-grid--2">
                <div className="field">
                  <label className="field__label" htmlFor="reg-name">
                    Full Name
                  </label>
                  <div className="field__control">
                    <span className="field__icon">
                      <User size={16} />
                    </span>
                    <input
                      id="reg-name"
                      type="text"
                      className={`input input--with-icon ${errors.name ? 'input--error' : ''}`}
                      placeholder="Aarav Mehta"
                      value={form.name}
                      onChange={handleChange('name')}
                    />
                  </div>
                  {errors.name && <span className="field__error">{errors.name}</span>}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="reg-age">
                    Age
                  </label>
                  <input
                    id="reg-age"
                    type="number"
                    min="10"
                    max="120"
                    className={`input ${errors.age ? 'input--error' : ''}`}
                    placeholder="26"
                    value={form.age}
                    onChange={handleChange('age')}
                  />
                  {errors.age && <span className="field__error">{errors.age}</span>}
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="reg-email">
                  Email Address
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Mail size={16} />
                  </span>
                  <input
                    id="reg-email"
                    type="email"
                    className={`input input--with-icon ${errors.email ? 'input--error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange('email')}
                  />
                </div>
                {errors.email && <span className="field__error">{errors.email}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="reg-password">
                  Password
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`input input--with-icon input--with-action ${
                      errors.password ? 'input--error' : ''
                    }`}
                    placeholder="Minimum 6 characters"
                    value={form.password}
                    onChange={handleChange('password')}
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

              <div className="form-grid form-grid--2">
                <div className="field">
                  <label className="field__label" htmlFor="reg-height">
                    Height <span className="field__hint">cm</span>
                  </label>
                  <div className="field__control">
                    <span className="field__icon">
                      <Ruler size={16} />
                    </span>
                    <input
                      id="reg-height"
                      type="number"
                      step="0.1"
                      className={`input input--with-icon ${errors.height ? 'input--error' : ''}`}
                      placeholder="172"
                      value={form.height}
                      onChange={handleChange('height')}
                    />
                  </div>
                  {errors.height && <span className="field__error">{errors.height}</span>}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="reg-weight">
                    Weight <span className="field__hint">kg</span>
                  </label>
                  <div className="field__control">
                    <span className="field__icon">
                      <Scale size={16} />
                    </span>
                    <input
                      id="reg-weight"
                      type="number"
                      step="0.1"
                      className={`input input--with-icon ${errors.weight ? 'input--error' : ''}`}
                      placeholder="68"
                      value={form.weight}
                      onChange={handleChange('weight')}
                    />
                  </div>
                  {errors.weight && <span className="field__error">{errors.weight}</span>}
                </div>
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--lg"
                style={{ width: '100%', marginTop: 6 }}
                disabled={submitting}
              >
                {submitting ? <span className="spinner" /> : 'Create NUTRIFY Account'}
              </button>
            </form>

            <p style={{ marginTop: 20, textAlign: 'center', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Already a member?{' '}
              <Link to="/login" style={{ fontWeight: 700, color: 'var(--coral-600)' }}>
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
