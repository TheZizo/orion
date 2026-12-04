import React from 'react';
import Link from 'next/link';
import { AtlasNode } from '@/types/orion';

export interface NodeInspectorProps {
  node?: AtlasNode | null;
  className?: string;
  seamless?: boolean;
}

function getVectorFromHq(id: string): string {
  switch (id) {
    case 'orion-hq':
      return '0 km, Origin Core';
    case 'project-reforest':
      return '328 km ESE, Lacu Roșu';
    case 'call-the-financial-blueprint':
      return 'Host Venue, Hungary';
    case 'partner-horizon':
      return 'Pan-European, KA1 & KA2';
    default:
      return 'Origin Core';
  }
}

function getActionType(id: string): string {
  switch (id) {
    case 'orion-hq':
      return 'Accredited NGO Seat';
    case 'project-reforest':
      return 'KA152 Youth Exchange';
    case 'call-the-financial-blueprint':
      return 'KA152 Youth Exchange';
    case 'partner-horizon':
      return 'Consortium Dossier';
    default:
      return 'KA152 Youth Exchange';
  }
}

/**
 * NodeInspector Component — Quiet Editorial Caption & Geodesic Telemetry
 *
 * Sits below the 3D celestial orrery as a soft, borderless caption with NO panel,
 * NO background, and NO heavy border:
 * - Airy inline geodesic telemetry strip (Vector from HQ, Action Type, Status)
 * - Complete untruncated mission description (<60ch)
 * - Calm inline text action link
 */
export function NodeInspector({
  node,
  className = '',
}: NodeInspectorProps) {
  if (!node) {
    return (
      <aside aria-live="polite" className={`pt-2.5 text-[#F8F9FA] ${className}`.trim()}>
        <h3 className="font-display text-lg font-medium text-[rgba(248,249,250,0.92)] leading-snug">
          Select a mission
        </h3>
        <p className="type-body text-[13px] text-[rgba(248,249,250,0.62)] leading-relaxed mt-1 max-w-[60ch]">
          Explore Orion&apos;s Debrecen core, completed Transylvanian mobilities, and upcoming hosted projects.
        </p>
      </aside>
    );
  }

  const vectorStr = getVectorFromHq(node.id);
  const actionTypeStr = getActionType(node.id);
  const isEmberStatus = node.statusLabel === 'Opening soon' || node.statusLabel === 'Open';

  return (
    <aside
      aria-live="polite"
      className={`pt-2.5 text-[#F8F9FA] space-y-2.5 ${className}`.trim()}
    >
      {/* Airy inline geodesic telemetry strip */}
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 pt-1 pb-2">
        <div className="inline-flex items-baseline gap-2">
          <span className="text-[11px] text-[rgba(248,249,250,0.44)] font-normal">
            Vector from HQ
          </span>
          <span className="text-xs text-[rgba(248,249,250,0.72)] font-normal tabular-nums">
            {vectorStr}
          </span>
        </div>
        <div className="inline-flex items-baseline gap-2">
          <span className="text-[11px] text-[rgba(248,249,250,0.44)] font-normal">
            Action Type
          </span>
          <span className="text-xs text-[rgba(248,249,250,0.72)] font-normal">
            {actionTypeStr}
          </span>
        </div>
        <div className="inline-flex items-baseline gap-2">
          <span className="text-[11px] text-[rgba(248,249,250,0.44)] font-normal">
            Status
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[rgba(248,249,250,0.76)]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isEmberStatus ? 'bg-[#E35619]' : 'bg-[rgba(248,249,250,0.55)]'
              }`}
              aria-hidden="true"
            />
            <span>{node.statusLabel}</span>
          </span>
        </div>
      </div>

      {/* Main Row: Title & Summary on Left, Calm Inline Link on Right */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pt-0.5">
        <div className="space-y-1 max-w-xl">
          <div className="text-[11px] text-[rgba(248,249,250,0.45)] font-normal tabular-nums">
            {node.dateLabel}
          </div>
          <h3 className="font-display text-lg font-medium text-[rgba(248,249,250,0.92)] leading-snug">
            {node.title}
          </h3>
          <p className="type-body text-[13px] text-[rgba(248,249,250,0.62)] leading-relaxed max-w-[60ch]">
            {node.summary}
          </p>
        </div>

        <div className="shrink-0 pt-1 sm:pt-0">
          <Link
            href={node.href}
            className="inline-flex items-center gap-1 text-xs font-medium text-[rgba(248,249,250,0.78)] hover:text-[#E35619] underline underline-offset-4 decoration-[rgba(248,249,250,0.28)] hover:decoration-[#E35619] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F9FA]"
          >
            {node.ctaLabel}
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default NodeInspector;
