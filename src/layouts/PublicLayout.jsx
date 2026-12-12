import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, ShieldCheck, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../hooks/useAuth';

const CURRENT_YEAR = new Date().getFullYear();

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleDashboardRedirect = () => {
    setMobileOpen(false);
    navigate(isAdmin ? '/admin/dashboard' : '/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="pub-nav">
        <div className="container pub-nav__inner">
          <BrandLogo to="/" />

          <nav className="pub-nav__links" aria-label="Primary">
            <NavLink to="/" end className="pub-nav__link">
              Home
            </NavLink>
            <a href="/#features" className="pub-nav__link">
              Features
            </a>
            <a href="/#how-it-works" className="pub-nav__link">
              How It Works
            </a>
            <NavLink to="/admin/login" className="pub-nav__link">
              Admin Portal
            </NavLink>
          </nav>

          <div className="pub-nav__actions">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={handleDashboardRedirect}
                  className="btn btn--primary btn--sm"
                >
                  Open {isAdmin ? 'Admin Console' : 'Dashboard'}
                </button>
                <button type="button" onClick={logout} className="btn btn--outline btn--sm">
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn--ghost btn--sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn--primary btn--sm">
                  <Sparkles size={15} />
                  Start Free
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="pub-mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Link to="/" onClick={() => setMobileOpen(false)} className="pub-nav__link">
                Home
              </Link>
              <a href="/#features" onClick={() => setMobileOpen(false)} className="pub-nav__link">
                Features
              </a>
              <a href="/#how-it-works" onClick={() => setMobileOpen(false)} className="pub-nav__link">
                How It Works
              </a>
              <Link to="/admin/login" onClick={() => setMobileOpen(false)} className="pub-nav__link">
                Admin Portal
              </Link>
              <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
                {isAuthenticated ? (
                  <>
                    <button
                      type="button"
                      onClick={handleDashboardRedirect}
                      className="btn btn--primary btn--sm"
                      style={{ flex: 1 }}
                    >
                      Open App
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="btn btn--outline btn--sm"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="btn btn--outline btn--sm"
                      style={{ flex: 1 }}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="btn btn--primary btn--sm"
                      style={{ flex: 1 }}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer
        style={{
          background: 'var(--aubergine-950)',
          color: 'var(--ivory-100)',
          padding: '64px 0 36px',
          marginTop: 'auto',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 36,
              paddingBottom: 42,
              borderBottom: '1px solid rgba(253, 251, 247, 0.12)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <BrandLogo light to="/" />
              <p style={{ color: 'rgba(253,251,247,0.72)', fontSize: '0.94rem', maxWidth: 300 }}>
                Make Every Bite Count. Vibrant editorial wellness crafted to make daily
                nourishment effortless, visual, and deeply rewarding.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--butter-400)',
                  fontWeight: 700,
                }}
              >
                Platform
              </span>
              <Link to="/register" style={{ color: 'rgba(253,251,247,0.82)' }}>
                Create Account
              </Link>
              <Link to="/login" style={{ color: 'rgba(253,251,247,0.82)' }}>
                Member Sign In
              </Link>
              <a href="/#features" style={{ color: 'rgba(253,251,247,0.82)' }}>
                Nutrition Features
              </a>
              <a href="/#how-it-works" style={{ color: 'rgba(253,251,247,0.82)' }}>
                How It Works
              </a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--butter-400)',
                  fontWeight: 700,
                }}
              >
                Administration
              </span>
              <Link
                to="/admin/login"
                style={{
                  color: 'rgba(253,251,247,0.82)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <ShieldCheck size={16} color="var(--coral-400)" />
                Admin Console Login
              </Link>
            </div>
          </div>

          <div
            style={{
              paddingTop: 24,
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              fontSize: '0.85rem',
              color: 'rgba(253,251,247,0.58)',
            }}
          >
            <span>© {CURRENT_YEAR} NUTRIFY Wellness. Make Every Bite Count.</span>
            <span>Vibrant Editorial Nutrition Platform</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
