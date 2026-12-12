import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Flame, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { addFoodTrack } from '../services/trackService';
import { extractApiError } from '../utils/apiAdapters';
import { formatMetric, getTodayISO } from '../utils/formatters';

export function TrackModal({ food, isOpen, onClose, onTracked, defaultDate }) {
  const { user } = useAuth();
  const [quantity, setQuantity] = useState('1');
  const [eatenDate, setEatenDate] = useState(defaultDate || getTodayISO());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen || !food) return null;

  const qtyNum = Number(quantity) > 0 ? Number(quantity) : 1;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!user?.id) {
      setError('User ID is missing from your session. Please sign in again.');
      return;
    }

    if (!food?.id) {
      setError('Selected food item is missing an identifier from the backend.');
      return;
    }

    setSubmitting(true);
    try {
      await addFoodTrack({
        userId: user.id,
        food,
        quantity: qtyNum,
        eatenDate,
      });
      setSuccessMsg(`${food.name} logged for ${eatenDate}.`);
      if (onTracked) onTracked();
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 900);
    } catch (err) {
      setError(extractApiError(err, 'Could not track this food. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-panel"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div>
              <span className="eyebrow eyebrow--botanical">Log Meal Entry</span>
              <h2 style={{ fontSize: '1.65rem', marginTop: 10 }}>{food.name}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="btn btn--ghost"
              style={{ padding: 8 }}
            >
              <X size={20} />
            </button>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'var(--ivory-100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Flame size={18} color="var(--coral-500)" />
              <span style={{ fontWeight: 700 }}>Estimated for {qtyNum} serving(s):</span>
            </div>
            <span className="font-mono-num" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              {food.calories !== null ? `${Math.round(food.calories * qtyNum)} kcal` : '—'}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="form-grid" style={{ marginTop: 20 }}>
            {error && <div className="alert alert--error">{error}</div>}
            {successMsg && (
              <div className="alert alert--success">
                <CheckCircle2 size={18} />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="form-grid form-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="track-qty">
                  Servings / Quantity
                </label>
                <input
                  id="track-qty"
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
                <label className="field__label" htmlFor="track-date">
                  Date
                </label>
                <div className="field__control">
                  <span className="field__icon">
                    <Calendar size={16} />
                  </span>
                  <input
                    id="track-date"
                    type="date"
                    className="input input--with-icon"
                    value={eatenDate}
                    onChange={(e) => setEatenDate(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="macro-strip">
              <div className="macro-pill">
                <span className="macro-pill__label">Protein</span>
                <span className="macro-pill__value">
                  {food.protein !== null ? formatMetric(food.protein * qtyNum, 'g', 1) : '—'}
                </span>
              </div>
              <div className="macro-pill">
                <span className="macro-pill__label">Carbs</span>
                <span className="macro-pill__value">
                  {food.carbohydrates !== null
                    ? formatMetric(food.carbohydrates * qtyNum, 'g', 1)
                    : '—'}
                </span>
              </div>
              <div className="macro-pill">
                <span className="macro-pill__label">Fat</span>
                <span className="macro-pill__value">
                  {food.fat !== null ? formatMetric(food.fat * qtyNum, 'g', 1) : '—'}
                </span>
              </div>
              <div className="macro-pill">
                <span className="macro-pill__label">Fiber</span>
                <span className="macro-pill__value">
                  {food.fiber !== null ? formatMetric(food.fiber * qtyNum, 'g', 1) : '—'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
              <button type="button" className="btn btn--outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary" disabled={submitting}>
                {submitting ? <span className="spinner" /> : 'Save to Food Log'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
