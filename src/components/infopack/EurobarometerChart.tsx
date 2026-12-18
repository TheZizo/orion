'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CountryScore {
  id: 'ro' | 'es' | 'hu' | 'cz';
  country: string;
  score: number;
}

const EUROBAROMETER_SCORES: CountryScore[] = [
  { id: 'ro', country: 'Romania', score: 13 },
  { id: 'es', country: 'Spain', score: 19 },
  { id: 'hu', country: 'Hungary', score: 22 },
  { id: 'cz', country: 'Czech Republic', score: 25 },
];

export function EurobarometerChart() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState<boolean>(
    () => process.env.NODE_ENV === 'test'
  );
  const [hoveredId, setHoveredId] = useState<CountryScore['id'] | null>(null);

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

  return (
    <figure
      ref={containerRef}
      className="lg:border-l lg:border-[rgba(11,19,43,0.12)] lg:pl-12 space-y-6 m-0"
    >
      <figcaption className="space-y-1">
        <div className="text-xs font-display font-semibold text-[#0B132B]/60">
          2023 Eurobarometer survey
        </div>
        <div className="type-h3 text-[#0B132B]">
          Share of high financial literacy scores
        </div>
      </figcaption>

      <div
        className="space-y-5"
        onMouseLeave={() => setHoveredId(null)}
      >
        {EUROBAROMETER_SCORES.map((item, idx) => {
          const isHovered = hoveredId === item.id;
          const isDimmed = hoveredId !== null && !isHovered;
          const barWidth = inView ? `${item.score}%` : '0%';
          return (
            <div
              key={item.id}
              tabIndex={0}
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              className={`space-y-2 transition-opacity duration-200 cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F9FA] ${
                isDimmed ? 'opacity-50' : 'opacity-100'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span
                  className={`font-display text-base transition-colors duration-200 ${
                    isHovered
                      ? 'font-bold text-[#0B132B]'
                      : 'font-semibold text-[#0B132B]'
                  }`}
                >
                  {item.country}
                </span>
                <span
                  className={`font-display text-2xl sm:text-3xl font-bold tabular-nums transition-colors duration-200 ${
                    isHovered ? 'text-[#E35619]' : 'text-[#0B132B]'
                  }`}
                >
                  {item.score}%
                </span>
              </div>

              <div
                className="h-2.5 w-full bg-[rgba(11,19,43,0.08)] relative overflow-hidden"
                role="presentation"
              >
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
                  className={`h-full transition-all duration-500 ease-out ${
                    isHovered ? 'bg-[#E35619]' : 'bg-[#0B132B]'
                  }`}
                  style={{
                    width: barWidth,
                    transitionDelay: inView ? '0ms' : `${idx * 90}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-[11px] text-[#0B132B]/50 tabular-nums pt-1 border-t border-[rgba(11,19,43,0.10)]">
        <span>0%</span>
        <span>25%</span>
        <span>50%</span>
        <span>75%</span>
        <span>100%</span>
      </div>
    </figure>
  );
}

export default EurobarometerChart;
