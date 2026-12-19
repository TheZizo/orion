import React, { useId } from 'react';
import { SparkleStar } from '@/components/motifs/SparkleStar';

export interface MotionTrailDividerProps {
  from?: 'navy' | 'offwhite' | 'white' | 'paper';
  to?: 'navy' | 'offwhite' | 'white' | 'paper';
  height?: number;
  className?: string;
}

const SURFACE_HEX: Record<'navy' | 'offwhite' | 'white' | 'paper', string> = {
  navy: '#0B132B',
  offwhite: '#F8F9FA',
  white: '#FFFFFF',
  paper: '#F7F5F0',
};

/**
 * MotionTrailDivider Component
 *
 * Graceful sweeping planetary horizon curve transitioning seamlessly between
 * Midnight Navy (#0B132B) and Daylight Off-White (#F8F9FA) in either direction.
 */
export function MotionTrailDivider({
  from = 'navy',
  to = 'offwhite',
  height = 56,
  className = '',
}: MotionTrailDividerProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `rimStreakGrad-${uid}`;
  const glowId = `rimGlow-${uid}`;

  const emberColor = '#e35619';
  const topHex = SURFACE_HEX[from];
  const bottomHex = SURFACE_HEX[to];
  const isRisingIntoNavy = from !== 'navy' && to === 'navy';

  return (
    <div
      aria-hidden="true"
      style={{ height: `${height}px`, backgroundColor: topHex }}
      className={`w-full relative overflow-hidden select-none ${className}`.trim()}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={emberColor} stopOpacity="0" />
            <stop offset="30%" stopColor={emberColor} stopOpacity="0.45" />
            <stop offset="70%" stopColor={emberColor} stopOpacity="0.88" />
            <stop offset="100%" stopColor={emberColor} stopOpacity="1" />
          </linearGradient>

          <filter id={glowId} x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Top Surface Fill */}
        <rect width="1440" height="56" fill={topHex} />

        {/* Subtle atmospheric graticule curve */}
        <path
          d="M 0 32 Q 720 0 1440 32"
          fill="none"
          stroke={
            isRisingIntoNavy
              ? 'rgba(11,19,43,0.06)'
              : 'rgba(248,249,250,0.06)'
          }
          strokeWidth="1"
        />

        {/* Lower Surface Planetary Arc */}
        <path
          d="M 0 56 L 0 38 Q 720 6 1440 38 L 1440 56 Z"
          fill={bottomHex}
        />

        {/* Luminous Tapered Ember Rim-Light along the Horizon */}
        <path
          d="M 180 31 Q 720 6 1260 31"
          fill="none"
          stroke={emberColor}
          strokeWidth="4"
          opacity={isRisingIntoNavy ? '0.24' : '0.3'}
          filter={`url(#${glowId})`}
        />
        <path
          d="M 180 31 Q 720 6 1260 31"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.75"
        />

        {/* Crisp 1px Architectural Dividing Line */}
        <path
          d="M 0 38 Q 720 6 1440 38"
          fill="none"
          stroke={
            isRisingIntoNavy
              ? 'rgba(248,249,250,0.14)'
              : 'rgba(11,19,43,0.12)'
          }
          strokeWidth="1"
        />

        {/* Culminating 4-Point Ember Sparkle Star on Horizon */}
        <g transform="translate(1254, 25)">
          <SparkleStar size={12} color={emberColor} />
        </g>
      </svg>
    </div>
  );
}

export default MotionTrailDivider;
