import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Image as ImageIcon, PlusCircle } from 'lucide-react';
import { FoodArtwork } from '../../components/FoodCard';
import { PageTransition } from '../../components/MotionPrimitives';
import { addFood } from '../../services/foodService';
import { extractApiError } from '../../utils/apiAdapters';
import '../user/UserPages.css';

const INITIAL_FORM = {
  name: '',
  calories: '',
  protein: '',
  carbohydrates: '',
  fat: '',
  fiber: '',
  category: '',
  servingSize: '',
  imageUrl: '',
  description: '',
};

export function AddFoodPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Food name is required.';
    ['calories', 'protein', 'carbohydrates', 'fat', 'fiber'].forEach((key) => {
      const val = form[key];
      if (val === '' || !Number.isFinite(Number(val)) || Number(val) < 0) {
        next[key] = 'Enter a non-negative number.';
      }
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await addFood(form);
      setSuccessMsg(`"${form.name.trim()}" was added to the NUTRIFY food database.`);
      setForm(INITIAL_FORM);
    } catch (err) {
      setApiError(extractApiError(err, 'Failed to create food entry.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div style={{ marginBottom: 16 }}>
        <Link to="/admin/foods" className="btn btn--ghost btn--sm">
          <ArrowLeft size={16} /> Back to Manage Foods
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow eyebrow--botanical">Publish Catalog Entry</span>
          <h1 className="page-header__title">Add New Food</h1>
          <p className="page-header__subtitle">
            Submit verified nutritional data directly to <code style={{ fontFamily: 'var(--font-mono)' }}>POST /api/foods/addfood</code>.
          </p>
        </div>
      </div>

      <div className="dashboard-split">
        <div className="card">
          {apiError && (
            <div className="alert alert--error" style={{ marginBottom: 18 }}>
              {apiError}
            </div>
          )}

          {successMsg && (
            <div className="alert alert--success" style={{ marginBottom: 18, justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={18} />
                {successMsg}
              </span>
              <Link to="/admin/foods" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                View Catalog
              </Link>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-grid" noValidate>
            <div className="form-grid form-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="food-name">
                  Food Name *
                </label>
                <input
                  id="food-name"
                  type="text"
                  className={`input ${errors.name ? 'input--error' : ''}`}
                  placeholder="e.g. Roasted Sweet Potato Bowl"
                  value={form.name}
                  onChange={handleChange('name')}
                />
                {errors.name && <span className="field__error">{errors.name}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="food-category">
                  Category <span className="field__hint">optional</span>
                </label>
                <input
                  id="food-category"
                  type="text"
                  className="input"
                  placeholder="e.g. Whole Grains, Fruit, Protein"
                  value={form.category}
                  onChange={handleChange('category')}
                />
              </div>
            </div>

            <div className="form-grid form-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="food-calories">
                  Calories (kcal) *
                </label>
                <input
                  id="food-calories"
                  type="number"
                  step="0.1"
                  className={`input ${errors.calories ? 'input--error' : ''}`}
                  placeholder="240"
                  value={form.calories}
                  onChange={handleChange('calories')}
                />
                {errors.calories && <span className="field__error">{errors.calories}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="food-protein">
                  Protein (g) *
                </label>
                <input
                  id="food-protein"
                  type="number"
                  step="0.1"
                  className={`input ${errors.protein ? 'input--error' : ''}`}
                  placeholder="12.5"
                  value={form.protein}
                  onChange={handleChange('protein')}
                />
                {errors.protein && <span className="field__error">{errors.protein}</span>}
              </div>
            </div>

            <div className="form-grid form-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="food-carbs">
                  Carbohydrates (g) *
                </label>
                <input
                  id="food-carbs"
                  type="number"
                  step="0.1"
                  className={`input ${errors.carbohydrates ? 'input--error' : ''}`}
                  placeholder="32"
                  value={form.carbohydrates}
                  onChange={handleChange('carbohydrates')}
                />
                {errors.carbohydrates && <span className="field__error">{errors.carbohydrates}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="food-fat">
                  Fat (g) *
                </label>
                <input
                  id="food-fat"
                  type="number"
                  step="0.1"
                  className={`input ${errors.fat ? 'input--error' : ''}`}
                  placeholder="7"
                  value={form.fat}
                  onChange={handleChange('fat')}
                />
                {errors.fat && <span className="field__error">{errors.fat}</span>}
              </div>
            </div>

            <div className="form-grid form-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="food-fiber">
                  Fiber (g) *
                </label>
                <input
                  id="food-fiber"
                  type="number"
                  step="0.1"
                  className={`input ${errors.fiber ? 'input--error' : ''}`}
                  placeholder="5.5"
                  value={form.fiber}
                  onChange={handleChange('fiber')}
                />
                {errors.fiber && <span className="field__error">{errors.fiber}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="food-serving">
                  Serving Size <span className="field__hint">optional</span>
                </label>
                <input
                  id="food-serving"
                  type="text"
                  className="input"
                  placeholder="e.g. 100g or 1 bowl"
                  value={form.servingSize}
                  onChange={handleChange('servingSize')}
                />
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="food-img">
                Image URL <span className="field__hint">optional</span>
              </label>
              <div className="field__control">
                <span className="field__icon">
                  <ImageIcon size={16} />
                </span>
                <input
                  id="food-img"
                  type="url"
                  className="input input--with-icon"
                  placeholder="https://example.com/food.jpg"
                  value={form.imageUrl}
                  onChange={handleChange('imageUrl')}
                />
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="food-desc">
                Description <span className="field__hint">optional</span>
              </label>
              <textarea
                id="food-desc"
                rows={3}
                className="textarea"
                placeholder="Brief editorial notes about preparation or key micronutrients..."
                value={form.description}
                onChange={handleChange('description')}
              />
            </div>

            <button type="submit" className="btn btn--primary btn--lg" disabled={submitting}>
              {submitting ? (
                <span className="spinner" />
              ) : (
                <>
                  <PlusCircle size={17} />
                  Publish Food to Database
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Card Preview */}
        <div className="card card--warm">
          <span className="eyebrow">Live Preview</span>
          <h2 style={{ fontSize: '1.35rem', marginTop: 12, marginBottom: 16 }}>
            Member Card Appearance
          </h2>

          <FoodArtwork
            imageUrl={form.imageUrl.trim() || null}
            name={form.name.trim() || 'Food Name Preview'}
            height={210}
          />

          <h3 style={{ fontSize: '1.3rem', marginTop: 14 }}>
            {form.name.trim() || 'Food Name Preview'}
          </h3>
          {form.category && (
            <span className="badge badge--botanical" style={{ marginTop: 8 }}>
              {form.category}
            </span>
          )}

          <div className="macro-strip" style={{ marginTop: 16 }}>
            <div className="macro-pill">
              <span className="macro-pill__label">Calories</span>
              <span className="macro-pill__value">{form.calories || '0'} kcal</span>
            </div>
            <div className="macro-pill">
              <span className="macro-pill__label">Protein</span>
              <span className="macro-pill__value">{form.protein || '0'}g</span>
            </div>
            <div className="macro-pill">
              <span className="macro-pill__label">Carbs</span>
              <span className="macro-pill__value">{form.carbohydrates || '0'}g</span>
            </div>
            <div className="macro-pill">
              <span className="macro-pill__label">Fat</span>
              <span className="macro-pill__value">{form.fat || '0'}g</span>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
