'use client';

import React, { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  EXCHANGE_MOMENT_PHOTOS,
  ExchangeMomentPhoto,
} from '@/lib/financialBlueprintInfopack';

export interface ExchangeMomentsDeckProps {
  photos?: ExchangeMomentPhoto[];
}

/**
 * ExchangeMomentsDeck
 *
 * Editorial real-photography showcase for "More than a project".
 * Displays authentic documentary moments from past Orion Erasmus+ exchanges
 * with smooth tactile switching, subtle stacked print depth, and Lightbox zoom.
 */
export function ExchangeMomentsDeck({
  photos = EXCHANGE_MOMENT_PHOTOS,
}: ExchangeMomentsDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const count = photos.length;
  const activePhoto = photos[activeIndex] ?? photos[0];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isLightboxOpen, goPrev, goNext]);

  if (!activePhoto) return null;

  return (
    <div className="space-y-5">
      {/* Moment Selector Tabs */}
      <div
        role="tablist"
        aria-label="Real moments from Orion exchanges"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[rgba(11,19,43,0.12)]"
      >
        {photos.map((photo, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`pb-2.5 text-xs sm:text-[13px] font-display font-semibold border-b-2 -mb-px transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] ${
                isSelected
                  ? 'border-[#E35619] text-[#0B132B]'
                  : 'border-transparent text-[#0B132B]/55 hover:text-[#0B132B]'
              }`}
            >
              {photo.label}
            </button>
          );
        })}
      </div>

      {/* Layered Documentary Print Frame */}
      <div className="relative pt-2 pr-2 sm:pt-3 sm:pr-3">
        {/* Subtle stacked print edge behind the active photograph */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 left-3 bottom-3 bg-[#F8F9FA] border border-[rgba(11,19,43,0.12)]"
        />

        <figure className="relative z-10 m-0 bg-white border border-[rgba(11,19,43,0.14)]">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`Open full view: ${activePhoto.label}`}
            className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#0B132B] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-2"
          >
            {photos.map((photo, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={photo.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    isCurrent
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    priority={idx === 0}
                  />
                </div>
              );
            })}

            <span
              aria-hidden="true"
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-8 h-8 bg-[#0B132B]/75 text-[#F8F9FA] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
            >
              <Expand className="w-4 h-4" />
            </span>
          </button>

          {/* Editorial Caption & Prev/Next Controls */}
          <figcaption className="p-4 sm:p-5 flex items-end justify-between gap-4 border-t border-[rgba(11,19,43,0.10)] bg-white">
            <div aria-live="polite" className="space-y-1 min-w-0">
              <p className="text-sm font-medium text-[#0B132B] leading-snug">
                {activePhoto.caption}
              </p>
              <p className="text-xs text-[#0B132B]/60">
                {activePhoto.projectCredit}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-display font-semibold text-[#0B132B]/60 tabular-nums mr-1">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(count).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous exchange photo"
                className="w-8 h-8 inline-flex items-center justify-center border border-[rgba(11,19,43,0.18)] text-[#0B132B] hover:border-[#0B132B] hover:bg-[#F8F9FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next exchange photo"
                className="w-8 h-8 inline-flex items-center justify-center border border-[rgba(11,19,43,0.18)] text-[#0B132B] hover:border-[#0B132B] hover:bg-[#F8F9FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </figcaption>
        </figure>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          className="fixed inset-0 z-50 bg-[#0B132B]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#F8F9FA]">
              <div className="text-sm font-display font-semibold">
                {activePhoto.label} ({activePhoto.projectCredit})
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close photo viewer"
                className="p-2 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] bg-[#111D3B] border border-white/15 overflow-hidden">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[rgba(248,249,250,0.8)]">
              <p>{activePhoto.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="p-2 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="p-2 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExchangeMomentsDeck;
