import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CalendarCheck2,
  LayoutDashboard,
  LogOut,
  Menu,
  Salad,
  UserCircle2,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../hooks/useAuth';
import { getTodayISO } from '../utils/formatters';

const USER_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/foods', label: 'Browse Foods', icon: Salad },
  { to: '/track', label: 'Food Tracking', icon: CalendarCheck2 },
  { to: '/journal', label: 'Food Journal', icon: BookOpen },
  { to: '/profile', label: 'My Profile', icon: UserCircle2 },
];

export function UserLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = (user?.name || user?.email || 'N').slice(0, 2).toUpperCase();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`app-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLogo light to="/dashboard" subtitle="Member Studio" />
            <button
              type="button"
              className="mobile-menu-btn"
              style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'transparent', color: '#fff' }}
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="sidebar-nav" aria-label="User navigation">
            {USER_LINKS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-user-card">
          <div className="sidebar-user-meta">
            <div className="avatar-circle">{initials}</div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.name || 'Member'}
              </div>
              <div
                style={{
                  fontSize: '0.76rem',
                  color: 'rgba(253,251,247,0.65)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.email || 'Authenticated Session'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn btn--outline-light btn--sm"
            style={{ width: '100%' }}
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <span className="badge badge--botanical">
              Today · <span className="font-mono-num">{getTodayISO()}</span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => navigate('/track')}
            >
              Log Food
            </button>
          </div>
        </header>

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
