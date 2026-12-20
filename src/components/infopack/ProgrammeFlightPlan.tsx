'use client';

import React, { useEffect, useRef, useState } from 'react';

type PhaseKey = 'arrival' | 'start' | 'topic' | 'home' | 'departure';

const PHASE_ORDER: PhaseKey[] = [
  'arrival',
  'start',
  'topic',
  'home',
  'departure',
];

const SECTION_DURATION_MS = 5000;

interface RailSegment {
  startX: number;
  endX: number;
  isTerminal?: boolean;
}

/**
 * Exact SVG rail spans for each section's 5-second transition bar:
 * - Single-dot Arrival (18 -> 19): 100 units in 5s
 * - 2-dot Start (19..20 -> 21): 200 units in 5s (2x speed)
 * - 5-dot Topic (21..25 -> 26): 500 units in 5s (5x speed)
 * - 2-dot Home (26..27 -> 28): 200 units in 5s (2x speed)
 * - Terminal Departure (28 -> loops to Arrival): circular progress ring + card bar in 5s
 */
const RAIL_SEGMENTS: Record<PhaseKey, RailSegment> = {
  arrival: { startX: 45, endX: 145 },
  start: { startX: 145, endX: 345 },
  topic: { startX: 345, endX: 845 },
  home: { startX: 845, endX: 1045 },
  departure: { startX: 1045, endX: 1045, isTerminal: true },
};

interface ProgrammePhase {
  id: 'start' | 'topic' | 'home';
  step: string;
  dates: string;
  dayRange: number[];
  title: string;
  description: string;
  highlights: string[];
  arcPath: string;
  arcLen: number;
}

const PHASES: ProgrammePhase[] = [
  {
    id: 'start',
    step: '01',
    dates: '19 to 20 March',
    dayRange: [19, 20],
    title: 'Getting started',
    description:
      'Getting to know each other, teambuilding, an introduction to Erasmus+ and Youthpass, our shared group rules, and committees (party, social media, secret friend).',
    highlights: [
      'Icebreakers & teambuilding',
      'Erasmus+ & Youthpass intro',
      'Committees & secret friend',
    ],
    arcPath: 'M 145 34 Q 195 6 245 34',
    arcLen: 115,
  },
  {
    id: 'topic',
    step: '02',
    dates: '21 to 25 March',
    dayRange: [21, 22, 23, 24, 25],
    title: 'Into the topic',
    description:
      'From the basics of economics to banking, fraud, budgeting and business simulations.',
    highlights: [
      'Budgeting & AI scenarios',
      'Scams, banking & inflation',
      'Tokaj city visit & business games',
    ],
    arcPath: 'M 345 34 Q 545 -6 745 34',
    arcLen: 420,
  },
  {
    id: 'home',
    step: '03',
    dates: '26 to 27 March',
    dayRange: [26, 27],
    title: 'Bringing it home',
    description:
      'Creating the booklet, planning how you will share the results at home, final evaluation, Youthpass certificates, the secret friend reveal and a farewell party.',
    highlights: [
      'Youth money tips booklet',
      'Youthpass certificates',
      'Secret friend reveal & farewell',
    ],
    arcPath: 'M 845 34 Q 895 6 945 34',
    arcLen: 115,
  },
];

interface DayTick {
  day: number;
  label: string;
  phase: PhaseKey;
  cx: number;
}

const DAYS: DayTick[] = [
  { day: 18, label: 'Arrival', phase: 'arrival', cx: 45 },
  { day: 19, label: 'Welcome', phase: 'start', cx: 145 },
  { day: 20, label: 'Welcome', phase: 'start', cx: 245 },
  { day: 21, label: 'Workshops', phase: 'topic', cx: 345 },
  { day: 22, label: 'Workshops', phase: 'topic', cx: 445 },
  { day: 23, label: 'Workshops', phase: 'topic', cx: 545 },
  { day: 24, label: 'Workshops', phase: 'topic', cx: 645 },
  { day: 25, label: 'Workshops', phase: 'topic', cx: 745 },
  { day: 26, label: 'Wrap-up', phase: 'home', cx: 845 },
  { day: 27, label: 'Wrap-up', phase: 'home', cx: 945 },
  { day: 28, label: 'Departure', phase: 'departure', cx: 1045 },
];

const DEPARTURE_RING_R = 9;
const DEPARTURE_RING_CIRCUMFERENCE = 2 * Math.PI * DEPARTURE_RING_R;

