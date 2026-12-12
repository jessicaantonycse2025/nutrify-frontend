import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CalendarDays, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { PageTransition } from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner } from '../../components/StateFeedback';
import { useAuth } from '../../hooks/useAuth';
import { getMyTracks, getMyTracksByDate } from '../../services/trackService';
import { extractApiError } from '../../utils/apiAdapters';
import {
  formatDisplayDate,
  formatMetric,
  getTodayISO,
  shiftDateISO,
  summarizeTrackEntries,
} from '../../utils/formatters';
import './UserPages.css';

export function FoodJournalPage() {
  const { user } = useAuth();
  const userId = user?.id;
  const [viewMode, setViewMode] = useState('date'); // 'date' | 'all'
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    (async () => {
      try {
        const list =
          viewMode === 'all'
            ? await getMyTracks(userId)
            : await getMyTracksByDate(userId, selectedDate);
        if (active) {
          setEntries(list);
          setError('');
        }
      } catch (err) {
        if (active) setError(extractApiError(err, 'Could not load food journal history.'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [userId, viewMode, selectedDate, reloadKey]);

  const loadJournal = () => {
    if (!userId) return;
    setLoading(true);
    setError('');
    setReloadKey((k) => k + 1);
  };

  const switchMode = (nextMode) => {
    setLoading(Boolean(userId));
    setViewMode(nextMode);
  };

  const changeDate = (nextDateOrUpdater) => {
    setLoading(Boolean(userId));
    setSelectedDate(nextDateOrUpdater);
  };

  const groupedByDate = useMemo(() => {
    const groups = {};
    entries.forEach((entry) => {
      const rawDate = entry.eatenDate ? String(entry.eatenDate).slice(0, 10) : 'Undated';
      if (!groups[rawDate]) groups[rawDate] = [];
      groups[rawDate].push(entry);
    });
    return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
  }, [entries]);

  return (
    <PageTransition>
      <div className="page-header">
        <div>
          <span className="eyebrow eyebrow--botanical">Historical Archive</span>
          <h1 className="page-header__title">Food Journal</h1>
          <p className="page-header__subtitle">
            Revisit previous nutrition logs by specific date or browse your complete tracking
            timeline.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button
            type="button"
            className={`btn btn--sm ${viewMode === 'date' ? 'btn--primary' : 'btn--outline'}`}
            onClick={() => switchMode('date')}
          >
            <CalendarDays size={15} />
            By Date
          </button>
          <button
            type="button"
            className={`btn btn--sm ${viewMode === 'all' ? 'btn--primary' : 'btn--outline'}`}
            onClick={() => switchMode('all')}
          >
            <BookOpen size={15} />
            All History
          </button>
        </div>
      </div>

      {viewMode === 'date' && (
        <div
          className="search-toolbar"
          style={{ justifyContent: 'space-between', marginBottom: 24 }}
        >
          <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
            Viewing: {formatDisplayDate(selectedDate)}
          </div>
          <div className="date-switcher">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => changeDate((d) => shiftDateISO(d, -1))}
              aria-label="Previous date"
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
              }}
              aria-label="Choose journal date"
            />
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => changeDate((d) => shiftDateISO(d, 1))}
              aria-label="Next date"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div style={{ marginBottom: 20 }}>
          <ErrorBanner message={error} onRetry={loadJournal} />
        </div>
      )}

      {loading ? (
        <div className="skeleton" style={{ height: 220 }} />
      ) : groupedByDate.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No journal records found"
          description={
            viewMode === 'date'
              ? `No foods were logged on ${selectedDate}. Try another date or view All History.`
              : 'Your food journal has no logged entries yet.'
          }
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {groupedByDate.map(([dateKey, items]) => {
            const totals = summarizeTrackEntries(items);
            return (
              <section key={dateKey} className="card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    paddingBottom: 14,
                    borderBottom: '1px solid var(--border-subtle)',
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <h2 style={{ fontSize: '1.35rem' }}>{formatDisplayDate(dateKey)}</h2>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {items.length} food item{items.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    <span className="badge badge--butter font-mono-num">
                      <Flame size={13} color="var(--coral-600)" />
                      {Math.round(totals.calories)} kcal
                    </span>
                    <span className="badge badge--botanical font-mono-num">
                      P {totals.protein.toFixed(1)}g
                    </span>
                    <span className="badge badge--tangerine font-mono-num">
                      C {totals.carbohydrates.toFixed(1)}g
                    </span>
                    <span className="badge badge--coral font-mono-num">
                      F {totals.fat.toFixed(1)}g
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {items.map((item) => (
                    <div key={item.id} className="track-row">
                      <div>
                        <div style={{ fontWeight: 700 }}>{item.foodName}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          Quantity: {item.quantity} · Protein: {formatMetric(item.protein, 'g', 1)} ·
                          Carbs: {formatMetric(item.carbohydrates, 'g', 1)} · Fat:{' '}
                          {formatMetric(item.fat, 'g', 1)} · Fiber: {formatMetric(item.fiber, 'g', 1)}
                        </div>
                      </div>
                      <span className="badge badge--aubergine font-mono-num">
                        {formatMetric(item.calories, ' kcal')}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </PageTransition>
  );
}
