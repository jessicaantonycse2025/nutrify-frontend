import { Link } from 'react-router-dom';

export function BrandLogo({ light = false, to = '/', subtitle = null }) {
  return (
    <Link to={to} className={`brand-mark ${light ? 'brand-mark--light' : ''}`}>
      <span className="brand-mark__badge" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
          <circle cx="29" cy="11" r="7" fill="#FF5B4D" />
          <path
            d="M8 29C8 17.9543 16.9543 9 28 9C28 20.0457 19.0457 29 8 29Z"
            fill="#349A64"
          />
          <circle cx="14" cy="14" r="3.5" fill="#F7C948" />
        </svg>
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
        <span>NUTRIFY</span>
        {subtitle && (
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.64rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              opacity: 0.72,
              marginTop: 2,
            }}
          >
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
