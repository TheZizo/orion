'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Link2, Check } from 'lucide-react';

export interface CopyInfopackLinkButtonProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

export function CopyInfopackLinkButton({
  tone = 'dark',
  size = 'md',
  label = 'Copy infopack link',
  className = '',
}: CopyInfopackLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (!url) return;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }, []);

  const toneStyles =
    tone === 'dark'
      ? copied
        ? 'border-[#E35619] bg-[#E35619]/15 text-[#F8F9FA]'
        : 'border-white/20 bg-transparent text-[#F8F9FA] hover:bg-white/10 hover:border-white/40'
      : copied
        ? 'border-[#E35619] bg-[#E35619]/10 text-[#0B132B]'
        : 'border-[rgba(11,19,43,0.18)] bg-white text-[#0B132B] hover:bg-[rgba(11,19,43,0.04)] hover:border-[rgba(11,19,43,0.4)]';

  const sizeStyles = size === 'sm' ? 'px-3.5 py-2 text-xs' : 'px-4 py-2.5 text-sm';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 rounded-none border font-semibold transition-colors duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 ${
        tone === 'dark'
          ? 'focus-visible:ring-[#F8F9FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]'
          : 'focus-visible:ring-[#0B132B] focus-visible:ring-offset-2'
      } ${toneStyles} ${sizeStyles} ${className}`.trim()}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-[#E35619] shrink-0" aria-hidden="true" />
          <span>Link copied</span>
        </>
      ) : (
        <>
          <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export default CopyInfopackLinkButton;
