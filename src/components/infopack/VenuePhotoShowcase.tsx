'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { VenuePhotoSlot } from '@/lib/financialBlueprintInfopack';

export interface VenuePhotoShowcaseProps {
  photos: VenuePhotoSlot[];
}

export function VenuePhotoShowcase({ photos }: VenuePhotoShowcaseProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const realPhotos = photos.filter((item) => item.hasFile);
  const hasAnyRealPhotos = realPhotos.length > 0;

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
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="type-h3 text-[#0B132B]">
          Tokaj &amp; the guesthouse
        </h3>
        {!hasAnyRealPhotos && (
          <span className="text-xs text-[#0B132B]/55">
            Venue &amp; region photos coming soon
          </span>
        )}
      </div>

      {/* Compact 4-column strip when awaiting uploads; expands to full clickable photo frames once added */}
      <div
        className={`grid gap-4 ${
          hasAnyRealPhotos
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {photos.map((photo) => {
          if (photo.hasFile) {
            const realIdx = realPhotos.findIndex((r) => r.id === photo.id);
            return (
              <figure key={photo.id} className="flex flex-col gap-2 m-0">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(realIdx >= 0 ? realIdx : 0)}
                  aria-label={`Open full view: ${photo.title}`}
                  className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#0B132B] border border-[rgba(11,19,43,0.12)] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-2"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 bg-[#0B132B]/75 text-[#F8F9FA] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </button>
                <figcaption className="text-xs font-medium text-[#0B132B]/80">
                  {photo.title}
                </figcaption>
              </figure>
            );
          }

          return (
            <div
              key={photo.id}
              className="bg-[#F8F9FA] border border-dashed border-[rgba(11,19,43,0.18)] p-4 flex flex-col justify-between gap-2 min-h-[112px]"
            >
              <div className="text-xs font-display font-semibold text-[#0B132B]">
                {photo.title}
              </div>
              <div className="text-[11px] text-[#0B132B]/60 leading-snug">
                {photo.location}
              </div>
            </div>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal for Real Uploaded Photos */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          className="fixed inset-0 z-50 bg-[#0B132B]/92 flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0B132B] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/12 text-[#F8F9FA]">
              <div className="min-w-0">
                <div className="font-display text-sm font-bold truncate">
                  {activeLightboxPhoto.title}
                </div>
                <div className="text-xs text-[rgba(248,249,250,0.65)]">
                  {activeLightboxPhoto.location}
                </div>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/20 text-[#F8F9FA] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] bg-black">
              <Image
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-white/12 text-xs text-[rgba(248,249,250,0.8)]">
              <p className="m-0 leading-relaxed">{activeLightboxPhoto.caption}</p>
              {realPhotos.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="inline-flex items-center justify-center w-8 h-8 border border-white/20 text-[#F8F9FA] hover:bg-white/10 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="inline-flex items-center justify-center w-8 h-8 border border-white/20 text-[#F8F9FA] hover:bg-white/10 cursor-pointer"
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