export function ProgrammeFlightPlan() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeKey, setActiveKey] = useState<PhaseKey>('topic');
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [progress, setProgress] = useState(0);
  const [cycleToken, setCycleToken] = useState(0);

  // Track viewport visibility so auto-advance only ticks while visible on screen
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      process.env.NODE_ENV === 'test'
    ) {
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 5-second requestAnimationFrame progression per section when not hovered/focused
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      process.env.NODE_ENV === 'test' ||
      isPaused ||
      !isInView
    ) {
      return;
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / SECTION_DURATION_MS, 1);
      setProgress(ratio);

      if (ratio >= 1) {
        setActiveKey((prev) => {
          const idx = PHASE_ORDER.indexOf(prev);
          return PHASE_ORDER[(idx + 1) % PHASE_ORDER.length];
        });
        setProgress(0);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeKey, isPaused, isInView, cycleToken]);

  const handleHoverStart = (phase: PhaseKey) => {
    setActiveKey(phase);
    setIsPaused(true);
    setProgress(0);
  };

  const handleHoverEnd = () => {
    setProgress(0);
    setIsPaused(false);
    setCycleToken((c) => c + 1);
  };

  const handleSelectClick = (phase: PhaseKey) => {
    setActiveKey(phase);
    setProgress(0);
    setCycleToken((c) => c + 1);
  };

  const activePhase = PHASES.find((p) => p.id === activeKey);
  const activeSegment = RAIL_SEGMENTS[activeKey];
  const currentBarX = activeSegment.isTerminal
    ? activeSegment.startX
    : activeSegment.startX +
      (activeSegment.endX - activeSegment.startX) * progress;

  const activePhaseDays = DAYS.filter((d) => d.phase === activeKey);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-display font-semibold text-[#E35619]">
            9-day activity rhythm (+ 2 travel days)
          </div>
          <h3 className="type-h2 text-[#0B132B]">How the programme unfolds</h3>
        </div>
        <p className="text-sm text-[#0B132B]/65 max-w-md m-0">
          Hover or tap any day along the timeline. The full daily timetable is shared with selected participants before departure.
        </p>
      </div>

      {/* Borderless Floating 18 to 28 March Timeline */}
      <div className="space-y-6 pt-2">
        {/* Animated SVG Trajectory Span (Desktop/Tablet) */}
        <div className="hidden md:block">
          <svg
            viewBox="0 0 1090 46"
            aria-hidden="true"
            className="w-full h-12 block overflow-visible"
            fill="none"
          >
            {/* Base horizon rail */}
            <line
              x1="45"
              y1="34"
              x2="1045"
              y2="34"
              stroke="rgba(11,19,43,0.16)"
              strokeWidth="1.5"
            />

            {/* Faint guide arcs for all 3 phases */}
            {PHASES.map((phase) => (
              <path
                key={`guide-${phase.id}`}
                d={phase.arcPath}
                stroke="rgba(11,19,43,0.12)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            ))}

            {/* Animated active Ember arc */}
            {activePhase && (
              <path
                key={`active-arc-${activePhase.id}`}
                d={activePhase.arcPath}
                stroke="#E35619"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="belief-trace"
                style={{ '--trace-len': activePhase.arcLen } as React.CSSProperties}
              />
            )}

            {/* 5-second section transition progress bar sweeping from current dot(s) to next section's dot */}
            {!activeSegment.isTerminal && progress > 0 && (
              <g>
                <line
                  x1={activeSegment.startX}
                  y1="34"
                  x2={currentBarX}
                  y2="34"
                  stroke="#E35619"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx={currentBarX} cy="34" r="3" fill="#E35619" />
              </g>
            )}

            {/* Terminal 5-second circular loop indicator on Departure dot (28) */}
            {activeSegment.isTerminal && progress > 0 && (
              <circle
                cx="1045"
                cy="34"
                r={DEPARTURE_RING_R}
                stroke="#E35619"
                strokeWidth="2"
                strokeDasharray={DEPARTURE_RING_CIRCUMFERENCE}
                strokeDashoffset={DEPARTURE_RING_CIRCUMFERENCE * (1 - progress)}
                transform="rotate(-90 1045 34)"
                strokeLinecap="round"
              />
            )}

            {/* Day nodes on rail */}
            {DAYS.map((d) => {
              const isHighlighted = d.phase === activeKey;
              const isTravel = d.phase === 'arrival' || d.phase === 'departure';
              return (
                <g key={d.day}>
                  <circle
                    cx={d.cx}
                    cy="34"
                    r={isHighlighted ? 5.5 : isTravel ? 3 : 3.5}
                    fill={
                      isHighlighted
                        ? '#E35619'
                        : isTravel
                          ? '#F7F5F0'
                          : '#0B132B'
                    }
                    stroke={
                      isHighlighted ? '#E35619' : 'rgba(11,19,43,0.45)'
                    }
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Open Typographic Day Strip (No heavy rectangular fences) */}
        <div
          role="tablist"
          aria-label="Exchange days from 18 to 28 March 2027"
          onMouseLeave={handleHoverEnd}
          className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-1 border-b border-[rgba(11,19,43,0.12)] pb-1"
        >
          {DAYS.map((d) => {
            const isSelected = d.phase === activeKey;
            const isTravel = d.phase === 'arrival' || d.phase === 'departure';

            // Compute proportional fill for this tile's bottom progress bar (great for mobile + Departure)
            let tileProgress = 0;
            if (isSelected && progress > 0) {
              const dayPos = activePhaseDays.findIndex((item) => item.day === d.day);
              const count = activePhaseDays.length || 1;
              const segStart = dayPos / count;
              const segEnd = (dayPos + 1) / count;
              tileProgress = Math.max(
                0,
                Math.min(1, (progress - segStart) / (segEnd - segStart))
              );
            }

            return (
              <button
                key={d.day}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${d.day} March (${d.label})`}
                onClick={() => handleSelectClick(d.phase)}
                onMouseEnter={() => handleHoverStart(d.phase)}
                onFocus={() => handleHoverStart(d.phase)}
                onBlur={handleHoverEnd}
                className={`relative overflow-hidden py-3 px-1 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] ${
                  isSelected
                    ? 'bg-[#0B132B] text-[#F8F9FA]'
                    : isTravel
                      ? 'bg-transparent text-[#0B132B]/55 hover:bg-white/80 hover:text-[#0B132B]'
                      : 'bg-transparent text-[#0B132B]/80 hover:bg-white/80 hover:text-[#0B132B]'
                }`}
              >
                <span className="block font-display text-base font-bold tabular-nums leading-none">
                  {d.day}
                </span>
                <span
                  className={`block text-[11px] lg:text-xs mt-1.5 font-medium leading-none truncate ${
                    isSelected
                      ? 'text-[rgba(248,249,250,0.82)]'
                      : 'text-[#0B132B]/55'
                  }`}
                >
                  {d.label}
                </span>

                {/* Bottom accent bar: static subtle Ember hairline when paused, live filling bar while advancing */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-white/15"
                  >
                    <span
                      className="block h-full bg-[#E35619]"
                      style={{
                        width: isPaused
                          ? '100%'
                          : `${Math.round(tileProgress * 1000) / 10}%`,
                      }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Day / Travel-Day Editorial Spotlight (Borderless) */}
        <div
          aria-live="polite"
          className="pt-1 flex flex-col md:flex-row md:items-start justify-between gap-6"
        >
          {activeKey === 'arrival' ? (
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                18 March 2027 (Arrival day)
              </div>
              <p className="type-body text-[#0B132B] m-0">
                Arrive in Bodrogkeresztúr (Tokaj), settle into Betlehem Evangélikus Pihenőház, and meet the other delegations over dinner.
              </p>
            </div>
          ) : activeKey === 'departure' ? (
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                28 March 2027 (Departure day)
              </div>
              <p className="type-body text-[#0B132B] m-0">
                Breakfast, final goodbyes, and travel home. Keep all your return tickets and boarding passes for travel reimbursement.
              </p>
            </div>
          ) : activePhase ? (
            <>
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                  Phase {activePhase.step}: {activePhase.dates}
                </div>
                <p className="type-h3 text-[#0B132B] m-0">
                  {activePhase.title}
                </p>
                <p className="text-sm text-[#0B132B]/78 leading-relaxed m-0">
                  {activePhase.description}
                </p>
              </div>
              <ul className="space-y-1.5 list-none m-0 p-0 md:pt-5 shrink-0 md:min-w-[230px]">
                {activePhase.highlights.map((tag) => (
                  <li
                    key={tag}
                    className="flex items-center gap-2.5 text-xs font-medium text-[#0B132B]/80"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-[#E35619] shrink-0"
                    />
                    <span>{tag}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ProgrammeFlightPlan;
