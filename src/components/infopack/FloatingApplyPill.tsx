'use client';

import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

export interface FloatingApplyPillProps {
  applyUrl: string;
  deadlineLabel?: string;
  watchIds?: string[];
}

const DEFAULT_WATCH_IDS = [
  'infopack-hero',
  'infopack-cta-mid',
  'infopack-cta-travel',
  'infopack-closing',
];

/**
 * Smart floating Apply CTA that glides in only when NO inline Apply CTA
 * is currently visible in the viewport. Guarantees exactly one clear Apply
 * action is accessible at every point in the scroll without duplication.
 */
export function FloatingApplyPill({
  applyUrl,
  deadlineLabel = '4 March 2027',
  watchIds = DEFAULT_WATCH_IDS,
}: FloatingApplyPillProps) {
  const [visibleInlineIds, setVisibleInlineIds] = useState<string[]>([
    'infopack-hero',
  ]);

  const watchKey = watchIds.join(',');

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const ids = watchKey.split(',').filter(Boolean);
    const elements = ids
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter(
        (item): item is { id: string; el: HTMLElement } => item.el !== null
      );

    if (elements.length === 0) return;

    const activeSet = new Set<string>(['infopack-hero']);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const matched = elements.find((item) => item.el === entry.target);
          if (!matched) continue;
          if (entry.isIntersecting) {
            activeSet.add(matched.id);
          } else {
            activeSet.delete(matched.id);
          }
        }
        setVisibleInlineIds(Array.from(activeSet));
      },
      { threshold: 0.05 }
    );

    for (const item of elements) {
      observer.observe(item.el);
    }

    return () => observer.disconnect();
  }, [watchKey]);

  const isVisible = visibleInlineIds.length === 0;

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
      <div className="bg-[#0B132B] text-[#F8F9FA] border-t md:border border-white/15 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] md:py-2 md:pl-3.5 md:pr-2 flex items-center justify-between gap-3.5 shadow-[0_12px_32px_rgba(11,19,43,0.28)]">
        <div className="min-w-0">
          <div className="text-[10px] text-[rgba(248,249,250,0.65)] leading-tight">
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
          className="inline-flex items-center justify-center gap-1.5 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-xs px-3.5 py-2.5 md:py-2 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
        >
          <span className="md:hidden">Apply on Coyote Network</span>
          <span className="hidden md:inline">Apply now</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

export default FloatingApplyPill;
