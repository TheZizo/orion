'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CountryScore {
  id: 'ro' | 'es' | 'hu' | 'cz';
  country: string;
  score: number;
  accent?: boolean;
}

const EUROBAROMETER_SCORES: CountryScore[] = [
  { id: 'ro', country: 'Romania', score: 13, accent: true },
  { id: 'es', country: 'Spain', score: 19 },
  { id: 'hu', country: 'Hungary', score: 22 },
  { id: 'cz', country: 'Czech Republic', score: 25 },
];

export function EurobarometerChart() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState<boolean>(
    () => process.env.NODE_ENV === 'test'
  );
  const [activeId, setActiveId] = useState<CountryScore['id']>('ro');

  useEffect(() => {
    if (inView || typeof window === 'undefined') {
      return;
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      const raf = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  const activeCountry =
    EUROBAROMETER_SCORES.find((item) => item.id === activeId) ??
    EUROBAROMETER_SCORES[0];
  const gapPercent = 100 - activeCountry.score;

  return (
    <figure
      ref={containerRef}
      className="lg:border-l lg:border-[rgba(11,19,43,0.12)] lg:pl-12 space-y-7 m-0"
    >
      <figcaption className="space-y-1">
        <div className="text-xs font-display font-semibold text-[#0B132B]/60">
          2023 Eurobarometer survey
        </div>
        <div className="type-h3 text-[#0B132B]">
          Share of high financial literacy scores
        </div>
      </figcaption>

      {/* Interactive Bars */}
      <div className="space-y-4">
        {EUROBAROMETER_SCORES.map((item, idx) => {
          const isSelected = item.id === activeCountry.id;
          const barWidth = inView ? `${item.score}%` : '0%';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              aria-pressed={isSelected}
              className="w-full text-left group space-y-2 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F9FA]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span
                  className={`font-display text-base transition-colors ${
                    isSelected
                      ? 'font-bold text-[#0B132B]'
                      : 'font-semibold text-[#0B132B]/70 group-hover:text-[#0B132B]'
                  }`}
                >
                  {item.country}
                </span>
                <span className="inline-flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-[11px] text-[#0B132B]/50">
                    {100 - item.score}% gap
                  </span>
                  <span
                    className={`font-display text-2xl sm:text-3xl font-bold transition-colors ${
                      isSelected ? 'text-[#E35619]' : 'text-[#0B132B]'
                    }`}
                  >
                    {item.score}%
                  </span>
                </span>
              </div>

              {/* Scale track showing high-score bar vs remaining literacy gap */}
              <div
                className="h-2.5 w-full bg-[rgba(11,19,43,0.08)] relative overflow-hidden"
                role="presentation"
              >
                {/* Faint 25% and 50% gridlines */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/4 top-0 bottom-0 w-px bg-[rgba(11,19,43,0.08)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 bottom-0 w-px bg-[rgba(11,19,43,0.12)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-3/4 top-0 bottom-0 w-px bg-[rgba(11,19,43,0.08)]"
                />
                <div
                  className={`h-full transition-all duration-700 ease-out ${
                    isSelected ? 'bg-[#E35619]' : 'bg-[#0B132B]'
                  }`}
                  style={{
                    width: barWidth,
                    transitionDelay: `${idx * 90}ms`,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Baseline Scale Ticks */}
      <div className="flex justify-between text-[11px] text-[#0B132B]/50 tabular-nums pt-1 border-t border-[rgba(11,19,43,0.10)]">
        <span>0%</span>
        <span>25%</span>
        <span>50%</span>
        <span>75%</span>
        <span>100%</span>
      </div>

      {/* Contextual Gap Readout */}
      <div
        aria-live="polite"
        className="border-l-2 border-[#E35619] pl-4 py-0.5 space-y-0.5"
      >
        <p className="text-sm font-semibold text-[#0B132B] tabular-nums">
          {activeCountry.country}: {activeCountry.score}% scored high ({gapPercent}% room to grow)
        </p>
        <p className="type-caption text-[#0B132B]/72">
          These four partner countries were among the lowest-scoring in Europe in 2023, which is why our groups are coming together in Tokaj.
        </p>
      </div>
    </figure>
  );
}

export default EurobarometerChart;
