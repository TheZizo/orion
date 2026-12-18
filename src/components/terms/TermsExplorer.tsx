'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import {
  TERMS_SUMMARY_CARDS,
  TERMS_SECTIONS,
  TermsInlineSegment,
} from '@/lib/termsData';

export function TermsExplorer() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const openAndScrollTo = useCallback((sectionId: string) => {
    setOpenIds((prev) => (prev.includes(sectionId) ? prev : [...prev, sectionId]));

    // Allow DOM to expand before scrolling smoothly into view
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
  }, []);

  // Open matching section if user lands directly on /terms#section-X
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash.replace('#', '');
    if (hash && TERMS_SECTIONS.some((s) => s.id === hash)) {
      const raf = window.requestAnimationFrame(() => {
        setOpenIds((prev) => (prev.includes(hash) ? prev : [...prev, hash]));
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, []);

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === TERMS_SECTIONS.length;

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(TERMS_SECTIONS.map((s) => s.id));
    }
  };

  const renderSegments = (segments: TermsInlineSegment[]) =>
    segments.map((seg, idx) => {
      if (seg.sectionLink) {
        return (
          <button
            key={idx}
            type="button"
            onClick={() => openAndScrollTo(seg.sectionLink!)}
            className="font-semibold text-[#0B132B] underline decoration-[#E35619] underline-offset-4 hover:text-[#E35619] transition-colors cursor-pointer"
          >
            {seg.text}
          </button>
        );
      }
      if (seg.externalHref) {
        return (
          <a
            key={idx}
            href={seg.externalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-0.5 font-semibold text-[#0B132B] underline decoration-[#E35619] underline-offset-4 hover:text-[#E35619] transition-colors"
          >
            <span>{seg.text}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 self-center" aria-hidden="true" />
          </a>
        );
      }
      if (seg.bold) {
        return (
          <strong key={idx} className="font-semibold text-[#0B132B]">
            {seg.text}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
    });

  return (
    <div className="space-y-16 md:space-y-20">
      {/* The Short Version: 6 Quick-Jump Architectural Tiles */}
      <section aria-labelledby="short-version-heading" className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 id="short-version-heading" className="type-h1 text-[#0B132B]">
            The short version
          </h2>
          <p className="type-body text-[rgba(11,19,43,0.72)]">
            A quick summary to help you find your way. The full terms below are what apply.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TERMS_SUMMARY_CARDS.map((card) => (
            <button
              key={card.sectionId}
              type="button"
              onClick={() => openAndScrollTo(card.sectionId)}
              className="group text-left bg-white border border-[rgba(11,19,43,0.12)] border-t-2 border-t-[#0B132B] hover:border-t-[#E35619] hover:border-[rgba(11,19,43,0.28)] p-6 flex flex-col justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-2"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                    {card.sectionRef}
                  </span>
                  <span className="text-[11px] font-medium text-[rgba(11,19,43,0.48)] group-hover:text-[#0B132B] transition-colors">
                    Read section
                  </span>
                </div>
                <h3 className="type-h3 text-[#0B132B]">{card.title}</h3>
                <p className="text-sm text-[rgba(11,19,43,0.76)] leading-relaxed">
                  {card.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Everything, point by point: 12 Collapsible Sections */}
      <section aria-labelledby="full-terms-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(11,19,43,0.12)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <h2 id="full-terms-heading" className="type-h1 text-[#0B132B]">
              Everything, point by point
            </h2>
            <p className="type-body text-[rgba(11,19,43,0.72)]">
              Open a section to read it. Each project’s infopack can add details on top of these terms, such as dates, packing lists and travel plans.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-end shrink-0 px-4 py-2 text-xs font-display font-semibold border border-[rgba(11,19,43,0.22)] text-[#0B132B] hover:border-[#0B132B] hover:bg-[#0B132B] hover:text-[#F8F9FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619]"
          >
            {allExpanded ? 'Collapse all sections' : 'Expand all 12 sections'}
          </button>
        </div>

        <div className="space-y-3">
          {TERMS_SECTIONS.map((section) => {
            const isOpen = openIds.includes(section.id);
            const panelId = `${section.id}-panel`;
            return (
              <div
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 bg-white border transition-colors ${
                  isOpen
                    ? 'border-[#0B132B] border-l-2 border-l-[#E35619]'
                    : 'border-[rgba(11,19,43,0.14)] hover:border-[rgba(11,19,43,0.32)]'
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleSection(section.id)}
                    className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E35619]"
                  >
                    <span className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-xs font-display font-bold tabular-nums shrink-0 transition-colors ${
                          isOpen ? 'text-[#E35619]' : 'text-[rgba(11,19,43,0.45)]'
                        }`}
                      >
                        {section.number}
                      </span>{' '}
                      <span className="font-display font-bold text-base sm:text-lg text-[#0B132B]">
                        {section.title}
                      </span>
                    </span>{' '}

                    <span className="flex items-center gap-3 shrink-0">
                      <span className="text-xs text-[rgba(11,19,43,0.56)] tabular-nums">
                        {section.points.length}{' '}
                        {section.points.length === 1 ? 'point' : 'points'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0B132B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E35619]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-6 border-t border-[rgba(11,19,43,0.08)]"
                  >
                    <ol className="divide-y divide-[rgba(11,19,43,0.08)] list-none p-0 m-0">
                      {section.points.map((point) => (
                        <li
                          key={point.code}
                          className="py-4 first:pt-5 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                        >
                          <div className="sm:col-span-1 text-xs font-display font-semibold text-[rgba(11,19,43,0.48)] tabular-nums pt-0.5">
                            {point.code}
                          </div>
                          <div className="sm:col-span-11 space-y-2.5 text-sm sm:text-[15px] text-[rgba(11,19,43,0.86)] leading-relaxed">
                            <p className="m-0">{renderSegments(point.segments)}</p>
                            {point.bullets && (
                              <ul className="space-y-1.5 pl-5 list-disc text-[rgba(11,19,43,0.82)] m-0">
                                {point.bullets.map((bulletSegs, bIdx) => (
                                  <li key={bIdx}>{renderSegments(bulletSegs)}</li>
                                ))}
                              </ul>
                            )}
                            {point.closingNote && (
                              <p className="m-0 text-[rgba(11,19,43,0.82)]">
                                {point.closingNote}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default TermsExplorer;
