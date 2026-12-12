import { AlertCircle, Leaf, RefreshCw } from 'lucide-react';

export function LoadingGrid({ count = 6 }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
        gap: 20,
      }}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="card"
          style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div className="skeleton" style={{ height: 170, width: '100%' }} />
          <div className="skeleton" style={{ height: 22, width: '70%' }} />
          <div className="skeleton" style={{ height: 16, width: '45%' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div className="skeleton" style={{ height: 42 }} />
            <div className="skeleton" style={{ height: 42 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="alert alert--error" role="alert" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <AlertCircle size={19} style={{ flexShrink: 0 }} />
        <span>{message}</span>
      </div>
      {onRetry && (
        <button type="button" className="btn btn--outline btn--sm" onClick={onRetry}>
          <RefreshCw size={14} />
          Retry
        </button>
      )}
    </div>
  );
}

export function EmptyState({ icon: Icon = Leaf, title, description, action }) {
  return (
    <div className="state-panel">
      <div className="state-panel__icon">
        <Icon size={26} />
      </div>
      <h3 style={{ fontSize: '1.35rem', color: 'var(--aubergine-950)' }}>{title}</h3>
      {description && (
        <p style={{ maxWidth: 440, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
