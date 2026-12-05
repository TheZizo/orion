'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getAtlasNodes } from '@/lib/orionData';
import { Coordinates } from '@/types/orion';
import { SparkleStar } from '@/components/motifs/SparkleStar';
import { TrajectoryArc } from '@/components/motifs/TrajectoryArc';

const TAB_LABEL_MAP: Record<string, string> = {
  'orion-hq': 'Debrecen',
  'project-reforest': 'ReForest',
  'call-the-financial-blueprint': 'Blueprint',
  'partner-horizon': 'Partners',
};

const HQ_POINT = { x: 236, y: 46 };

const NODE_SKY_TARGETS: Record<string, { x: number; y: number }> = {
  'orion-hq': HQ_POINT,
  'project-reforest': { x: 306, y: 26 },
  'call-the-financial-blueprint': { x: 332, y: 78 },
  'partner-horizon': { x: 296, y: 148 },
};

const COMPANION_IDS = [
  'project-reforest',
  'call-the-financial-blueprint',
  'partner-horizon',
] as const;

const SKY_STARS = [
  { x: 204, y: 22, r: 0.9, o: 0.22 },
  { x: 222, y: 74, r: 0.8, o: 0.18 },
  { x: 256, y: 16, r: 1.0, o: 0.26 },
  { x: 274, y: 92, r: 0.9, o: 0.2 },
  { x: 318, y: 48, r: 1.1, o: 0.28 },
  { x: 344, y: 24, r: 1.0, o: 0.24 },
  { x: 258, y: 132, r: 0.85, o: 0.2 },
  { x: 346, y: 122, r: 1.1, o: 0.25 },
  { x: 326, y: 168, r: 0.9, o: 0.2 },
];

function formatCoords(coords: Coordinates): string {
  const latDir = coords.lat >= 0 ? 'N' : 'S';
  const lngDir = coords.lng >= 0 ? 'E' : 'W';
  return `${Math.abs(coords.lat).toFixed(2)}° ${latDir}, ${Math.abs(coords.lng).toFixed(2)}° ${lngDir}`;
}

