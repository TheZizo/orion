'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { SparkleStar } from '@/components/motifs/SparkleStar';
import {
  VenuePhotoSlot,
  VenuePhotoCategory,
} from '@/lib/financialBlueprintInfopack';

type FilterTab = 'all' | VenuePhotoCategory;

export interface VenuePhotoShowcaseProps {
  photos: VenuePhotoSlot[];
}

export function VenuePhotoShowcase({ photos }: VenuePhotoShowcaseProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? photos
      : photos.filter((item) => item.category === filter);

  const realPhotos = visiblePhotos.filter((item) => item.hasFile);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || realPhotos.length === 0) return null;
      return (prev - 1 + realPhotos.length) % realPhotos.length;
    });
  }, [realPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || realPhotos.length === 0) return null;
      return (prev + 1) % realPhotos.length;
    });
  }, [realPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? realPhotos[lightboxIndex] ?? null : null;

  return (
    <div className="pt-14 border-t border-[rgba(11,19,43,0.12)] space-y-8">
      {/* Header + Filter Tabs */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-display font-semibold text-[#0B132B]/60">
            Visual preview
          </div>
          <h3 className="type-h2 text-[#0B132B]">
            Tokaj &amp; the accommodation
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Filter location and accommodation photos"
          className="flex items-center gap-5 border-b border-[rgba(11,19,43,0.14)]"
        >
          {(
            [
              { id: 'all', label: 'All views' },
              { id: 'tokaj', label: 'Tokaj & region' },
              { id: 'accommodation', label: 'Accommodation' },
            ] as const
          ).map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`pb-2.5 text-xs sm:text-sm font-display font-semibold border-b-2 -mb-px transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] ${
                  isSelected
                    ? 'border-[#E35619] text-[#0B132B]'
                    : 'border-transparent text-[#0B132B]/55 hover:text-[#0B132B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Asymmetric Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10">
        {visiblePhotos.map((photo, idx) => {
          const isWide =
            visiblePhotos.length >= 4
              ? idx === 0 || idx === 3
              : visiblePhotos.length === 3
                ? idx === 0
                : false;
          const colClass = isWide ? 'md:col-span-7' : 'md:col-span-5';
          const twoUpClass = visiblePhotos.length <= 2 ? 'md:col-span-6' : colClass;
          const frameHeightClass = 'aspect-[16/10] md:aspect-auto md:h-[340px]';

          if (photo.hasFile) {
            const realIdx = realPhotos.findIndex((r) => r.id === photo.id);
            return (
              <figure key={photo.id} className={`${twoUpClass} flex flex-col gap-3 m-0`}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(realIdx >= 0 ? realIdx : 0)}
                  aria-label={`Open full view: ${photo.title}`}
                  className={`group relative block w-full ${frameHeightClass} overflow-hidden bg-[#0B132B] border border-[rgba(11,19,43,0.12)] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-2`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={isWide ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 42vw'}
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-[#0B132B]/75 text-[#F8F9FA] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-display font-semibold text-[#0B132B]">
                    {photo.title}
                  </span>
                  <span className="text-xs text-[#0B132B]/60">
                    {photo.location}
                  </span>
                </figcaption>
              </figure>
            );
          }

          /* Refined Architectural Blueprint Frame until real photo file is uploaded */
          return (
            <figure key={photo.id} className={`${twoUpClass} flex flex-col gap-3 m-0`}>
              <div
                className={`relative w-full ${frameHeightClass} overflow-hidden bg-[#0B132B] border border-[#1D356B] p-8 sm:p-9 flex flex-col justify-between`}
              >
                {/* True 14x14px architectural corner ticks (never stretched) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t border-r border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b border-l border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b border-r border-white/25"
                />

                {/* Subtle centered drafting crosshairs + orbit ellipse */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 240"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  fill="none"
                >
                  <line
                    x1="0"
                    y1="120"
                    x2="400"
                    y2="120"
                    stroke="rgba(248,249,250,0.06)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="200"
                    y1="0"
                    x2="200"
                    y2="240"
                    stroke="rgba(248,249,250,0.06)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <ellipse
                    cx="200"
                    cy="120"
                    rx="108"
                    ry="58"
                    stroke="rgba(227,86,25,0.22)"
                    strokeWidth="1"
                    strokeDasharray="5 7"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-display text-[rgba(248,249,250,0.68)]">
                  <span>
                    {photo.category === 'tokaj'
                      ? 'Tokaj & region'
                      : 'Accommodation'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <SparkleStar size={10} color="#E35619" />
                    <span>Photo coming soon</span>
                  </span>
                </div>

                <div className="relative z-10 space-y-1.5 max-w-md">
                  <div className="font-display text-lg font-semibold text-[#F8F9FA]">
                    {photo.title}
                  </div>
                  <p className="text-xs text-[rgba(248,249,250,0.74)] leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>

              <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-display font-semibold text-[#0B132B]">
                  {photo.title}
                </span>
                <span className="text-xs text-[#0B132B]/60">
                  {photo.location}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Accessible Lightbox Viewer for Real Uploaded Photos */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          className="fixed inset-0 z-50 bg-[#0B132B]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#F8F9FA]">
              <div className="text-sm font-display font-semibold">
                {activeLightboxPhoto.title}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="p-2 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] bg-[#111D3B] border border-white/15 overflow-hidden">
              <Image
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[rgba(248,249,250,0.78)]">
              <p>{activeLightboxPhoto.caption}</p>
              {realPhotos.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="p-2 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="p-2 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VenuePhotoShowcase;
