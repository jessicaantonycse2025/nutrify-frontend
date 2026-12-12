import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Ruler, Scale, Shield, User } from 'lucide-react';
import { PageTransition } from '../../components/MotionPrimitives';
import { useAuth } from '../../hooks/useAuth';
import { getMyTracks } from '../../services/trackService';
import { calculateBmi, formatMetric } from '../../utils/formatters';
import './UserPages.css';

export function UserProfilePage() {
  const { user, logout } = useAuth();
  const [totalEntries, setTotalEntries] = useState(null);

  useEffect(() => {
    let active = true;
    if (!user?.id) return;
    getMyTracks(user.id)
      .then((list) => {
        if (active) setTotalEntries(list.length);
      })
      .catch(() => {
        if (active) setTotalEntries(null);
      });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const bmi = calculateBmi(user?.height, user?.weight);
  const initials = (user?.name || user?.email || 'N').slice(0, 2).toUpperCase();

  return (
    <PageTransition>
      <div className="page-header">
        <div>
          <span className="eyebrow">Member Identity</span>
          <h1 className="page-header__title">Your Wellness Profile</h1>
          <p className="page-header__subtitle">
            Personal details returned by your authenticated NUTRIFY session.
          </p>
        </div>
      </div>

      <div className="dashboard-split">
        <div className="card card--aubergine" style={{ padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <div
              className="avatar-circle"
              style={{ width: 68, height: 68, fontSize: '1.5rem' }}
            >
              {initials}
            </div>
            <div>
              <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>{user?.name || 'NUTRIFY Member'}</h2>
              <p style={{ color: 'rgba(253,251,247,0.75)', marginTop: 4 }}>
                {user?.email || 'Email not provided in token payload'}
              </p>
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              paddingTop: 22,
              borderTop: '1px solid rgba(255,255,255,0.12)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--butter-300)', fontWeight: 700 }}>
                AGE
              </div>
              <div className="font-mono-num" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 4 }}>
                {formatMetric(user?.age, ' yrs')}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--butter-300)', fontWeight: 700 }}>
                HEIGHT
              </div>
              <div className="font-mono-num" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 4 }}>
                {formatMetric(user?.height, ' cm')}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--butter-300)', fontWeight: 700 }}>
                WEIGHT
              </div>
              <div className="font-mono-num" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 4 }}>
                {formatMetric(user?.weight, ' kg')}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--butter-300)', fontWeight: 700 }}>
                BMI (COMPUTED)
              </div>
              <div className="font-mono-num" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 4 }}>
                {bmi !== null ? bmi : '—'}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: '1.35rem' }}>Account Metadata</h2>

          <div className="track-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <User size={16} color="var(--aubergine-700)" /> User ID
            </span>
            <span className="font-mono-num" style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {user?.id || '—'}
            </span>
          </div>

          <div className="track-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Mail size={16} color="var(--coral-500)" /> Email
            </span>
            <span style={{ fontSize: '0.9rem' }}>{user?.email || '—'}</span>
          </div>

          <div className="track-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Shield size={16} color="var(--botanical-600)" /> Role
            </span>
            <span className="badge badge--botanical">{user?.role || 'user'}</span>
          </div>

          <div className="track-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <BookOpen size={16} color="var(--tangerine-600)" /> Total Logged Records
            </span>
            <span className="font-mono-num" style={{ fontWeight: 700 }}>
              {totalEntries !== null ? totalEntries : '—'}
            </span>
          </div>

          <div className="track-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Ruler size={16} /> <Scale size={16} /> Anthropometrics
            </span>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {user?.height && user?.weight ? 'Available' : 'Managed at registration'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
            <Link to="/journal" className="btn btn--outline" style={{ flex: 1 }}>
              Open Food Journal
            </Link>
            <button type="button" onClick={logout} className="btn btn--aubergine" style={{ flex: 1 }}>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
