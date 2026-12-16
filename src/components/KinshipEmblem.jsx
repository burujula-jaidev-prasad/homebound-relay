import { useId } from 'react';

/**
 * <KinshipEmblem />
 * Shield Crest enclosing two interlocking woven arcs ("Own People")
 * and a central North-Star highway diamond.
 */
export function KinshipEmblem({ size = 38, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const shieldId = `hb-nf-shield-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label="HomeBound Relay Shield Emblem"
      className={`shrink-0 drop-shadow-[0_0_12px_rgba(229,9,20,0.45)] ${className}`}
    >
      <defs>
        <linearGradient id={shieldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E50914" />
          <stop offset="55%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
      </defs>

      <path
        d="M32 4 L54 12.5 V30 C54 44 44.5 54 32 59.5 C19.5 54 10 44 10 30 V12.5 L32 4 Z"
        fill={`url(#${shieldId})`}
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.4"
      />
      <path
        d="M32 8 L50 15 V30 C50 41.8 42.2 50 32 54.8 C21.8 50 14 41.8 14 30 V15 L32 8 Z"
        fill="none"
        stroke="rgba(16,185,129,0.4)"
        strokeWidth="1"
      />

      {/* Interlocking Woven Arcs ("Own People") */}
      <path
        d="M20 29 C20 21.5 28.5 18.5 35 23 C39.5 26 41 33 36.5 38.5 C33 42.8 26.5 43 23 39.5"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M44 33 C44 40.5 35.5 43.5 29 39 C24.5 36 23 29 27.5 23.5 C31 19.2 37.5 19 41 22.5"
        fill="none"
        stroke="#10B981"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Central North-Star Highway Diamond */}
      <path
        d="M32 23 L35 28 L40 31 L35 34 L32 39 L29 34 L24 31 L29 28 Z"
        fill="#FFFFFF"
      />
      <circle cx="32" cy="31" r="2" fill="#E50914" />
    </svg>
  );
}
