import { useEffect, useMemo, useState } from 'react';
import { Search, Sparkles, X } from 'lucide-react';
import { FoodCard } from '../../components/FoodCard';
import { PageTransition, StaggerContainer, StaggerItem } from '../../components/MotionPrimitives';
import { EmptyState, ErrorBanner, LoadingGrid } from '../../components/StateFeedback';
import { TrackModal } from '../../components/TrackModal';
import { getAllFoods, getFoodByName } from '../../services/foodService';
import { extractApiError } from '../../utils/apiAdapters';
import './UserPages.css';

export function BrowseFoodsPage() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchingApi, setSearchingApi] = useState(false);
  const [trackFoodTarget, setTrackFoodTarget] = useState(null);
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
        if (active) setError(extractApiError(err, 'Failed to load foods from the server.'));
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

  const categories = useMemo(() => {
    const unique = new Set(foods.map((f) => f.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [foods]);

  const filteredFoods = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return foods.filter((food) => {
      const matchesCategory =
        selectedCategory === 'All' || food.category === selectedCategory;
      const matchesQuery =
        !query ||
        food.name.toLowerCase().includes(query) ||
        (food.category && food.category.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [foods, searchTerm, selectedCategory]);

  const handleExactApiSearch = async (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) {
      loadFoods();
      return;
    }
    setSearchingApi(true);
    setError('');
    try {
      const result = await getFoodByName(q);
      if (result) {
        setFoods([result]);
      } else {
        setFoods([]);
      }
    } catch (err) {
      // Fall back to client filter display if backend exact search returns 404
      if (err.response?.status === 404) {
        setFoods([]);
      } else {
        setError(extractApiError(err, 'Food search failed.'));
      }
    } finally {
      setSearchingApi(false);
    }
  };

  const resetSearch = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    loadFoods();
  };

  return (
    <PageTransition>
      <div className="page-header">
        <div>
          <span className="eyebrow eyebrow--botanical">
            <Sparkles size={13} />
            Whole Food Directory
          </span>
          <h1 className="page-header__title">Browse Foods</h1>
          <p className="page-header__subtitle">
            Explore nutritional profiles stored in NUTRIFY, inspect full details, or log a
            serving directly to your daily tracker.
          </p>
        </div>
      </div>

      <form className="search-toolbar" onSubmit={handleExactApiSearch}>
        <div className="field__control" style={{ flex: '1 1 280px' }}>
          <span className="field__icon">
            <Search size={17} />
          </span>
          <input
            type="search"
            className="input input--with-icon"
            placeholder="Search foods by name (e.g. Avocado, Oats, Salmon)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search foods"
          />
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn--aubergine btn--sm" disabled={searchingApi}>
            {searchingApi ? <span className="spinner" /> : 'Search Server'}
          </button>
          {searchTerm && (
            <button type="button" className="btn btn--outline btn--sm" onClick={resetSearch}>
              <X size={14} /> Reset
            </button>
          )}
        </div>
      </form>

      {categories.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn--sm ${selectedCategory === cat ? 'btn--primary' : 'btn--outline'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div style={{ marginBottom: 22 }}>
          <ErrorBanner message={error} onRetry={loadFoods} />
        </div>
      )}

      {loading ? (
        <LoadingGrid count={6} />
      ) : filteredFoods.length === 0 ? (
        <EmptyState
          title="No matching foods found"
          description="Try another search query or reload the full food catalog from the backend."
          action={
            <button type="button" className="btn btn--primary btn--sm" onClick={resetSearch}>
              Show All Foods
            </button>
          }
        />
      ) : (
        <StaggerContainer className="foods-grid">
          {filteredFoods.map((food) => (
            <StaggerItem key={food.id || food.name}>
              <FoodCard food={food} onTrack={(selected) => setTrackFoodTarget(selected)} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      <TrackModal
        food={trackFoodTarget}
        isOpen={Boolean(trackFoodTarget)}
        onClose={() => setTrackFoodTarget(null)}
      />
    </PageTransition>
  );
}
