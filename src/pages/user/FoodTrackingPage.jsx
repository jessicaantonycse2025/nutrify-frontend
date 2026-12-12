import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Plus,
  Utensils,
} from 'lucide-react';
import { MacroChart } from '../../components/MacroChart';
import { PageTransition } from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner } from '../../components/StateFeedback';
import { useAuth } from '../../hooks/useAuth';
import { getAllFoods } from '../../services/foodService';
import { addFoodTrack, getMyTracksByDate } from '../../services/trackService';
import { extractApiError } from '../../utils/apiAdapters';
import {
  formatDisplayDate,
  formatMetric,
  getTodayISO,
  shiftDateISO,
  summarizeTrackEntries,
} from '../../utils/formatters';
import './UserPages.css';

export function FoodTrackingPage() {
  const { user } = useAuth();
  const userId = user?.id;
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [tracks, setTracks] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loadingTracks, setLoadingTracks] = useState(Boolean(userId));
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // Quick Add Form
  const [selectedFoodKey, setSelectedFoodKey] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [submitting, setSubmitting] = useState(false);
  const [formMsg, setFormMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!userId) return;
    let active = true;
    (async () => {
      try {
        const list = await getMyTracksByDate(userId, selectedDate);
        if (active) {
          setTracks(list);
          setError('');
        }
      } catch (err) {
        if (active) setError(extractApiError(err, 'Unable to load tracked foods for this date.'));
      } finally {
        if (active) setLoadingTracks(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [userId, selectedDate, reloadKey]);

  const loadDateTracks = () => {
    if (!userId) return;
    setLoadingTracks(true);
    setError('');
    setReloadKey((k) => k + 1);
  };

  const changeDate = (nextDateOrUpdater) => {
    setLoadingTracks(Boolean(userId));
    setSelectedDate(nextDateOrUpdater);
  };

  useEffect(() => {
    let active = true;
    getAllFoods()
      .then((list) => {
        if (!active) return;
        setFoods(list);
        if (list.length > 0) {
          setSelectedFoodKey(list[0].id || list[0].name);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const selectedFood = useMemo(
    () => foods.find((f) => (f.id || f.name) === selectedFoodKey) || null,
    [foods, selectedFoodKey]
  );

  const summary = useMemo(() => summarizeTrackEntries(tracks), [tracks]);

  const handleAddTrack = async (e) => {
    e.preventDefault();
    setFormMsg({ type: '', text: '' });

    if (!user?.id) {
      setFormMsg({ type: 'error', text: 'User ID not available in session.' });
      return;
    }
    if (!selectedFood) {
      setFormMsg({ type: 'error', text: 'Please select a food from the catalog.' });
      return;
    }

    setSubmitting(true);
    try {
      await addFoodTrack({
        userId: user.id,
        food: selectedFood,
        quantity: Number(quantity) || 1,
        eatenDate: selectedDate,
      });
      setFormMsg({
        type: 'success',
        text: `Logged ${selectedFood.name} (${quantity} serving) for ${selectedDate}.`,
      });
      await loadDateTracks();
    } catch (err) {
      setFormMsg({
        type: 'error',
        text: extractApiError(err, 'Failed to add food tracking record.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="page-header">
        <div>
          <span className="eyebrow eyebrow--coral">Daily Nutrition Log</span>
          <h1 className="page-header__title">Food Tracking</h1>
          <p className="page-header__subtitle">
            Log meals for any date and inspect your real-time calorie and macronutrient summary.
          </p>
        </div>

        <div className="date-switcher">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => changeDate((d) => shiftDateISO(d, -1))}
            aria-label="Previous day"
          >
            <ChevronLeft size={16} />
          </button>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => changeDate(e.target.value)}
            style={{
              border: 'none',
              background: 'transparent',
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              fontSize: '0.9rem',
              padding: '4px 6px',
            }}
            aria-label="Select tracking date"
          />
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => changeDate((d) => shiftDateISO(d, 1))}
            aria-label="Next day"
          >
            <ChevronRight size={16} />
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => changeDate(getTodayISO())}
          >
            Today
          </button>
        </div>
      </div>

      {error && (
        <div style={{ marginBottom: 20 }}>
          <ErrorBanner message={error} onRetry={loadDateTracks} />
        </div>
      )}

      <div className="dashboard-split">
        {/* Left: Daily Summary + Tracked Foods List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div>
                <h2 style={{ fontSize: '1.45rem' }}>Summary for {formatDisplayDate(selectedDate)}</h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  {summary.count} meal item{summary.count === 1 ? '' : 's'} tracked
                </p>
              </div>
              <span className="badge badge--butter font-mono-num">
                <Flame size={14} color="var(--coral-600)" />
                {Math.round(summary.calories)} kcal
              </span>
            </div>

            <MacroChart
              calories={summary.calories}
              protein={summary.protein}
              carbohydrates={summary.carbohydrates}
              fat={summary.fat}
              fiber={summary.fiber}
            />
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 16 }}>Tracked Foods</h2>

            {loadingTracks ? (
              <div className="skeleton" style={{ height: 140 }} />
            ) : tracks.length === 0 ? (
              <EmptyState
                icon={Utensils}
                title={`No entries on ${selectedDate}`}
                description="Use the Log Food form on the right to add a meal for this date."
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {tracks.map((entry) => (
                  <div key={entry.id} className="track-row">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{entry.foodName}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        Servings: <strong className="font-mono-num">{entry.quantity}</strong> · P:{' '}
                        {formatMetric(entry.protein, 'g', 1)} · C:{' '}
                        {formatMetric(entry.carbohydrates, 'g', 1)} · F:{' '}
                        {formatMetric(entry.fat, 'g', 1)} · Fiber:{' '}
                        {formatMetric(entry.fiber, 'g', 1)}
                      </div>
                    </div>
                    <span className="badge badge--coral font-mono-num">
                      {formatMetric(entry.calories, ' kcal')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Quick Add Form */}
        <div className="card card--warm">
          <span className="eyebrow eyebrow--botanical">Quick Entry</span>
          <h2 style={{ fontSize: '1.45rem', marginTop: 12, marginBottom: 6 }}>
            Add Food to {selectedDate}
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 18 }}>
            Choose any food from the backend catalog and specify your serving size.
          </p>

          {formMsg.text && (
            <div
              className={`alert ${formMsg.type === 'success' ? 'alert--success' : 'alert--error'}`}
              style={{ marginBottom: 16 }}
            >
              {formMsg.type === 'success' && <CheckCircle2 size={18} />}
              <span>{formMsg.text}</span>
            </div>
          )}

          <form onSubmit={handleAddTrack} className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="track-food-select">
                Select Food
              </label>
              <select
                id="track-food-select"
                className="select"
                value={selectedFoodKey}
                onChange={(e) => setSelectedFoodKey(e.target.value)}
                disabled={foods.length === 0}
              >
                {foods.length === 0 ? (
                  <option value="">No foods available from catalog</option>
                ) : (
                  foods.map((f) => (
                    <option key={f.id || f.name} value={f.id || f.name}>
                      {f.name}
                      {f.calories !== null ? ` (${f.calories} kcal)` : ''}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="form-grid form-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="track-page-qty">
                  Servings
                </label>
                <input
                  id="track-page-qty"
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
                <label className="field__label" htmlFor="track-page-date">
                  Date
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Calendar size={16} />
                  </span>
                  <input
                    id="track-page-date"
                    type="date"
                    className="input input--with-icon"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {selectedFood && (
              <div className="macro-strip">
                <div className="macro-pill">
                  <span className="macro-pill__label">Calories</span>
                  <span className="macro-pill__value">
                    {selectedFood.calories !== null
                      ? formatMetric(selectedFood.calories * (Number(quantity) || 1), ' kcal')
                      : '—'}
                  </span>
                </div>
                <div className="macro-pill">
                  <span className="macro-pill__label">Protein</span>
                  <span className="macro-pill__value">
                    {selectedFood.protein !== null
                      ? formatMetric(selectedFood.protein * (Number(quantity) || 1), 'g', 1)
                      : '—'}
                  </span>
                </div>
                <div className="macro-pill">
                  <span className="macro-pill__label">Carbs</span>
                  <span className="macro-pill__value">
                    {selectedFood.carbohydrates !== null
                      ? formatMetric(selectedFood.carbohydrates * (Number(quantity) || 1), 'g', 1)
                      : '—'}
                  </span>
                </div>
                <div className="macro-pill">
                  <span className="macro-pill__label">Fat</span>
                  <span className="macro-pill__value">
                    {selectedFood.fat !== null
                      ? formatMetric(selectedFood.fat * (Number(quantity) || 1), 'g', 1)
                      : '—'}
                  </span>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn--primary"
              disabled={submitting || !selectedFood}
            >
              {submitting ? (
                <span className="spinner" />
              ) : (
                <>
                  <Plus size={16} />
                  Log Food Entry
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
