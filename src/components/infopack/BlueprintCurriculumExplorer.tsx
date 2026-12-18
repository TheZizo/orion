'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { SparkleStar } from '@/components/motifs/SparkleStar';

type TrackId = 'everyday' | 'protection' | 'enterprise';
type DrawerTabId = 'all' | 'learning' | 'activities';

interface CurriculumTrack {
  id: TrackId;
  num: string;
  indexLabel: string;
  instrumentLabel: string;
  diagramAria: string;
  title: string;
  subtitle: string;
  topics: string[];
  activities: string[];
}

const TRACKS: CurriculumTrack[] = [
  {
    id: 'everyday',
    num: '01',
    indexLabel: '01 / 03',
    instrumentLabel: '50 / 30 / 20 astrolabe',
    diagramAria:
      'Concentric budget proportion arcs sweeping to 50 percent, 30 percent, and 20 percent around a central Ember compass star',
    title: 'Everyday Money',
    subtitle: 'Budgeting, saving, and real-life choices',
    topics: [
      'The difference between needs and wants, and how to build a budget from your real income',
      'Saving strategies such as the 50/30/20 rule, and setting financial goals with a plan to reach them',
      'What inflation does to your purchasing power and savings',
    ],
    activities: [
      'Workshops and budgeting simulations',
      'Icebreakers and teambuilding games',
      'Creating a booklet of money tips for young people',
    ],
  },
  {
    id: 'protection',
    num: '02',
    indexLabel: '02 / 03',
    instrumentLabel: 'Scam-radar shield',
    diagramAria:
      'Rotating concentric calibration rings and radar ripple locking onto a protected central beacon',
    title: 'Banking & Safety',
    subtitle: 'Understanding institutions and staying protected',
    topics: [
      'How taxes, loans and interest rates work',
      'Online banking, digital payments and staying safe from cyber risks',
      'How to spot common financial scams and fraud',
    ],
    activities: [
      'Debates and open discussions',
      'Research and group work',
      'City visit to Tokaj with tasks to complete',
    ],
  },
  {
    id: 'enterprise',
    num: '03',
    indexLabel: '03 / 03',
    instrumentLabel: 'Scenario trajectories',
    diagramAria:
      'Three branching trajectory curves tracing outward from an origin node to blooming star milestones',
    title: 'Future & Enterprise',
    subtitle: 'Crypto realities, entrepreneurship, and AI tools',
    topics: [
      'Myths and facts about crypto currencies',
      'Thinking like an entrepreneur through business simulations',
      'Using AI to test budget scenarios',
    ],
    activities: [
      'Business decision games',
      'Intercultural night',
      'Youthpass reflection',
    ],
  },
];

const DIAL_TICKS = Array.from({ length: 24 }, (_, idx) => {
  const angleRad = (idx * 15 * Math.PI) / 180;
  const isMajor = idx % 6 === 0;
  const innerR = isMajor ? 74 : 78;
  const outerR = 82;
  return {
    x1: Number((180 + Math.cos(angleRad) * innerR).toFixed(2)),
    y1: Number((100 + Math.sin(angleRad) * innerR).toFixed(2)),
    x2: Number((180 + Math.cos(angleRad) * outerR).toFixed(2)),
    y2: Number((100 + Math.sin(angleRad) * outerR).toFixed(2)),
    isMajor,
  };
});

const SHIELD_NODES = [
  { cx: 108, cy: 62, delay: '0.12s', ember: false },
  { cx: 256, cy: 68, delay: '0.24s', ember: true },
  { cx: 246, cy: 142, delay: '0.36s', ember: false },
  { cx: 116, cy: 144, delay: '0.46s', ember: false },
] as const;

const VENTURE_MILESTONES = [
  { cx: 306, cy: 42, r: 9, color: '#E35619', delay: '0.28s' },
  { cx: 286, cy: 96, r: 6.5, color: '#F8F9FA', delay: '0.42s' },
  { cx: 266, cy: 148, r: 6, color: '#F8F9FA', delay: '0.54s' },
] as const;

function starPath(cx: number, cy: number, r: number): string {
  return `M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z`;
}

