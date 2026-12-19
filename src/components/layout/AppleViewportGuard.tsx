'use client';

import { useEffect } from 'react';

/**
 * Prevents Safari's rubber-band pinch-to-zoom-out gesture and trackpad pinch
 * zoom on Apple devices so the site stays edge-to-edge like a native app
 * without exposing viewport borders.
 */
export function AppleViewportGuard() {
  useEffect(() => {
    const preventGesture = (e: Event) => {
      e.preventDefault();
    };

    const preventTrackpadPinch = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };

    document.addEventListener('gesturestart', preventGesture, { passive: false });
    document.addEventListener('gesturechange', preventGesture, { passive: false });
    document.addEventListener('gestureend', preventGesture, { passive: false });
    window.addEventListener('wheel', preventTrackpadPinch, { passive: false });

    return () => {
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      document.removeEventListener('gestureend', preventGesture);
      window.removeEventListener('wheel', preventTrackpadPinch);
    };
  }, []);

  return null;
}

export default AppleViewportGuard;
