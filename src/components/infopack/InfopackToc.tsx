'use client';

import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CopyInfopackLinkButton } from './CopyInfopackLinkButton';

export interface TocSectionItem {
  id: string;
  label: string;
}

export interface InfopackTocProps {
  sections: TocSectionItem[];
  applyUrl: string;
}

/**
 * Full-width sticky Chapter Ribbon sitting cleanly beneath the Navbar.
 * Frees all 12 columns below for expansive full-bleed editorial layouts.
 */
export function InfopackToc({ sections, applyUrl }: InfopackTocProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-128px 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="sticky top-[var(--orion-nav-h)] z-30 w-full bg-[#F8F9FA]/95 backdrop-blur-md border-b border-[rgba(11,19,43,0.12)] transition-[top] duration-200 ease-out print:hidden">
      <div className="container-orion flex items-center justify-between gap-4 h-12">
        <nav
          aria-label="Infopack sections"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar min-w-0 h-full"
        >
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`shrink-0 h-full inline-flex items-center px-2.5 text-xs sm:text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E35619] ${
                  isActive
                    ? 'border-[#E35619] text-[#0B132B] font-semibold'
                    : 'border-transparent text-[#0B132B]/65 hover:text-[#0B132B]'
                }`}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <CopyInfopackLinkButton
            tone="light"
            size="sm"
            label="Copy link"
          />
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#0B132B] hover:bg-[#111D3B] text-[#F8F9FA] font-semibold text-xs px-3.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619]"
          >
            <span>Apply</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default InfopackToc;