function renderTrackInstrument(id: TrackId) {
  switch (id) {
    case 'everyday':
      return (
        <g key="everyday">
          {/* Outer faint astrolabe dial with calibration ticks */}
          <circle
            cx="180"
            cy="100"
            r="82"
            stroke="rgba(248,249,250,0.12)"
            strokeWidth="1"
          />
          <g className="belief-spin-slow">
            {DIAL_TICKS.map((tick, idx) => (
              <line
                key={idx}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={
                  tick.isMajor
                    ? 'rgba(248,249,250,0.45)'
                    : 'rgba(248,249,250,0.16)'
                }
                strokeWidth={tick.isMajor ? '1.3' : '1'}
              />
            ))}
          </g>

          {/* 50% Needs Arc (upper semicircle, radius 64, length ~201) */}
          <path
            d="M 116 100 A 64 64 0 0 1 244 100"
            stroke="#E35619"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="belief-trace"
            style={{ '--trace-len': 210 } as React.CSSProperties}
          />

          {/* 30% Wants Arc (radius 48, ~108deg sweep, length ~92) */}
          <path
            d="M 228 100 A 48 48 0 0 1 154 140"
            stroke="rgba(248,249,250,0.78)"
            strokeWidth="2"
            strokeLinecap="round"
            className="belief-trace"
            style={
              {
                '--trace-len': 115,
                animationDelay: '0.16s',
              } as React.CSSProperties
            }
          />

          {/* 20% Savings Arc (radius 34, ~72deg sweep, length ~44) */}
          <path
            d="M 152 120 A 34 34 0 0 1 146 100"
            stroke="rgba(227,86,25,0.72)"
            strokeWidth="2"
            strokeLinecap="round"
            className="belief-trace"
            style={
              {
                '--trace-len': 60,
                animationDelay: '0.32s',
              } as React.CSSProperties
            }
          />

          {/* Subtle reference rings */}
          <circle
            cx="180"
            cy="100"
            r="48"
            stroke="rgba(248,249,250,0.12)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="180"
            cy="100"
            r="34"
            stroke="rgba(248,249,250,0.12)"
            strokeWidth="1"
          />

          {/* Proportion readouts */}
          <g className="belief-bloom" style={{ animationDelay: '0.22s' }}>
            <circle cx="244" cy="100" r="4" fill="#E35619" />
            <text
              x="258"
              y="104"
              fill="rgba(248,249,250,0.88)"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-display), sans-serif"
            >
              50%
            </text>
          </g>

          <g className="belief-bloom" style={{ animationDelay: '0.34s' }}>
            <circle cx="154" cy="140" r="3.5" fill="#F8F9FA" />
            <text
              x="128"
              y="156"
              fill="rgba(248,249,250,0.75)"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-display), sans-serif"
            >
              30%
            </text>
          </g>

          <g className="belief-bloom" style={{ animationDelay: '0.44s' }}>
            <circle cx="146" cy="100" r="3.5" fill="#E35619" />
            <text
              x="92"
              y="104"
              fill="rgba(248,249,250,0.75)"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-display), sans-serif"
            >
              20%
            </text>
          </g>

          {/* Floating center star beacon */}
          <g className="belief-float">
            <circle
              cx="180"
              cy="100"
              r="18"
              fill="rgba(227,86,25,0.14)"
              stroke="rgba(227,86,25,0.42)"
              strokeWidth="1"
            />
            <path d={starPath(180, 100, 11)} fill="#E35619" />
          </g>
        </g>
      );

    case 'protection':
      return (
        <g key="protection">
          {/* Outer rotating radar ring */}
          <circle
            cx="180"
            cy="100"
            r="78"
            stroke="rgba(248,249,250,0.16)"
            strokeWidth="1"
            strokeDasharray="10 8"
            className="belief-spin-slow"
          />
          <circle
            cx="180"
            cy="100"
            r="56"
            stroke="rgba(248,249,250,0.14)"
            strokeWidth="1"
          />

          {/* Pulsing Ember detection wave */}
          <circle
            cx="180"
            cy="100"
            r="56"
            stroke="#E35619"
            strokeWidth="1.4"
            className="belief-ripple"
          />

          {/* Geometric verification shield tracing itself */}
          <path
            d="M 180 48 L 222 64 L 216 112 C 213 132 198 145 180 154 C 162 145 147 132 144 112 L 138 64 Z"
            fill="rgba(29,53,107,0.32)"
            stroke="#F8F9FA"
            strokeWidth="1.6"
            strokeLinejoin="round"
            className="belief-trace"
            style={{ '--trace-len': 340 } as React.CSSProperties}
          />

          {/* Inner Ember shield contour */}
          <path
            d="M 180 60 L 210 72 L 206 108 C 203 123 192 133 180 140 C 168 133 157 123 154 108 L 150 72 Z"
            stroke="rgba(227,86,25,0.72)"
            strokeWidth="1.2"
            className="belief-trace"
            style={
              {
                '--trace-len': 260,
                animationDelay: '0.18s',
              } as React.CSSProperties
            }
          />

          {/* Perimeter scan rays & nodes */}
          {SHIELD_NODES.map((node, idx) => (
            <g key={idx}>
              <line
                x1="180"
                y1="100"
                x2={node.cx}
                y2={node.cy}
                stroke="rgba(248,249,250,0.12)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <g className="belief-bloom" style={{ animationDelay: node.delay }}>
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="4"
                  fill={node.ember ? '#E35619' : '#F8F9FA'}
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="9"
                  stroke={
                    node.ember
                      ? 'rgba(227,86,25,0.45)'
                      : 'rgba(248,249,250,0.22)'
                  }
                  strokeWidth="1"
                />
              </g>
            </g>
          ))}

          {/* Locked central star */}
          <g className="belief-float">
            <path d={starPath(180, 100, 12)} fill="#E35619" />
          </g>
        </g>
      );

    case 'enterprise':
      return (
        <g key="enterprise">
          {/* Subtle projection gridlines */}
          {[42, 96, 148].map((y) => (
            <line
              key={y}
              x1="44"
              y1={y}
              x2="322"
              y2={y}
              stroke="rgba(248,249,250,0.08)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}
          <line
            x1="62"
            y1="26"
            x2="62"
            y2="168"
            stroke="rgba(248,249,250,0.16)"
            strokeWidth="1"
          />

          {/* Primary upward Ember growth / venture trajectory */}
          <path
            d="M 62 126 C 128 124, 198 60, 306 42"
            stroke="#E35619"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="belief-trace"
            style={{ '--trace-len': 290 } as React.CSSProperties}
          />

          {/* Secondary steady AI budget scenario curve */}
          <path
            d="M 62 126 C 134 114, 206 98, 286 96"
            stroke="rgba(248,249,250,0.68)"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="belief-trace"
            style={
              {
                '--trace-len': 250,
                animationDelay: '0.14s',
              } as React.CSSProperties
            }
          />

          {/* Conservative / risk-test scenario curve */}
          <path
            d="M 62 126 C 128 134, 194 148, 266 148"
            stroke="rgba(248,249,250,0.34)"
            strokeWidth="1.4"
            strokeDasharray="5 5"
            strokeLinecap="round"
            className="belief-trace"
            style={
              {
                '--trace-len': 230,
                animationDelay: '0.26s',
              } as React.CSSProperties
            }
          />

          {/* Origin launch node */}
          <g className="belief-bloom" style={{ animationDelay: '0.06s' }}>
            <circle cx="62" cy="126" r="5" fill="#F8F9FA" />
            <circle
              cx="62"
              cy="126"
              r="11"
              stroke="rgba(248,249,250,0.32)"
              strokeWidth="1"
            />
          </g>

          {/* Blooming horizon milestone stars */}
          {VENTURE_MILESTONES.map((star, idx) => (
            <g
              key={idx}
              className="belief-bloom"
              style={{ animationDelay: star.delay }}
            >
              {star.color === '#E35619' && (
                <circle
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r + 7}
                  fill="rgba(227,86,25,0.16)"
                  stroke="rgba(227,86,25,0.4)"
                  strokeWidth="1"
                />
              )}
              <path d={starPath(star.cx, star.cy, star.r)} fill={star.color} />
            </g>
          ))}
        </g>
      );
  }
}

