import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Flame, Plus } from 'lucide-react';
import { FoodArtwork } from '../../components/FoodCard';
import { PageTransition } from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner } from '../../components/StateFeedback';
import { useAuth } from '../../hooks/useAuth';
import { getFoodByName } from '../../services/foodService';
import { addFoodTrack } from '../../services/trackService';
import { extractApiError } from '../../utils/apiAdapters';
import { formatMetric, getTodayISO } from '../../utils/formatters';
import './UserPages.css';

const EXCLUDED_RAW_KEYS = new Set([
  '_id',
  'id',
  '__v',
  'name',
  'foodName',
  'title',
  'calories',
  'energy',
  'kcal',
  'protein',
  'proteins',
  'carbohydrates',
  'carbs',
  'fat',
  'fats',
  'fiber',
  'fibre',
  'imageUrl',
  'image',
  'img',
  'photo',
  'category',
  'servingSize',
  'serving',
  'description',
  'createdAt',
  'updatedAt',
]);

export function FoodDetailsPage() {
  const { name } = useParams();
  const { user } = useAuth();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [quantity, setQuantity] = useState('1');
  const [eatenDate, setEatenDate] = useState(getTodayISO());
  const [tracking, setTracking] = useState(false);
  const [trackSuccess, setTrackSuccess] = useState('');
  const [trackError, setTrackError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const decoded = decodeURIComponent(name || '');
        const result = await getFoodByName(decoded);
        if (active) {
          setFood(result);
          setError('');
        }
      } catch (err) {
        if (active) setError(extractApiError(err, 'Unable to load food details.'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [name, reloadKey]);

  const loadFood = () => {
    setLoading(true);
    setError('');
    setReloadKey((k) => k + 1);
  };

  const handleTrackFood = async (e) => {
    e.preventDefault();
    setTrackError('');
    setTrackSuccess('');

    if (!user?.id) {
      setTrackError('User session ID is unavailable. Please sign in again.');
      return;
    }

    setTracking(true);
    try {
      await addFoodTrack({
        userId: user.id,
        food,
        quantity: Number(quantity) || 1,
        eatenDate,
      });
      setTrackSuccess(`Added ${quantity} serving(s) of ${food.name} to ${eatenDate}.`);
    } catch (err) {
      setTrackError(extractApiError(err, 'Failed to log food entry.'));
    } finally {
      setTracking(false);
    }
  };

  const extraFields = food?.raw
    ? Object.entries(food.raw).filter(
        ([k, v]) => !EXCLUDED_RAW_KEYS.has(k) && v !== null && v !== undefined && typeof v !== 'object'
      )
    : [];

  return (
    <PageTransition>
      <div style={{ marginBottom: 22 }}>
        <Link to="/foods" className="btn btn--ghost btn--sm">
          <ArrowLeft size={16} />
          Back to Browse Foods
        </Link>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadFood} />}

      {loading ? (
        <div className="details-hero">
          <div className="skeleton" style={{ height: 340 }} />
          <div className="skeleton" style={{ height: 340 }} />
        </div>
      ) : !food ? (
        <EmptyState
          title="Food not found"
          description="We could not locate nutritional details for this item in the backend."
          action={
            <Link to="/foods" className="btn btn--primary btn--sm">
              Return to Catalog
            </Link>
          }
        />
      ) : (
        <div className="details-hero">
          <div className="card" style={{ padding: 20 }}>
            <FoodArtwork imageUrl={food.imageUrl} name={food.name} height={320} />

            <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {food.category && <span className="badge badge--botanical">{food.category}</span>}
              {food.servingSize && <span className="badge badge--aubergine">Serving: {food.servingSize}</span>}
              {food.calories !== null && (
                <span className="badge badge--butter">
                  <Flame size={13} color="var(--coral-600)" />
                  <span className="font-mono-num">{formatMetric(food.calories)} kcal</span>
                </span>
              )}
            </div>

            {food.description && (
              <p style={{ marginTop: 14, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {food.description}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="card">
              <span className="eyebrow eyebrow--coral">Nutritional Breakdown</span>
              <h1 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', marginTop: 12 }}>{food.name}</h1>

              <div className="macro-strip" style={{ marginTop: 22 }}>
                <div className="macro-pill" style={{ background: 'var(--coral-100)' }}>
                  <span className="macro-pill__label">Calories</span>
                  <span className="macro-pill__value">{formatMetric(food.calories, ' kcal')}</span>
                </div>
                <div className="macro-pill" style={{ background: 'var(--botanical-100)' }}>
                  <span className="macro-pill__label">Protein</span>
                  <span className="macro-pill__value">{formatMetric(food.protein, 'g', 1)}</span>
                </div>
                <div className="macro-pill" style={{ background: 'var(--tangerine-100)' }}>
                  <span className="macro-pill__label">Carbs</span>
                  <span className="macro-pill__value">{formatMetric(food.carbohydrates, 'g', 1)}</span>
                </div>
                <div className="macro-pill" style={{ background: 'var(--butter-100)' }}>
                  <span className="macro-pill__label">Fat</span>
                  <span className="macro-pill__value">{formatMetric(food.fat, 'g', 1)}</span>
                </div>
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--ivory-100)',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>Dietary Fiber</span>
                <span className="font-mono-num" style={{ fontWeight: 700 }}>
                  {formatMetric(food.fiber, 'g', 1)}
                </span>
              </div>

              {extraFields.length > 0 && (
                <div style={{ marginTop: 18 }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 10 }}>Additional Attributes</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                    {extraFields.map(([key, val]) => (
                      <div key={key} className="macro-pill">
                        <span className="macro-pill__label">{key}</span>
                        <span className="macro-pill__value" style={{ fontSize: '0.88rem' }}>
                          {String(val)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="card card--warm">
              <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Log to Daily Tracking</h2>
              {trackError && (
                <div className="alert alert--error" style={{ marginBottom: 14 }}>
                  {trackError}
                </div>
              )}
              {trackSuccess && (
                <div className="alert alert--success" style={{ marginBottom: 14 }}>
                  <CheckCircle2 size={18} />
                  <span>{trackSuccess}</span>
                </div>
              )}

              <form onSubmit={handleTrackFood} className="form-grid">
                <div className="form-grid form-grid--2">
                  <div className="field">
                    <label className="field__label" htmlFor="detail-qty">
                      Quantity (servings)
                    </label>
                    <input
                      id="detail-qty"
                      type="number"
                      min="0.25"
                      step="0.25"
                      className="input"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="detail-date">
                      Eaten Date
                    </label>
                    <div className="field__control">
                      <span className="field__icon">
                        <Calendar size={16} />
                      </span>
                      <input
                        id="detail-date"
                        type="date"
                        className="input input--with-icon"
                        value={eatenDate}
                        onChange={(e) => setEatenDate(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn--primary" disabled={tracking}>
                  {tracking ? (
                    <span className="spinner" />
                  ) : (
                    <>
                      <Plus size={16} />
                      Add to My Food Track
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
