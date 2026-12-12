import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Database, Eye, PlusCircle, Search, X } from 'lucide-react';
import { FoodArtwork } from '../../components/FoodCard';
import { PageTransition } from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner, LoadingGrid } from '../../components/StateFeedback';
import { getAllFoods, getFoodByName } from '../../services/foodService';
import { extractApiError } from '../../utils/apiAdapters';
import { formatMetric } from '../../utils/formatters';
import '../user/UserPages.css';

export function ManageFoodsPage() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchingServer, setSearchingServer] = useState(false);
  const [inspectingFood, setInspectingFood] = useState(null);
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
        if (active) setError(extractApiError(err, 'Could not load food catalog.'));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const loadFoods = () => {
    setLoading(true);
    setError('');
    setReloadKey((k) => k + 1);
  };

  const filteredFoods = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return foods;
    return foods.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        (f.category && f.category.toLowerCase().includes(q))
    );
  }, [foods, searchTerm]);

  const handleServerSearch = async (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) {
      loadFoods();
      return;
    }
    setSearchingServer(true);
    setError('');
    try {
      const item = await getFoodByName(q);
      setFoods(item ? [item] : []);
    } catch (err) {
      if (err.response?.status === 404) {
        setFoods([]);
      } else {
        setError(extractApiError(err, 'Server food lookup failed.'));
      }
    } finally {
      setSearchingServer(false);
    }
  };

  return (
    <PageTransition>
      <div className="page-header">
        <div>
          <span className="eyebrow eyebrow--aubergine">Catalog Administration</span>
          <h1 className="page-header__title">Manage Foods</h1>
          <p className="page-header__subtitle">
            Search, filter, and audit all food entries currently stored in the backend database.
          </p>
        </div>

        <Link to="/admin/foods/add" className="btn btn--primary">
          <PlusCircle size={16} />
          Add New Food
        </Link>
      </div>

      <form className="search-toolbar" onSubmit={handleServerSearch}>
        <div className="field__control" style={{ flex: '1 1 280px' }}>
          <span className="field__icon">
            <Search size={17} />
          </span>
          <input
            type="search"
            className="input input--with-icon"
            placeholder="Filter catalog or query exact food name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search catalog"
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" className="btn btn--aubergine btn--sm" disabled={searchingServer}>
            {searchingServer ? <span className="spinner" /> : 'Query API'}
          </button>
          {searchTerm && (
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => {
                setSearchTerm('');
                loadFoods();
              }}
            >
              <X size={14} /> Reset
            </button>
          )}
        </div>
      </form>

      {error && (
        <div style={{ marginBottom: 20 }}>
          <ErrorBanner message={error} onRetry={loadFoods} />
        </div>
      )}

      {loading ? (
        <LoadingGrid count={6} />
      ) : filteredFoods.length === 0 ? (
        <EmptyState
          icon={Database}
          title="No foods match your query"
          description="Clear the search filter or add a new food entry to the database."
          action={
            <Link to="/admin/foods/add" className="btn btn--primary btn--sm">
              <PlusCircle size={15} /> Add Food
            </Link>
          }
        />
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr
                  style={{
                    background: 'var(--ivory-100)',
                    borderBottom: '1px solid var(--border-subtle)',
                    fontSize: '0.78rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--text-muted)',
                  }}
                >
                  <th style={{ padding: '14px 18px' }}>Food</th>
                  <th style={{ padding: '14px 16px' }}>Calories</th>
                  <th style={{ padding: '14px 16px' }}>Protein</th>
                  <th style={{ padding: '14px 16px' }}>Carbs</th>
                  <th style={{ padding: '14px 16px' }}>Fat</th>
                  <th style={{ padding: '14px 16px' }}>Fiber</th>
                  <th style={{ padding: '14px 18px', textAlign: 'right' }}>Inspect</th>
                </tr>
              </thead>
              <tbody>
                {filteredFoods.map((food) => (
                  <tr
                    key={food.id || food.name}
                    style={{ borderBottom: '1px solid var(--border-subtle)' }}
                  >
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 48, height: 48, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                          <FoodArtwork imageUrl={food.imageUrl} name={food.name} height={48} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{food.name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {food.category || 'Uncategorized'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="font-mono-num" style={{ padding: '14px 16px', fontWeight: 600 }}>
                      {formatMetric(food.calories, ' kcal')}
                    </td>
                    <td className="font-mono-num" style={{ padding: '14px 16px' }}>
                      {formatMetric(food.protein, 'g', 1)}
                    </td>
                    <td className="font-mono-num" style={{ padding: '14px 16px' }}>
                      {formatMetric(food.carbohydrates, 'g', 1)}
                    </td>
                    <td className="font-mono-num" style={{ padding: '14px 16px' }}>
                      {formatMetric(food.fat, 'g', 1)}
                    </td>
                    <td className="font-mono-num" style={{ padding: '14px 16px' }}>
                      {formatMetric(food.fiber, 'g', 1)}
                    </td>
                    <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => setInspectingFood(food)}
                      >
                        <Eye size={14} /> Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inspect Raw Payload Modal */}
      <AnimatePresence>
        {inspectingFood && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectingFood(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem' }}>{inspectingFood.name}</h2>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setInspectingFood(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Raw record returned by backend API:
              </p>
              <pre
                style={{
                  marginTop: 14,
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--aubergine-950)',
                  color: 'var(--butter-300)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  overflowX: 'auto',
                }}
              >
                {JSON.stringify(inspectingFood.raw, null, 2)}
              </pre>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
