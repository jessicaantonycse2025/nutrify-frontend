import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame, Plus, Utensils } from 'lucide-react';
import { formatMetric } from '../utils/formatters';

export function FoodArtwork({ imageUrl, name, height = 188 }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div
        style={{
          height,
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          background: 'var(--ivory-100)',
          position: 'relative',
        }}
      >
        <img
          src={imageUrl}
          alt={name}
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      style={{
        height,
        borderRadius: 'var(--radius-md)',
        background:
          'linear-gradient(135deg, var(--aubergine-900) 0%, var(--aubergine-700) 55%, var(--coral-500) 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        color: 'var(--ivory-50)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 110,
          height: 110,
          borderRadius: '50%',
          background: 'rgba(247, 201, 72, 0.22)',
          top: -28,
          right: -24,
        }}
      />
      <Utensils size={28} />
      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600 }}>
        {name}
      </span>
    </div>
  );
}

export function FoodCard({ food, onTrack }) {
  return (
    <article
      className="card card--interactive"
      style={{
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        height: '100%',
      }}
    >
      <div style={{ position: 'relative' }}>
        <FoodArtwork imageUrl={food.imageUrl} name={food.name} />
        {food.calories !== null && (
          <span
            className="badge badge--butter"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            <Flame size={13} color="var(--coral-600)" />
            <span className="font-mono-num">{formatMetric(food.calories)} kcal</span>
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        {food.category && (
          <span className="badge badge--botanical" style={{ alignSelf: 'flex-start' }}>
            {food.category}
          </span>
        )}
        <h3 style={{ fontSize: '1.22rem', color: 'var(--aubergine-950)' }}>{food.name}</h3>
        {food.servingSize && (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Serving: {food.servingSize}
          </p>
        )}
      </div>

      <div className="macro-strip">
        <div className="macro-pill">
          <span className="macro-pill__label">Protein</span>
          <span className="macro-pill__value">{formatMetric(food.protein, 'g', 1)}</span>
        </div>
        <div className="macro-pill">
          <span className="macro-pill__label">Carbs</span>
          <span className="macro-pill__value">{formatMetric(food.carbohydrates, 'g', 1)}</span>
        </div>
        <div className="macro-pill">
          <span className="macro-pill__label">Fat</span>
          <span className="macro-pill__value">{formatMetric(food.fat, 'g', 1)}</span>
        </div>
        <div className="macro-pill">
          <span className="macro-pill__label">Fiber</span>
          <span className="macro-pill__value">{formatMetric(food.fiber, 'g', 1)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
        <Link
          to={`/foods/${encodeURIComponent(food.name)}`}
          className="btn btn--outline btn--sm"
          style={{ flex: 1 }}
        >
          Details
          <ArrowUpRight size={15} />
        </Link>
        {onTrack && (
          <button
            type="button"
            className="btn btn--primary btn--sm"
            style={{ flex: 1 }}
            onClick={() => onTrack(food)}
          >
            <Plus size={15} />
            Track
          </button>
        )}
      </div>
    </article>
  );
}