/**
 * BlueprintCurriculumExplorer
 *
 * Full Observatory-grade interactive curriculum console set on Midnight Navy.
 * Pairs 3 auto-cycling animated SVG instruments with a clean expandable
 * 3-tab full syllabus drawer (Full syllabus, What you will learn, Activities).
 */
export function BlueprintCurriculumExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isIndexExpanded, setIsIndexExpanded] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTabId>('all');
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncPreference);
      return () => mediaQuery.removeEventListener('change', syncPreference);
    }

    mediaQuery.addListener(syncPreference);
    return () => mediaQuery.removeListener(syncPreference);
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      isHovering ||
      prefersReducedMotion ||
      process.env.NODE_ENV === 'test'
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TRACKS.length);
    }, 5600);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, prefersReducedMotion]);

  const activeTrack = TRACKS[activeIndex] ?? TRACKS[0];
  const isAutoCycling = !isPaused && !isHovering && !prefersReducedMotion;

  const allLearningTopics = TRACKS.flatMap((t) =>
    t.topics.map((topic) => ({ topic, track: t.title }))
  );
  const allActivities = TRACKS.flatMap((t) =>
    t.activities.map((activity) => ({ activity, track: t.title }))
  );

  const handleRowKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIdx = (idx + 1) % TRACKS.length;
      setActiveIndex(nextIdx);
      buttonRefs.current[nextIdx]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIdx = (idx - 1 + TRACKS.length) % TRACKS.length;
      setActiveIndex(prevIdx);
      buttonRefs.current[prevIdx]?.focus();
    }
  };

  return (
    <div className="space-y-10">
      {/* Header Row with WCAG Pause / Play Motion Control */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-6 space-y-2.5">
          <div className="type-eyebrow text-[rgba(248,249,250,0.68)]">
            Objectives and curriculum
          </div>
          <h2 className="type-h1 text-[#F8F9FA]">
            Tools you can actually use in everyday life
          </h2>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <p className="type-body text-[rgba(248,249,250,0.84)] leading-relaxed">
            By the end of the exchange, you will be able to understand and design your own personal budget, and you will know the basic principles of how economies work, including the different types of economic systems. Beyond the money skills, you will practise teamwork, intercultural communication, public speaking and critical thinking.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(248,249,250,0.22)] px-3.5 py-1.5 text-xs font-display font-medium text-[rgba(248,249,250,0.84)] hover:border-[rgba(248,249,250,0.48)] hover:text-[#F8F9FA] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play motion</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause motion</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main 12-Column Observatory Split */}
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Left 5 cols: Interactive Pillar List with Sweeping Timer Bar */}
        <div
          role="tablist"
          aria-label="Curriculum pillars"
          className="lg:col-span-5 border-t border-[rgba(248,249,250,0.14)] min-w-0"
        >
          {TRACKS.map((track, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={track.id}
                className="border-b border-[rgba(248,249,250,0.14)] relative"
              >
                <h3 className="m-0">
                  <button
                    ref={(el) => {
                      buttonRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`track-tab-${track.id}`}
                    aria-selected={isActive}
                    aria-controls={`track-panel-${track.id}`}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleRowKeyDown(e, idx)}
                    className="w-full relative flex items-start gap-4 py-6 sm:py-7 pl-4 pr-2 text-left cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-4 bottom-4 w-[2px] transition-colors duration-300 ${
                        isActive ? 'bg-[#E35619]' : 'bg-transparent'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex items-center gap-2.5 shrink-0 font-display text-xs tabular-nums text-[rgba(248,249,250,0.58)]"
                    >
                      <span>{track.num}</span>
                      <SparkleStar
                        size={14}
                        color={isActive ? '#e35619' : 'rgba(248,249,250,0.3)'}
                      />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display text-xl sm:text-2xl font-semibold leading-snug transition-all duration-300 ${
                          isActive
                            ? 'text-[#F8F9FA] translate-x-1'
                            : 'text-[rgba(248,249,250,0.48)] hover:text-[rgba(248,249,250,0.82)]'
                        }`}
                      >
                        {track.title}
                      </span>
                      <span
                        className={`block text-xs mt-1.5 transition-colors duration-300 ${
                          isActive
                            ? 'text-[rgba(248,249,250,0.78)] translate-x-1'
                            : 'text-[rgba(248,249,250,0.42)]'
                        }`}
                      >
                        {track.subtitle}
                      </span>
                    </span>
                  </button>
                </h3>

                {isActive && isAutoCycling && (
                  <div
                    key={`timer-${track.id}`}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#E35619] belief-timer-bar"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Right 7 cols: Translucent Observatory Instrument Console */}
        <div
          role="tabpanel"
          id={`track-panel-${activeTrack.id}`}
          aria-labelledby={`track-tab-${activeTrack.id}`}
          className="lg:col-span-7 min-w-0"
        >
          <div className="bg-[#111D3B]/70 backdrop-blur-md border border-[#1D356B] border-t-2 border-t-[#E35619] p-6 sm:p-8 space-y-7">
            {/* Instrument Stage */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 text-xs font-display text-[rgba(248,249,250,0.65)] tabular-nums">
                <span>{activeTrack.instrumentLabel}</span>
                <span>{activeTrack.indexLabel}</span>
              </div>

              <div className="w-full bg-[radial-gradient(circle,rgba(29,53,107,0.48)_0%,rgba(227,86,25,0.06)_52%,transparent_76%)]">
                <svg
                  viewBox="0 0 360 200"
                  role="img"
                  aria-label={activeTrack.diagramAria}
                  className="w-full h-auto block overflow-visible"
                  fill="none"
                >
                  {/* Instrument corner ticks */}
                  <path
                    d="M 14 28 L 14 14 L 28 14"
                    stroke="rgba(248,249,250,0.18)"
                    strokeWidth="1"
                  />
                  <path
                    d="M 332 14 L 346 14 L 346 28"
                    stroke="rgba(248,249,250,0.18)"
                    strokeWidth="1"
                  />
                  <path
                    d="M 14 172 L 14 186 L 28 186"
                    stroke="rgba(248,249,250,0.18)"
                    strokeWidth="1"
                  />
                  <path
                    d="M 332 186 L 346 186 L 346 172"
                    stroke="rgba(248,249,250,0.18)"
                    strokeWidth="1"
                  />
                  {renderTrackInstrument(activeTrack.id)}
                </svg>
              </div>
            </div>

            {/* Active Track Topics */}
            <div className="space-y-2 border-t border-[rgba(248,249,250,0.12)] pt-5">
              <div className="text-xs font-display font-semibold text-[rgba(248,249,250,0.62)]">
                What you will learn
              </div>
              <div className="divide-y divide-[rgba(248,249,250,0.10)]">
                {activeTrack.topics.map((topic) => (
                  <p
                    key={topic}
                    className="py-3.5 text-base font-medium text-[#F8F9FA] leading-snug"
                  >
                    {topic}
                  </p>
                ))}
              </div>
            </div>

            {/* Active Track Practical Activities */}
            <div className="border-t border-[rgba(248,249,250,0.12)] pt-5 space-y-3">
              <div className="text-xs font-display font-semibold text-[rgba(248,249,250,0.62)]">
                Hands-on sessions in this pillar
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[rgba(248,249,250,0.86)]">
                {activeTrack.activities.map((activity) => (
                  <span key={activity} className="inline-flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 bg-[#E35619] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Complete Syllabus with 3 Interactive Tabs */}
      <div className="border-t border-[rgba(248,249,250,0.14)] pt-6">
        <button
          type="button"
          aria-expanded={isIndexExpanded}
          aria-controls="full-curriculum-drawer"
          onClick={() => setIsIndexExpanded((prev) => !prev)}
          className="inline-flex items-center gap-2.5 text-sm font-display font-semibold text-[#F8F9FA] hover:text-[rgba(248,249,250,0.78)] transition-colors cursor-pointer"
        >
          <span>
            {isIndexExpanded
              ? 'Hide full list of 9 topics and 9 activities'
              : 'Browse all 9 topics and 9 activities at once'}
          </span>
          {isIndexExpanded ? (
            <ChevronUp className="w-4 h-4 text-[#E35619]" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#E35619]" aria-hidden="true" />
          )}
        </button>

        {isIndexExpanded && (
          <div id="full-curriculum-drawer" className="mt-8 space-y-8">
            {/* 3 Interactive View Tabs inside Expanded Drawer */}
            <div
              role="tablist"
              aria-label="Full syllabus view"
              className="flex flex-wrap gap-6 border-b border-[rgba(248,249,250,0.14)]"
            >
              {(
                [
                  { id: 'all', label: 'All 3 pillars side by side' },
                  { id: 'learning', label: 'What you will learn (9)' },
                  { id: 'activities', label: 'Activities (9)' },
                ] as const
              ).map((tab) => {
                const isSelected = drawerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`drawer-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`drawer-panel-${tab.id}`}
                    onClick={() => setDrawerTab(tab.id)}
                    className={`pb-3 text-sm font-display font-semibold border-b-2 -mb-px transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#E35619] text-[#F8F9FA]'
                        : 'border-transparent text-[rgba(248,249,250,0.55)] hover:text-[#F8F9FA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Panel: All 3 pillars */}
            {drawerTab === 'all' && (
              <div
                role="tabpanel"
                id="drawer-panel-all"
                aria-labelledby="drawer-tab-all"
                className="grid grid-cols-1 md:grid-cols-3 gap-10"
              >
                {TRACKS.map((track) => (
                  <div key={track.id} className="space-y-5">
                    <div className="space-y-1 border-b border-[rgba(248,249,250,0.12)] pb-3">
                      <span className="text-xs font-display text-[rgba(248,249,250,0.55)] tabular-nums">
                        {track.num}
                      </span>
                      <h4 className="font-display text-lg font-semibold text-[#F8F9FA]">
                        {track.title}
                      </h4>
                    </div>
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-[rgba(248,249,250,0.58)]">
                        Topics
                      </div>
                      {track.topics.map((topic) => (
                        <p
                          key={topic}
                          className="text-sm text-[rgba(248,249,250,0.88)] leading-relaxed"
                        >
                          {topic}
                        </p>
                      ))}
                    </div>
                    <div className="space-y-2.5 pt-3 border-t border-[rgba(248,249,250,0.10)]">
                      <div className="text-xs font-semibold text-[rgba(248,249,250,0.58)]">
                        Activities
                      </div>
                      {track.activities.map((activity) => (
                        <p
                          key={activity}
                          className="text-sm text-[rgba(248,249,250,0.74)] leading-relaxed"
                        >
                          {activity}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab Panel: What you will learn (9) */}
            {drawerTab === 'learning' && (
              <ol
                role="tabpanel"
                id="drawer-panel-learning"
                aria-labelledby="drawer-tab-learning"
                className="grid grid-cols-1 md:grid-cols-2 gap-x-10 list-none p-0 m-0"
              >
                {allLearningTopics.map((item, idx) => (
                  <li
                    key={item.topic}
                    className="py-4 border-b border-[rgba(248,249,250,0.12)] flex items-baseline gap-4"
                  >
                    <span className="text-xs font-display font-bold text-[rgba(248,249,250,0.52)] tabular-nums shrink-0 w-5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#F8F9FA] leading-relaxed">
                        {item.topic}
                      </p>
                      <span className="text-xs text-[rgba(248,249,250,0.52)]">
                        {item.track}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {/* Tab Panel: Activities (9) */}
            {drawerTab === 'activities' && (
              <ol
                role="tabpanel"
                id="drawer-panel-activities"
                aria-labelledby="drawer-tab-activities"
                className="grid grid-cols-1 md:grid-cols-3 gap-x-8 list-none p-0 m-0"
              >
                {allActivities.map((item, idx) => (
                  <li
                    key={item.activity}
                    className="py-4 border-b border-[rgba(248,249,250,0.12)] flex items-baseline gap-3.5"
                  >
                    <span className="text-xs font-display font-bold text-[rgba(248,249,250,0.52)] tabular-nums shrink-0 w-5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#F8F9FA] leading-relaxed">
                        {item.activity}
                      </p>
                      <span className="text-xs text-[rgba(248,249,250,0.52)]">
                        {item.track}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default BlueprintCurriculumExplorer;
