import { motion } from 'framer-motion';

export function MacroChart({ protein = 0, carbohydrates = 0, fat = 0, fiber = 0, calories = 0 }) {
  const p = Number(protein) || 0;
  const c = Number(carbohydrates) || 0;
  const f = Number(fat) || 0;
  const fi = Number(fiber) || 0;
  const totalGrams = p + c + f;

  const segments = [
    { key: 'protein', label: 'Protein', value: p, color: '#349A64', bg: 'var(--botanical-100)' },
    { key: 'carbs', label: 'Carbs', value: c, color: '#FF832B', bg: 'var(--tangerine-100)' },
    { key: 'fat', label: 'Fat', value: f, color: '#FF5B4D', bg: 'var(--coral-100)' },
    { key: 'fiber', label: 'Fiber', value: fi, color: '#F7C948', bg: 'var(--butter-100)' },
  ];

  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  // Build stacked SVG donut arcs from real tracked grams
  const macroArcs = [
    { key: 'protein', value: p, color: '#349A64' },
    { key: 'carbs', value: c, color: '#FF832B' },
    { key: 'fat', value: f, color: '#FF5B4D' },
  ];

  let accumulatedOffset = 0;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(150px, 180px) minmax(0, 1fr)',
        gap: 24,
        alignItems: 'center',
      }}
      className="macro-chart-layout"
    >
      <div style={{ position: 'relative', width: 164, height: 164, margin: '0 auto' }}>
        <svg viewBox="0 0 150 150" width="164" height="164" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="var(--ivory-200)"
            strokeWidth="16"
          />
          {totalGrams > 0 &&
            macroArcs.map((arc) => {
              const fraction = arc.value / totalGrams;
              const dashLength = fraction * circumference;
              const dashOffset = -accumulatedOffset;
              accumulatedOffset += dashLength;

              return (
                <motion.circle
                  key={arc.key}
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="16"
                  strokeLinecap="butt"
                  strokeDasharray={`${dashLength} ${circumference}`}
                  strokeDashoffset={dashOffset}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
              );
            })}
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <span
            className="font-mono-num"
            style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--aubergine-950)' }}
          >
            {Math.round(calories).toLocaleString()}
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}
          >
            kcal logged
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {segments.map((seg) => {
          const pct = totalGrams > 0 && seg.key !== 'fiber' ? Math.round((seg.value / totalGrams) * 100) : null;
          const barWidth =
            totalGrams > 0 ? Math.min(100, Math.round((seg.value / Math.max(totalGrams, 1)) * 100)) : 0;
          return (
            <div key={seg.key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: seg.color,
                    }}
                  />
                  {seg.label}
                </span>
                <span className="font-mono-num" style={{ fontWeight: 600 }}>
                  {seg.value.toFixed(1)}g{pct !== null ? ` · ${pct}%` : ''}
                </span>
              </div>
              <div
                style={{
                  height: 8,
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--ivory-200)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${barWidth}%` }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    height: '100%',
                    borderRadius: 'var(--radius-pill)',
                    background: seg.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
