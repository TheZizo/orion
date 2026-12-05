import React from 'react';
import Link from 'next/link';
import { CelestialAtlas } from '@/components/motifs/CelestialAtlas';
import { HeroResponsiveShell } from '@/components/home/HeroResponsiveShell';

/**
 * Deterministic celestial star-dust coordinates for hero background.
 * Fixed non-random positions prevent SSR hydration mismatch.
 */
const STATIC_STAR_DUST = [
  { top: '8%', left: '4%', size: 2, opacity: 0.25 },
  { top: '15%', left: '22%', size: 1.5, opacity: 0.35 },
  { top: '28%', left: '11%', size: 2, opacity: 0.2 },
  { top: '42%', left: '38%', size: 1, opacity: 0.3 },
  { top: '65%', left: '7%', size: 2.5, opacity: 0.25 },
  { top: '80%', left: '25%', size: 1.5, opacity: 0.2 },
  { top: '12%', left: '55%', size: 2, opacity: 0.15 },
  { top: '35%', left: '75%', size: 1.5, opacity: 0.2 },
  { top: '85%', left: '60%', size: 2, opacity: 0.25 },
  { top: '92%', left: '88%', size: 1, opacity: 0.3 },
];

/**
 * HeroSection Component — Responsive Server Component Shell
 *
 * Grounded on Midnight Navy (#0B132B) night-sky canvas.
 * - Mobile (< lg): Upper-right constellation sky, Horizontal Star-Track Rail, and Open-Sky Meridian Ledger.
 * - Desktop (>= lg): 12-column 5 / 7 layout with floating 3D Tilted Elliptical Celestial Atlas & Sleek Glass Dock.
 */
export function HeroSection() {
  const editorialContent = (
    <div>
      <h1 className="font-display text-[46px] sm:text-[54px] lg:text-[64px] font-bold leading-[1.01] lg:leading-[1.05] tracking-[-0.03em] lg:tracking-[-0.02em] text-[#F8F9FA]">
        Spark something <span className="text-[#e35619]">bigger.</span>
      </h1>

      <p className="mt-3.5 lg:mt-6 text-[15.5px] lg:text-lg text-[rgba(248,249,250,0.82)] lg:text-[rgba(248,249,250,0.85)] leading-[1.52] lg:leading-relaxed max-w-[34ch] lg:max-w-[65ch]">
        Orion helps young people find direction, cross borders, and grow, together.
      </p>

      {/* Dual CTAs: Off-White Primary + Outline Secondary */}
      <div className="mt-5 lg:mt-8 grid grid-cols-2 gap-3 lg:flex lg:flex-wrap lg:items-center lg:gap-4">
        <Link
          href="/open-calls"
          className="inline-flex items-center justify-center bg-[#F8F9FA] text-[#0B132B] font-bold text-[14px] lg:text-base h-11 lg:h-auto px-3 lg:px-6 lg:py-3 rounded-none whitespace-nowrap hover:bg-white active:bg-zinc-200 transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
        >
          Explore open calls
        </Link>
        <Link
          href="/partners"
          className="inline-flex items-center justify-center border border-[rgba(248,249,250,0.24)] bg-[#111D3B]/45 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none text-[#F8F9FA] font-semibold text-[14px] lg:text-base h-11 lg:h-auto px-3 lg:px-6 lg:py-3 rounded-none whitespace-nowrap hover:bg-[rgba(248,249,250,0.08)] hover:border-[rgba(248,249,250,0.5)] transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
        >
          Partner dossier
        </Link>
      </div>
    </div>
  );

  return (
    <section className="relative w-full bg-[#0B132B] text-[#F8F9FA] overflow-hidden">
      {/* Desktop-only Deterministic Star Dust Overlay */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-10" aria-hidden="true">
        {STATIC_STAR_DUST.map((star, idx) => (
          <span
            key={`stardust-${idx}`}
            className="absolute rounded-full bg-[#F8F9FA]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Desktop-only Atmospheric Celestial Coordinate Graticule */}
      <svg
        className="hidden lg:block pointer-events-none absolute inset-0 z-0 opacity-60 w-full h-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hero-graticule-fade" cx="62%" cy="48%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="55%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>
          <mask id="hero-graticule-mask">
            <rect width="1440" height="800" fill="url(#hero-graticule-fade)" />
          </mask>
        </defs>
        <g mask="url(#hero-graticule-mask)" fill="none" stroke="rgba(248,249,250,0.05)" strokeWidth="1">
          {/* Concentric celestial arcs */}
          <circle cx="920" cy="380" r="180" />
          <circle cx="920" cy="380" r="300" strokeDasharray="3 5" />
          <circle cx="920" cy="380" r="440" />
          <circle cx="920" cy="380" r="600" />
          <circle cx="920" cy="380" r="780" strokeDasharray="4 8" />

          {/* Horizon lines */}
          <line x1="0" y1="200" x2="1440" y2="200" />
          <line x1="0" y1="380" x2="1440" y2="380" />
          <line x1="0" y1="560" x2="1440" y2="560" />

          {/* Meridian lines */}
          <line x1="360" y1="0" x2="360" y2="800" />
          <line x1="640" y1="0" x2="640" y2="800" />
          <line x1="920" y1="0" x2="920" y2="800" />
          <line x1="1200" y1="0" x2="1200" y2="800" />
        </g>
      </svg>

      {/* Desktop-only Atmospheric Cosmic Ambient Glow behind right planetary system */}
      <div
        className="hidden lg:block pointer-events-none absolute -right-[5%] top-[10%] w-[640px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(29,53,107,0.55)_0%,rgba(227,86,25,0.08)_40%,transparent_72%)] blur-2xl z-0"
        aria-hidden="true"
      />

      <HeroResponsiveShell editorialContent={editorialContent} desktopAtlas={<CelestialAtlas />} />
    </section>
  );
}

export default HeroSection;
