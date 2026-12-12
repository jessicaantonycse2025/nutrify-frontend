import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Database,
  Flame,
  Layers,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AnimatedNumber,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner } from '../../components/StateFeedback';
import { useAuth } from '../../hooks/useAuth';
import { getAllFoods } from '../../services/foodService';
import { extractApiError } from '../../utils/apiAdapters';
import { formatMetric } from '../../utils/formatters';
import '../user/UserPages.css';

export function AdminDashboardPage() {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await getAllFoods();
        if (active) {
          setFoods(list);
          setError('');
        }
      } catch (err) {
        if (active) setError(extractApiError(err, 'Failed to fetch food catalog for Admin Dashboard.'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const loadCatalog = () => {
    setLoading(true);
    setError('');
    setReloadKey((k) => k + 1);
  };

  const metrics = useMemo(() => {
    const categories = new Set(foods.map((f) => f.category).filter(Boolean));
    const calValues = foods.map((f) => f.calories).filter((v) => v !== null);
    const avgCalories =
      calValues.length > 0
        ? calValues.reduce((sum, n) => sum + n, 0) / calValues.length
        : null;
    const highestProtein = foods
      .filter((f) => f.protein !== null)
      .sort((a, b) => b.protein - a.protein)[0] || null;

    return {
      totalFoods: foods.length,
      categoryCount: categories.size,
      avgCalories,
      highestProtein,
    };
  }, [foods]);

  return (
    <PageTransition>
      <div
        className="dashboard-hero-banner"
        style={{ background: 'linear-gradient(135deg, #1b0c1a 0%, #3d1c3a 60%, #1a5e3a 100%)' }}
      >
        <div>
          <span className="eyebrow eyebrow--aubergine">
            <ShieldCheck size={14} />
            Administrator Overview
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', marginTop: 12, color: '#fff' }}>
            Welcome, {user?.name || 'Admin'}.
          </h1>
          <p style={{ marginTop: 8, color: 'rgba(253,251,247,0.8)', maxWidth: 540 }}>
            Monitor the live NUTRIFY food database, inspect catalog nutrition density, and
            publish new verified food entries.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Link to="/admin/foods/add" className="btn btn--primary">
            <PlusCircle size={16} />
            Add New Food
          </Link>
          <button type="button" onClick={loadCatalog} className="btn btn--outline-light">
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div style={{ marginBottom: 22 }}>
          <ErrorBanner message={error} onRetry={loadCatalog} />
        </div>
      )}

      <StaggerContainer className="kpi-grid">
        <StaggerItem>
          <div className="kpi-card">
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Total Catalog Foods
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--aubergine-900)', color: '#fff' }}>
                <Database size={18} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading ? '…' : <AnimatedNumber value={metrics.totalFoods} />}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Retrieved from /api/foods/foods
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="kpi-card">
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Distinct Categories
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--botanical-600)', color: '#fff' }}>
                <Layers size={18} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading ? '…' : <AnimatedNumber value={metrics.categoryCount} />}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Tagged food groupings
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="kpi-card">
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Mean Calories / Item
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--coral-500)', color: '#fff' }}>
                <Flame size={18} />
              </span>
            </div>
            <div className="kpi-card__value">
              {loading
                ? '…'
                : metrics.avgCalories !== null
                ? <AnimatedNumber value={metrics.avgCalories} suffix=" kcal" />
                : '—'}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Across items with calorie data
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="kpi-card">
            <div className="kpi-card__top">
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Top Protein Entry
              </span>
              <span className="kpi-card__icon" style={{ background: 'var(--butter-500)', color: 'var(--aubergine-950)' }}>
                <Sparkles size={18} />
              </span>
            </div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--aubergine-950)' }}>
              {loading ? '…' : metrics.highestProtein?.name || '—'}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {metrics.highestProtein
                ? `${formatMetric(metrics.highestProtein.protein, 'g', 1)} protein`
                : 'No protein records yet'}
            </span>
          </div>
        </StaggerItem>
      </StaggerContainer>

      <div className="card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.45rem' }}>Catalog Snapshot</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Latest entries returned by the NUTRIFY food database
            </p>
          </div>
          <Link to="/admin/foods" className="btn btn--outline btn--sm">
            Manage All Foods <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="skeleton" style={{ height: 180 }} />
        ) : foods.length === 0 ? (
          <EmptyState
            icon={Database}
            title="Food catalog is currently empty"
            description="Publish the first food item to populate NUTRIFY for members."
            action={
              <Link to="/admin/foods/add" className="btn btn--primary btn--sm">
                <PlusCircle size={15} /> Add First Food
              </Link>
            }
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {foods.slice(0, 6).map((food) => (
              <div key={food.id || food.name} className="track-row">
                <div>
                  <div style={{ fontWeight: 700 }}>{food.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {food.category ? `${food.category} · ` : ''}
                    P: {formatMetric(food.protein, 'g', 1)} · C:{' '}
                    {formatMetric(food.carbohydrates, 'g', 1)} · F:{' '}
                    {formatMetric(food.fat, 'g', 1)} · Fiber: {formatMetric(food.fiber, 'g', 1)}
                  </div>
                </div>
                <span className="badge badge--butter font-mono-num">
                  {formatMetric(food.calories, ' kcal')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
