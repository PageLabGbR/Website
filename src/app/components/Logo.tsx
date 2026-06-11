export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" /> {/* sky-300 */}
          <stop offset="100%" stopColor="#0284c7" /> {/* sky-600 */}
        </linearGradient>
        
        <linearGradient id="whiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f0f9ff" /> {/* sky-50 */}
        </linearGradient>

        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.15" />
        </filter>
        <filter id="shadow-deep" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodOpacity="0.2" floodColor="#0284c7" />
        </filter>
      </defs>

      {/* Base Layer - Depth */}
      <rect
        x="15"
        y="15"
        width="70"
        height="70"
        rx="20"
        fill="url(#blueGrad)"
        filter="url(#shadow-deep)"
      />

      {/* Interlocking 'P' and 'L' shapes */}
      
      {/* The L shape */}
      <path
        d="M 35 30 L 35 70 L 65 70 L 65 55 L 50 55 L 50 30 Z"
        fill="url(#whiteGrad)"
        filter="url(#shadow)"
        stroke="#ffffff"
        strokeWidth="1"
      />

      {/* The P shape on top */}
      <path
        d="M 45 35 L 75 35 C 80.523 35 85 39.477 85 45 C 85 50.523 80.523 55 75 55 L 60 55 L 60 65 L 45 65 Z"
        fill="url(#blueGrad)"
        stroke="#ffffff"
        strokeWidth="2"
        filter="url(#shadow)"
      />
      {/* Inner hole of P */}
      <rect
        x="60"
        y="42"
        width="10"
        height="6"
        rx="2"
        fill="#ffffff"
      />
    </svg>
  );
}