export function HeroResponsiveShell({
  editorialContent,
  desktopAtlas,
}: {
  editorialContent: React.ReactNode;
  desktopAtlas: React.ReactNode;
}) {
  const nodes = useMemo(() => getAtlasNodes(), []);
  const [activeId, setActiveId] = useState<string>('call-the-financial-blueprint');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const frameId = requestAnimationFrame(() => {
      setPrefersReducedMotion(mediaQuery.matches);
    });

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      cancelAnimationFrame(frameId);
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const activeNode = useMemo(() => {
    return (
      nodes.find((node) => node.id === activeId) ??
      nodes.find((node) => node.id === 'call-the-financial-blueprint') ??
      nodes[0]
    );
  }, [nodes, activeId]);

  const activePoint =
    NODE_SKY_TARGETS[activeNode.id] ?? NODE_SKY_TARGETS['call-the-financial-blueprint'];

  const isEmberStatus =
    activeNode.kind === 'open-call' || activeNode.id === 'call-the-financial-blueprint';

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + nodes.length) % nodes.length;
    setActiveId(nodes[nextIndex].id);
  };

  return (
    <>
      {/* Mobile-only upper-right cosmic ambient dome */}
      <div
        className="lg:hidden pointer-events-none absolute -right-12 -top-8 w-[300px] h-[240px] rounded-full bg-[radial-gradient(circle,rgba(29,53,107,0.55)_0%,rgba(227,86,25,0.08)_44%,transparent_72%)] blur-2xl z-0"
        aria-hidden="true"
      />

      {/* Mobile-only Upper-Right Constellation Sky SVG (zero SVG <text> elements) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 210"
        preserveAspectRatio="xMaxYMin slice"
        className="lg:hidden pointer-events-none absolute right-0 top-0 w-[360px] sm:w-[440px] h-[210px] sm:h-[256px] z-0"
      >
        <defs>
          <radialGradient id="mobile-active-star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E35619" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#E35619" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Architectural celestial graticule hairlines */}
        <g fill="none" stroke="rgba(248,249,250,0.045)" strokeWidth="1">
          <line x1="190" y1="0" x2="190" y2="210" />
          <line x1="296" y1="0" x2="296" y2="210" />
          <line x1="140" y1="58" x2="360" y2="58" />
          <line x1="160" y1="148" x2="360" y2="148" />
          <circle cx="296" cy="58" r="134" />
        </g>

        {/* Tilted orbital ellipses centered high-right */}
        <g transform="rotate(-15 296 58)" fill="none" stroke="rgba(248,249,250,0.12)" strokeWidth="1">
          <ellipse cx="296" cy="58" rx="44" ry="17" />
          <ellipse cx="296" cy="58" rx="72" ry="28" strokeDasharray="3 5" />
          <ellipse cx="296" cy="58" rx="106" ry="42" />
        </g>

        {/* Subtle star dust dots across upper-right quadrant */}
        {SKY_STARS.map((star, idx) => (
          <circle
            key={`mobile-star-${idx}`}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill="#F8F9FA"
            opacity={star.o}
          />
        ))}

        {/* Faint dashed constellation connectors from HQ to companion stars */}
        <g stroke="rgba(248,249,250,0.14)" strokeDasharray="2 4" strokeWidth="1">
          {COMPANION_IDS.map((companionId) => {
            const target = NODE_SKY_TARGETS[companionId];
            return (
              <line
                key={`constellation-line-${companionId}`}
                x1={HQ_POINT.x}
                y1={HQ_POINT.y}
                x2={target.x}
                y2={target.y}
              />
            );
          })}
        </g>

        {/* Inactive station stars */}
        {nodes.map((node) => {
          if (node.id === activeNode.id) return null;
          const pt = NODE_SKY_TARGETS[node.id];
          if (!pt) return null;

          return (
            <g
              key={`inactive-star-${node.id}`}
              transform={`translate(${pt.x - 5}, ${pt.y - 5})`}
              opacity={0.45}
            >
              <SparkleStar size={10} color="#F8F9FA" />
            </g>
          );
        })}

        {/* Trajectory arc from HQ to active companion, or concentric Ember beacon on HQ */}
        {activeNode.id !== 'orion-hq' ? (
          <TrajectoryArc
            key={`mobile-arc-${activeNode.id}`}
            from={HQ_POINT}
            to={activePoint}
            curvature={activeNode.id === 'partner-horizon' ? -0.28 : -0.32}
            stroke="#E35619"
            strokeWidth={1.75}
            animated={!prefersReducedMotion}
            className="opacity-85"
          />
        ) : (
          <g>
            <circle
              cx={HQ_POINT.x}
              cy={HQ_POINT.y}
              r="13"
              fill="none"
              stroke="#E35619"
              strokeWidth="1.25"
              strokeDasharray="3 3"
              opacity="0.8"
            />
            <circle
              cx={HQ_POINT.x}
              cy={HQ_POINT.y}
              r="19"
              fill="none"
              stroke="rgba(227,86,25,0.28)"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Active star focal beacon */}
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r="22"
          fill="url(#mobile-active-star-glow)"
        />
        <g transform={`translate(${activePoint.x - 10}, ${activePoint.y - 10})`}>
          <SparkleStar size={20} color="#E35619" pulse={!prefersReducedMotion} />
        </g>
      </svg>

      <div className="container-orion pt-7 pb-8 md:pt-10 md:pb-12 lg:py-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-5">{editorialContent}</div>

          {/* Mobile-only Horizontal Star-Track Rail & Open-Sky Meridian Ledger */}
          <div className="lg:hidden mt-7">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 right-4 top-[11px] h-px bg-[linear-gradient(90deg,rgba(248,249,250,0.06)_0%,rgba(248,249,250,0.22)_50%,rgba(248,249,250,0.06)_100%)]"
              />
              <div
                role="tablist"
                aria-label="Orion mission highlights"
                className="relative grid grid-cols-4"
              >
                {nodes.map((node, index) => {
                  const isSelected = node.id === activeNode.id;
                  const label = TAB_LABEL_MAP[node.id] ?? node.title;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      id={`mobile-hero-tab-${node.id}`}
                      aria-selected={isSelected}
                      aria-controls="mobile-hero-panel"
                      onClick={() => setActiveId(node.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className="group flex flex-col items-center gap-2 pt-0.5 pb-1 min-h-[46px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F9FA]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]"
                    >
                      <span
                        aria-hidden="true"
                        className="relative z-10 flex items-center justify-center w-5 h-5"
                      >
                        {isSelected ? (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E35619] ring-4 ring-[#E35619]/25" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#0B132B] border border-[#F8F9FA]/40 group-hover:border-[#F8F9FA]/80 transition-colors" />
                        )}
                      </span>
                      <span
                        className={`text-[12px] leading-none whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'text-[#F8F9FA] font-semibold'
                            : 'text-[#F8F9FA]/52 font-medium group-hover:text-[#F8F9FA]/80'
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Open-Sky Meridian Ledger Readout */}
            <div
              id="mobile-hero-panel"
              role="tabpanel"
              aria-labelledby={`mobile-hero-tab-${activeNode.id}`}
              aria-live="polite"
              className="mt-5 relative pl-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0.5 bottom-0.5 w-[2px] bg-[linear-gradient(180deg,#E35619_0%,rgba(227,86,25,0.28)_55%,rgba(248,249,250,0.06)_100%)]"
              />

              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full ${
                      isEmberStatus ? 'bg-[#E35619]' : 'bg-[#F8F9FA]'
                    }`}
                  />
                  <span className="text-[#F8F9FA]/85 font-medium">{activeNode.statusLabel}</span>
                </span>
                <span className="text-[11px] text-[#F8F9FA]/48 tabular-nums">
                  {formatCoords(activeNode.coordinates)}
                </span>
              </div>

              <h2 className="mt-2 text-[19px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#F8F9FA]">
                {activeNode.title}
              </h2>

              <p className="mt-0.5 text-[12px] text-[#F8F9FA]/56 tabular-nums">
                {activeNode.dateLabel}
              </p>

              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#F8F9FA]/78">
                {activeNode.summary}
              </p>

              <Link
                href={activeNode.href}
                className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#F8F9FA] underline decoration-[#E35619]/75 underline-offset-4 hover:decoration-[#E35619] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
              >
                {activeNode.ctaLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Desktop-only Interactive 3D Celestial Sculpture & Glass Dock */}
          <div className="hidden lg:block lg:col-span-7 w-full">{desktopAtlas}</div>
        </div>
      </div>
    </>
  );
}

export default HeroResponsiveShell;
