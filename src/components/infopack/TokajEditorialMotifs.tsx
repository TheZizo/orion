import React, { useId } from 'react';

/**
 * Whisper-thin topographic hillside contours & Bodrog river bend motif
 * representing the Tokaj wine region around Bodrogkeresztúr.
 * Intentionally ultra-low contrast so reading legibility stays effortless.
 */
export function TokajContourBackdrop({
  variant = 'right',
  className = '',
}: {
  variant?: 'right' | 'left';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 640 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        variant === 'left' ? '-scale-x-100' : ''
      } ${className}`.trim()}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rolling Tokaj hillside topographic contours */}
      <path
        d="M 40 320 C 140 280 210 296 310 238 C 410 180 480 112 620 84"
        stroke="rgba(11,19,43,0.055)"
        strokeWidth="1.2"
      />
      <path
        d="M 92 344 C 194 294 268 308 364 246 C 458 186 520 132 634 114"
        stroke="rgba(11,19,43,0.05)"
        strokeWidth="1.1"
      />
      <path
        d="M 152 356 C 248 310 318 320 408 258 C 490 202 550 158 640 148"
        stroke="rgba(11,19,43,0.045)"
        strokeWidth="1"
      />
      <path
        d="M 222 360 C 312 324 374 328 452 274 C 520 226 574 190 640 184"
        stroke="rgba(11,19,43,0.04)"
        strokeWidth="1"
      />
      <path
        d="M 304 360 C 384 334 434 334 502 288 C 554 252 596 226 640 222"
        stroke="rgba(11,19,43,0.035)"
        strokeWidth="1"
      />

      {/* Bodrog river subtle bend */}
      <path
        d="M 20 264 C 122 252 178 214 276 204 C 374 194 426 140 536 92"
        stroke="rgba(227,86,25,0.14)"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />

      {/* Quiet Bodrogkeresztúr beacon node */}
      <circle cx="468" cy="126" r="14" stroke="rgba(227,86,25,0.16)" strokeWidth="1" />
      <circle cx="468" cy="126" r="3.2" fill="#E35619" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Circular European travel cancellation stamp SVG for the Tokaj exchange.
 * Pure decorative editorial charm in open whitespace; zero box clutter.
 */
export function TokajPassportStamp({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `stamp-top-${uid}`;
  const bottomArcId = `stamp-bottom-${uid}`;

  const ringColor =
    tone === 'dark' ? 'rgba(248,249,250,0.22)' : 'rgba(11,19,43,0.22)';
  const textColor =
    tone === 'dark' ? 'rgba(248,249,250,0.58)' : 'rgba(11,19,43,0.58)';
  const accentColor = '#E35619';

  return (
    <svg
      viewBox="0 0 180 180"
      width="172"
      height="172"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none -rotate-6 ${className}`.trim()}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <path
          id={topArcId}
          d="M 32 90 A 58 58 0 0 1 148 90"
        />
        <path
          id={bottomArcId}
          d="M 148 90 A 58 58 0 0 1 32 90"
        />
      </defs>

      {/* Outer double postal cancellation rings */}
      <circle
        cx="90"
        cy="90"
        r="82"
        stroke={ringColor}
        strokeWidth="1.25"
        strokeDasharray="6 3"
      />
      <circle cx="90" cy="90" r="74" stroke={ringColor} strokeWidth="1" />
      <circle cx="90" cy="90" r="46" stroke={ringColor} strokeWidth="0.9" />

      {/* Top curved place label */}
      <text
        fill={textColor}
        fontSize="10"
        fontWeight="600"
        letterSpacing="2.4"
        className="font-display"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          BODROGKERESZTÚR
        </textPath>
      </text>

      {/* Bottom curved region label */}
      <text
        fill={textColor}
        fontSize="10"
        fontWeight="600"
        letterSpacing="2.6"
        className="font-display"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          TOKAJ, HUNGARY
        </textPath>
      </text>

      {/* Center exchange date + tiny 4-point Orion star */}
      <path
        d="M 90 58 Q 90 65 97 65 Q 90 65 90 72 Q 90 65 83 65 Q 90 65 90 58 Z"
        fill={accentColor}
      />
      <text
        x="90"
        y="91"
        textAnchor="middle"
        fill={tone === 'dark' ? '#F8F9FA' : '#0B132B'}
        fillOpacity="0.88"
        fontSize="12"
        fontWeight="700"
        className="font-display tabular-nums"
      >
        18–28 MAR
      </text>
      <text
        x="90"
        y="106"
        textAnchor="middle"
        fill={accentColor}
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="1.4"
        className="font-display tabular-nums"
      >
        2027
      </text>
      <text
        x="90"
        y="121"
        textAnchor="middle"
        fill={textColor}
        fontSize="8"
        fontWeight="600"
        letterSpacing="1.6"
        className="font-display"
      >
        ERASMUS+
      </text>
    </svg>
  );
}
