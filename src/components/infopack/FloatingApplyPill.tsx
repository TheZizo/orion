'use client';

import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

export interface FloatingApplyPillProps {
  applyUrl: string;
  deadlineLabel?: string;
  heroId?: string;
  closingId?: string;
}

/**
 * Smart floating Apply CTA that glides in only once the Hero scrolls out of view
 * and gently retreats when the Closing Band enters the viewport.
 * Keeps Apply 1 tap away anywhere in the scroll without duplicating visible CTAs.
 */
export function FloatingApplyPill({
  applyUrl,
  deadlineLabel = '4 March 2027',
  heroId = 'infopack-hero',
  closingId = 'infopack-closing',
}: FloatingApplyPillProps) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [closingVisible, setClosingVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const heroEl = document.getElementById(heroId);
    const closingEl = document.getElementById(closingId);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroEl) {
            setHeroVisible(entry.isIntersecting);
          } else if (entry.target === closingEl) {
            setClosingVisible(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.08 }
    );

    if (heroEl) observer.observe(heroEl);
    if (closingEl) observer.observe(closingEl);

    return () => observer.disconnect();
  }, [heroId, closingId]);

  const isVisible = !heroVisible && !closingVisible;

  return (
    <div
      aria-hidden={!isVisible}
      data-testid="floating-apply-pill"
      data-visible={isVisible ? 'true' : 'false'}
      className={`fixed z-40 print:hidden transition-all duration-300 ease-out motion-reduce:transition-none bottom-0 inset-x-0 md:bottom-6 md:right-6 md:left-auto ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      {/* Mobile slim bottom dock + Desktop compact corner pill */}
      <div className="bg-[#0B132B] text-[#F8F9FA] border-t md:border border-white/15 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] md:py-2.5 md:pl-4 md:pr-2.5 flex items-center justify-between gap-4 shadow-[0_12px_32px_rgba(11,19,43,0.28)]">
        <div className="min-w-0">
          <div className="text-[11px] text-[rgba(248,249,250,0.68)] leading-tight">
            Apply by
          </div>
          <div className="font-display text-xs font-bold text-[#F8F9FA] tabular-nums leading-tight mt-0.5">
            {deadlineLabel}
          </div>
        </div>

        <a
          href={applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          className="inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-xs sm:text-sm px-4 py-2.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
        >
          <span>Apply on Coyote Network</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

export default FloatingApplyPill;
