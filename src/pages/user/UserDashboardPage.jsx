import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Flame,
  Leaf,
  Plus,
  Salad,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { MacroChart } from '../../components/MacroChart';
import {
  AnimatedNumber,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner } from '../../components/StateFeedback';
import { useAuth } from '../../hooks/useAuth';
import { getAllFoods } from '../../services/foodService';
import { getMyTracksByDate } from '../../services/trackService';
import { extractApiError } from '../../utils/apiAdapters';
import {
  formatDisplayDate,
  formatMetric,
  getTimeGreeting,
  getTodayISO,
  summarizeTrackEntries,
} from '../../utils/formatters';
import './UserPages.css';

export function UserDashboardPage() {
  const { user } = useAuth();
  const userId = user?.id;
  const today = getTodayISO();

  const [todayTracks, setTodayTracks] = useState([]);
  const [foodsCount, setFoodsCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [tracksRes, foodsRes] = await Promise.allSettled([
          userId ? getMyTracksByDate(userId, today) : Promise.resolve([]),
          getAllFoods(),
        ]);

        if (!active) return;

        if (tracksRes.status === 'fulfilled') {
          setTodayTracks(tracksRes.value);
        } else {
          setError(extractApiError(tracksRes.reason, 'Unable to load today’s nutrition log.'));
        }

        if (foodsRes.status === 'fulfilled') {
          setFoodsCount(foodsRes.value.length);
        } else if (tracksRes.status === 'fulfilled') {
          setError(extractApiError(foodsRes.reason, 'Unable to reach food catalog.'));
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [userId, today, reloadKey]);

  const loadDashboard = () => {
    setLoading(true);
    setError('');
    setReloadKey((k) => k + 1);
  };

  const summary = useMemo(() => summarizeTrackEntries(todayTracks), [todayTracks]);
  const greeting = getTimeGreeting();
  const firstName = user?.name ? user.name.split(' ')[0] : 'Member';

  return (
    <PageTransition>
      <div className="dashboard-hero-banner">
        <div>
          <span className="eyebrow eyebrow--aubergine">
            <Sparkles size={13} />
            {formatDisplayDate(today)}
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', marginTop: 12, color: '#fff' }}>
            {greeting}, {firstName}.
          </h1>
          <p style={{ marginTop: 8, color: 'rgba(253,251,247,0.82)', maxWidth: 520 }}>
            Here is your live daily nutrition overview from NUTRIFY. Log meals, inspect
            whole-food macros, and make every bite count.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Link to="/track" className="btn btn--primary">
            <Plus size={16} />
            Track Food Today
          </Link>
          <Link to="/foods" className="btn btn--outline-light">
            <Salad size={16} />
            Browse Catalog
          </Link>
        </div>
      </div>

      {error && (
        <div style={{ marginBottom: 22 }}>
          <ErrorBanner message={error} onRetry={loadDashboard} />
        </div>
      )}

      {!user?.id && !loading && (
        <div className="alert alert--warning" style={{ marginBottom: 22 }}>
          Your login token did not expose a user ID field; tracking history requires a user ID
          from the backend.
        </div>
      )}

      {/* KPI Cards */}
      <StaggerContainer className="kpi-grid">
        <StaggerItem>
          <div className="kpi-card" style={{ background: 'linear-gradient(180deg, #fff 0%, var(--coral-100) 100%)' }}>
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Calories Logged Today
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--coral-500)', color: '#fff' }}>
                <Flame size={19} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading ? '…' : <AnimatedNumber value={summary.calories} suffix=" kcal" />}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Across {summary.count} logged item{summary.count === 1 ? '' : 's'}
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="kpi-card" style={{ background: 'linear-gradient(180deg, #fff 0%, var(--botanical-100) 100%)' }}>
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Protein Intake
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--botanical-600)', color: '#fff' }}>
                <Leaf size={19} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading ? '…' : <AnimatedNumber value={summary.protein} decimals={1} suffix=" g" />}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Fiber logged: {formatMetric(summary.fiber, 'g', 1)}
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="kpi-card" style={{ background: 'linear-gradient(180deg, #fff 0%, var(--tangerine-100) 100%)' }}>
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Carbs &amp; Fat
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--tangerine-500)', color: '#fff' }}>
                <Utensils size={19} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading ? '…' : <AnimatedNumber value={summary.carbohydrates} decimals={1} suffix=" g" />}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Healthy &amp; dietary fat: {formatMetric(summary.fat, 'g', 1)}
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="kpi-card" style={{ background: 'linear-gradient(180deg, #fff 0%, var(--butter-100) 100%)' }}>
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Food Catalog Items
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--butter-500)', color: 'var(--aubergine-950)' }}>
                <Salad size={19} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading ? '…' : foodsCount !== null ? <AnimatedNumber value={foodsCount} /> : '—'}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Available from backend
            </span>
          </div>
        </StaggerItem>
      </StaggerContainer>

      {/* Main Split */}
      <div className="dashboard-split">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: '1.45rem' }}>Macro Distribution Today</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Calculated directly from your tracked entries on {today}
              </p>
            </div>
            <Link to="/track" className="btn btn--ghost btn--sm">
              Full Log <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="skeleton" style={{ height: 180 }} />
          ) : (
            <MacroChart
              calories={summary.calories}
              protein={summary.protein}
              carbohydrates={summary.carbohydrates}
              fat={summary.fat}
              fiber={summary.fiber}
            />
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card card--warm">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Quick Actions</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              <Link to="/foods" className="btn btn--outline" style={{ justifyContent: 'space-between' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Salad size={17} color="var(--botanical-600)" />
                  Explore Food Database
                </span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/track" className="btn btn--outline" style={{ justifyContent: 'space-between' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <CalendarCheck2 size={17} color="var(--coral-500)" />
                  Log Today&apos;s Meals
                </span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/journal" className="btn btn--outline" style={{ justifyContent: 'space-between' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <BookOpen size={17} color="var(--tangerine-600)" />
                  View Food Journal History
                </span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: '1.35rem' }}>Recently Tracked Today</h2>
              <span className="badge badge--aubergine">{todayTracks.length}</span>
            </div>

            {loading ? (
              <div className="skeleton" style={{ height: 120 }} />
            ) : todayTracks.length === 0 ? (
              <EmptyState
                title="Nothing logged yet today"
                description="Browse the food library or open Food Tracking to record your first meal."
                action={
                  <Link to="/track" className="btn btn--primary btn--sm">
                    <Plus size={14} /> Log First Meal
                  </Link>
                }
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {todayTracks.slice(0, 5).map((item) => (
                  <div key={item.id} className="track-row">
                    <div>
                      <div style={{ fontWeight: 700 }}>{item.foodName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Quantity: {item.quantity} · P: {formatMetric(item.protein, 'g', 1)} · C:{' '}
                        {formatMetric(item.carbohydrates, 'g', 1)}
                      </div>
                    </div>
                    <span className="badge badge--butter font-mono-num">
                      {formatMetric(item.calories, ' kcal')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
