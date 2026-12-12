import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Database,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../hooks/useAuth';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
  { to: '/admin/foods', label: 'Manage Foods', icon: Database },
  { to: '/admin/foods/add', label: 'Add Food', icon: PlusCircle },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`app-sidebar app-sidebar--admin ${sidebarOpen ? 'is-open' : ''}`}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLogo light to="/admin/dashboard" subtitle="Admin Console" />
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

          <nav className="sidebar-nav" aria-label="Admin navigation">
            {ADMIN_LINKS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/admin/foods'}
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
            <div
              className="avatar-circle"
              style={{ background: 'linear-gradient(135deg, #F7C948 0%, #FF832B 100%)' }}
            >
              <ShieldCheck size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                {user?.name || 'Administrator'}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--butter-300)' }}>
                Role: {user?.role || 'admin'}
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
            <span className="badge badge--aubergine">
              <ShieldCheck size={14} />
              NUTRIFY Admin Console
            </span>
          </div>

          <button
            type="button"
            className="btn btn--aubergine btn--sm"
            onClick={() => navigate('/admin/foods/add')}
          >
            <PlusCircle size={15} />
            Add Food
          </button>
        </header>

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
