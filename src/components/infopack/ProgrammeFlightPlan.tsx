'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SparkleStar } from '@/components/motifs/SparkleStar';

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
  { day: 19, label: 'Start', phase: 'start', cx: 145 },
  { day: 20, label: 'Start', phase: 'start', cx: 245 },
  { day: 21, label: 'Topic', phase: 'topic', cx: 345 },
  { day: 22, label: 'Topic', phase: 'topic', cx: 445 },
  { day: 23, label: 'Topic', phase: 'topic', cx: 545 },
  { day: 24, label: 'Topic', phase: 'topic', cx: 645 },
  { day: 25, label: 'Topic', phase: 'topic', cx: 745 },
  { day: 26, label: 'Home', phase: 'home', cx: 845 },
  { day: 27, label: 'Home', phase: 'home', cx: 945 },
  { day: 28, label: 'Depart', phase: 'departure', cx: 1045 },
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
    <div ref={containerRef} className="space-y-10">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-display font-semibold text-[#0B132B]/60">
            10-day exchange rhythm
          </div>
          <h2 className="type-h2 text-[#0B132B]">How the programme flows</h2>
        </div>
        <p className="type-caption text-[#0B132B]/70">
          Hover or select any day or phase below. The detailed daily agenda will be shared with selected participants before the exchange.
        </p>
      </div>

      {/* Interactive 18 to 28 March Flight-Plan Ruler */}
      <div className="bg-white border border-[rgba(11,19,43,0.12)] p-5 sm:p-8 space-y-6">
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
              stroke="rgba(11,19,43,0.14)"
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
                          ? '#FFFFFF'
                          : '#0B132B'
                    }
                    stroke={
                      isHighlighted ? '#E35619' : 'rgba(11,19,43,0.4)'
                    }
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Day Buttons (18 to 28 March) */}
        <div
          role="tablist"
          aria-label="Exchange days from 18 to 28 March 2027"
          onMouseLeave={handleHoverEnd}
          className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-1.5"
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
                className={`relative overflow-hidden py-2.5 px-1.5 text-center border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] ${
                  isSelected
                    ? 'border-[#0B132B] bg-[#0B132B] text-[#F8F9FA]'
                    : isTravel
                      ? 'border-dashed border-[rgba(11,19,43,0.22)] bg-[#F8F9FA] text-[#0B132B]/70 hover:border-[#0B132B]'
                      : 'border-[rgba(11,19,43,0.12)] bg-[#F8F9FA] text-[#0B132B]/80 hover:border-[#0B132B]'
                }`}
              >
                <span className="block font-display text-sm font-bold tabular-nums leading-none">
                  {d.day}
                </span>
                <span
                  className={`block text-[10px] mt-1 font-medium leading-none ${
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
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-white/15"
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

        {/* Active Day / Travel-Day Live Spotlight */}
        <div
          aria-live="polite"
          className="border-t border-[rgba(11,19,43,0.10)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          {activeKey === 'arrival' ? (
            <div className="space-y-1">
              <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                18 March 2027 (Arrival day)
              </div>
              <p className="type-body text-[#0B132B]">
                Arrive in Bodrogkeresztúr (Tokaj), settle into Betlehem Evangélikus Pihenőház, and meet the other delegations over dinner.
              </p>
            </div>
          ) : activeKey === 'departure' ? (
            <div className="space-y-1">
              <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                28 March 2027 (Departure day)
              </div>
              <p className="type-body text-[#0B132B]">
                Breakfast, final goodbyes, and travel home. Keep all your return tickets and boarding passes for travel reimbursement.
              </p>
            </div>
          ) : activePhase ? (
            <>
              <div className="space-y-1 max-w-2xl">
                <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                  Phase {activePhase.step}: {activePhase.dates}
                </div>
                <p className="text-base font-display font-bold text-[#0B132B]">
                  {activePhase.title}
                </p>
                <p className="type-caption text-[#0B132B]/78 leading-relaxed">
                  {activePhase.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0 sm:max-w-xs sm:justify-end">
                {activePhase.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#F8F9FA] border border-[rgba(11,19,43,0.12)] text-xs font-medium text-[#0B132B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* Three Full-Visibility Phase Columns (Interactive Sync with Ruler) */}
      <ol
        className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none p-0 m-0"
        onMouseLeave={handleHoverEnd}
      >
        {PHASES.map((phase) => {
          const isSelected = activeKey === phase.id;
          return (
            <li key={phase.id}>
              <button
                type="button"
                onClick={() => handleSelectClick(phase.id)}
                onMouseEnter={() => handleHoverStart(phase.id)}
                onFocus={() => handleHoverStart(phase.id)}
                onBlur={handleHoverEnd}
                aria-pressed={isSelected}
                className={`w-full h-full text-left border-t-2 pt-5 transition-colors cursor-pointer space-y-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] ${
                  isSelected
                    ? 'border-[#E35619]'
                    : 'border-[rgba(11,19,43,0.16)] hover:border-[#0B132B]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <SparkleStar
                    size={13}
                    color={isSelected ? '#E35619' : 'rgba(11,19,43,0.35)'}
                  />
                  <span
                    className={`text-xs font-display font-bold tabular-nums ${
                      isSelected ? 'text-[#E35619]' : 'text-[#0B132B]/60'
                    }`}
                  >
                    {phase.dates}
                  </span>
                </div>
                <h3 className="type-h3 text-[#0B132B]">{phase.title}</h3>
                <p className="type-body text-[#0B132B]/80 leading-relaxed">
                  {phase.description}
                </p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default ProgrammeFlightPlan;
