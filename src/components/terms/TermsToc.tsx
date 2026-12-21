'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TermsTocItem } from '@/lib/termsData';

export interface TermsTocProps {
  items: TermsTocItem[];
  contactEmail: string;
}

/**
 * TermsToc
 *
 * Table of contents for the Terms and Conditions page:
 * - Single-source React `activeId` state drives both `aria-current="location"`
 *   and `.target-current` across desktop `<nav aria-label="On this page">` and
 *   the mobile `<details>` jump bar.
 * - Syncs with `window.location.hash` (`hashchange` + initial frame) and
 *   `IntersectionObserver` (guarded when undefined, e.g. jsdom).
 */
export function TermsToc({
  items,
  contactEmail,
}: TermsTocProps): React.JSX.Element {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || items.length === 0) return;

    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && items.some((item) => item.id === hashId)) {
        setActiveId(hashId);
      }
    };

    const rafId = window.requestAnimationFrame(syncFromHash);
    window.addEventListener('hashchange', syncFromHash);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      const elements = items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length > 0) {
        observer = new IntersectionObserver(
          (entries) => {
            const visible = entries
              .filter((entry) => entry.isIntersecting)
              .sort(
                (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
              );

            if (visible.length > 0 && visible[0].target.id) {
              setActiveId(visible[0].target.id);
            }
          },
          {
            rootMargin: '-20% 0px -65% 0px',
            threshold: 0,
          }
        );

        elements.forEach((el) => observer?.observe(el));
      }
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('hashchange', syncFromHash);
      observer?.disconnect();
    };
  }, [items]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();

    if (detailsRef.current?.open) {
      detailsRef.current.open = false;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }

    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }

    if (typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    }

    setActiveId(id);
  };

  return (
    <>
      {/* Mobile jump bar (native <details>, no duplicate <nav> landmark) */}
      <div className="lg:hidden print:hidden">
        <details
          ref={detailsRef}
          className="group border-y border-[rgba(11,19,43,0.14)]"
        >
          <summary className="flex items-center justify-between gap-3 py-3.5 text-sm font-medium text-[#0B132B] cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2">
            <span>Jump to a section</span>
            <ChevronDown
              className="w-4 h-4 text-[rgba(11,19,43,0.62)] transition-transform duration-200 group-open:rotate-180 shrink-0"
              aria-hidden="true"
            />
          </summary>
          <ol className="pb-4 pt-2 space-y-1 border-t border-[rgba(11,19,43,0.10)]">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleLinkClick(event, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-baseline gap-2.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2 ${
                      isActive
                        ? 'font-semibold text-[#0B132B]'
                        : 'text-[rgba(11,19,43,0.78)] hover:text-[#0B132B]'
                    }`}
                  >
                    <span className="text-xs font-display font-semibold tabular-nums text-[rgba(11,19,43,0.62)] shrink-0">
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </details>
      </div>

      {/* Desktop sticky navigation */}
      <nav
        aria-label="On this page"
        className="hidden lg:block print:hidden"
      >
        <p className="text-xs font-semibold text-[rgba(11,19,43,0.62)] pb-3 border-b border-[rgba(11,19,43,0.12)]">
          On this page
        </p>
        <ol className="terms-toc-list mt-3 space-y-0.5 border-l border-[rgba(11,19,43,0.12)]">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => handleLinkClick(event, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`terms-toc-link ${isActive ? 'target-current' : ''} flex items-baseline gap-2.5 py-1.5 pl-3 -ml-px border-l-2 border-transparent text-sm leading-snug text-[rgba(11,19,43,0.68)] hover:text-[#0B132B] transition-colors focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2`.trim()}
                >
                  <span className="text-xs font-display font-semibold tabular-nums text-[rgba(11,19,43,0.62)] shrink-0">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 pt-4 border-t border-[rgba(11,19,43,0.12)] space-y-1">
          <p className="text-xs text-[rgba(11,19,43,0.62)]">Questions?</p>
          <a
            href={`mailto:${contactEmail}`}
            className="inline-block text-xs font-medium text-[#0B132B] underline decoration-[rgba(11,19,43,0.35)] underline-offset-4 hover:decoration-[#E35619] transition-colors focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2"
          >
            {contactEmail}
          </a>
        </div>
      </nav>
    </>
  );
}

export default TermsToc;
