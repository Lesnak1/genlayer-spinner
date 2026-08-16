import React from 'react';

export interface GenLayerSpinnerProps {
  /** Size in pixels (width and height). Default is 64 */
  size?: number;
  /** Optional custom CSS classes */
  className?: string;
  /** Animation speed multiplier (1 = normal 2.4s, 0.5 = slow motion 4.8s). Default is 1 */
  speed?: number;
}

/**
 * GenLayer Official Animated Spinner
 *
 * Designed with GenLayer's iconic Neural Prism geometry and Consensus Orbit ring.
 * Pure SVG + CSS keyframes with 60fps hardware acceleration, zero runtime dependencies.
 */
export const GenLayerSpinner: React.FC<GenLayerSpinnerProps> = ({
  size = 64,
  className = '',
  speed = 1,
}) => {
  const duration = `${2.4 / speed}s`;
  const floatDuration = `${3.0 / speed}s`;

  return (
    <div
      className={`inline-flex items-center justify-center relative ${className}`}
      style={{ width: size, height: size }}
      role="status"
      aria-label="Loading GenLayer..."
    >
      <svg
        viewBox="0 0 98 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <style>{`
          @keyframes glPrismFloat {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-3px) scale(1.02); }
          }
          @keyframes glRingSpin {
            0% { transform: rotate(0deg); stroke-dashoffset: 280; }
            50% { stroke-dashoffset: 70; transform: rotate(180deg); }
            100% { transform: rotate(360deg); stroke-dashoffset: -140; }
          }
          @keyframes glShardLeft {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.95; }
            25% { transform: translate(-3.5px, -2px) scale(1.04); opacity: 1; filter: drop-shadow(0 0 8px rgba(0, 242, 254, 0.85)); }
            75% { transform: translate(2px, 1px) scale(0.96); opacity: 0.8; }
          }
          @keyframes glShardRight {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.95; }
            25% { transform: translate(3.5px, -2px) scale(1.04); opacity: 1; filter: drop-shadow(0 0 8px rgba(138, 43, 226, 0.85)); }
            75% { transform: translate(-2px, 1px) scale(0.96); opacity: 0.8; }
          }
          @keyframes glShardCore {
            0%, 100% { transform: scale(0.88); opacity: 0.7; }
            50% { transform: scale(1.18); opacity: 1; filter: drop-shadow(0 0 12px #00F5A0); }
          }
        `}</style>

        <defs>
          <linearGradient id="glLeftGrad" x1="0" y1="0" x2="44" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F2FE" />
            <stop offset="100%" stopColor="#4FACFE" />
          </linearGradient>
          <linearGradient id="glRightGrad" x1="53" y1="0" x2="98" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A2BE2" />
            <stop offset="100%" stopColor="#4FACFE" />
          </linearGradient>
          <linearGradient id="glCoreGrad" x1="39" y1="43" x2="58" y2="67" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F5A0" />
            <stop offset="100%" stopColor="#00F2FE" />
          </linearGradient>
          <linearGradient id="glRingGrad" x1="0" y1="0" x2="98" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F2FE" />
            <stop offset="50%" stopColor="#8A2BE2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00F5A0" />
          </linearGradient>
        </defs>

        <g style={{ animation: `glPrismFloat ${floatDuration} ease-in-out infinite`, transformOrigin: '48.5px 46px' }}>
          {/* Outer Consensus Orbit Ring */}
          <circle
            cx="48.5"
            cy="46"
            r="42"
            stroke="url(#glRingGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="70 210"
            style={{
              animation: `glRingSpin ${duration} linear infinite`,
              transformOrigin: '48.5px 46px',
            }}
          />

          {/* Left Prism Shard */}
          <polygon
            fill="url(#glLeftGrad)"
            points="44.26,32.35 27.72,67.12 43.29,74.9 0,91.93 44.26,0 44.26,32.35"
            style={{
              animation: `glShardLeft ${duration} cubic-bezier(0.4, 0, 0.2, 1) infinite`,
              transformOrigin: '48px 46px',
            }}
          />

          {/* Right Prism Shard */}
          <polygon
            fill="url(#glRightGrad)"
            points="53.5,32.35 70.04,67.12 54.47,74.9 97.76,91.93 53.5,0 53.5,32.35"
            style={{
              animation: `glShardRight ${duration} cubic-bezier(0.4, 0, 0.2, 1) infinite`,
              transformOrigin: '48px 46px',
            }}
          />

          {/* Core Adjudication Neural Shard */}
          <polygon
            fill="url(#glCoreGrad)"
            points="48.64,43.78 58.33,62.94 48.64,67.69 39.47,62.92 48.64,43.78"
            style={{
              animation: `glShardCore ${duration} cubic-bezier(0.4, 0, 0.2, 1) infinite`,
              transformOrigin: '48px 55px',
            }}
          />
        </g>
      </svg>
    </div>
  );
};

export default GenLayerSpinner;
