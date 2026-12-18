'use client';

import React, { useState } from 'react';
import { SparkleStar } from '@/components/motifs/SparkleStar';

type DelegationId = 'hu' | 'ro' | 'es' | 'cz';

interface DelegationNode {
  id: DelegationId;
  code: string;
  country: string;
  partner: string;
  role: string;
  cx: number;
  cy: number;
  pathToHost: string;
  pathLen: number;
}

const HOST_POINT = { cx: 238, cy: 102 };

const DELEGATIONS: DelegationNode[] = [
  {
    id: 'hu',
    code: 'HU',
    country: 'Hungary',
    partner: 'Orion Fiatalok Informális Csoportja',
    role: 'Host team in Bodrogkeresztúr (Tokaj)',
    cx: 238,
    cy: 102,
    pathToHost: 'M 238 102 L 238 102',
    pathLen: 1,
  },
  {
    id: 'cz',
    code: 'CZ',
    country: 'Czech Republic',
    partner: 'Youth Group Novae',
    role: '8 participants + 2 group leaders',
    cx: 158,
    cy: 56,
    pathToHost: 'M 158 56 Q 204 54 238 102',
    pathLen: 105,
  },
  {
    id: 'ro',
    code: 'RO',
    country: 'Romania',
    partner: 'Asociația Elemdiar',
    role: '8 participants + 2 group leaders',
    cx: 312,
    cy: 152,
    pathToHost: 'M 312 152 Q 288 112 238 102',
    pathLen: 105,
  },
  {
    id: 'es',
    code: 'ES',
    country: 'Spain',
    partner: 'Txokosarea',
    role: '8 participants + 2 group leaders',
    cx: 66,
    cy: 156,
    pathToHost: 'M 66 156 Q 146 86 238 102',
    pathLen: 200,
  },
];

export function CohortConstellation() {
  const [activeId, setActiveId] = useState<DelegationId>('es');
  const active =
    DELEGATIONS.find((d) => d.id === activeId) ?? DELEGATIONS[0];

  return (
    <div className="space-y-5">
      {/* Interactive SVG Constellation Stage */}
      <div className="bg-[#0B132B] text-[#F8F9FA] p-5 sm:p-6 border-t-2 border-t-[#E35619] space-y-4">
        <div className="flex items-center justify-between gap-4 text-xs font-display text-[rgba(248,249,250,0.65)] tabular-nums">
          <span>4 countries converging in Tokaj</span>
          <span>40 people total</span>
        </div>

        <div className="w-full bg-[radial-gradient(circle_at_64%_48%,rgba(29,53,107,0.52)_0%,rgba(227,86,25,0.06)_48%,transparent_76%)]">
          <svg
            viewBox="0 0 380 204"
            role="img"
            aria-label="Animated constellation connecting delegations from Spain, Czech Republic, Romania, and Hungary into Bodrogkeresztúr"
            className="w-full h-auto block overflow-visible"
            fill="none"
          >
            {/* Subtle orbital latitude/longitude graticule */}
            <ellipse
              cx="196"
              cy="108"
              rx="156"
              ry="72"
              stroke="rgba(248,249,250,0.10)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <ellipse
              cx="238"
              cy="102"
              rx="86"
              ry="46"
              stroke="rgba(248,249,250,0.08)"
              strokeWidth="1"
            />

            {/* Base dim arcs from all 3 visiting countries */}
            {DELEGATIONS.filter((d) => d.id !== 'hu').map((node) => (
              <path
                key={`base-${node.id}`}
                d={node.pathToHost}
                stroke="rgba(248,249,250,0.2)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />
            ))}

            {/* Animated active Ember trajectory trace */}
            {active.id !== 'hu' ? (
              <path
                key={`trace-${active.id}`}
                d={active.pathToHost}
                stroke="#E35619"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="belief-trace"
                style={{ '--trace-len': active.pathLen } as React.CSSProperties}
              />
            ) : (
              <circle
                key="host-ripple"
                cx={HOST_POINT.cx}
                cy={HOST_POINT.cy}
                r="34"
                stroke="#E35619"
                strokeWidth="1.4"
                className="belief-ripple"
              />
            )}

            {/* Pulsing host beacon at Bodrogkeresztúr / Tokaj */}
            <circle
              cx={HOST_POINT.cx}
              cy={HOST_POINT.cy}
              r="20"
              fill="rgba(227,86,25,0.14)"
              stroke="rgba(227,86,25,0.45)"
              strokeWidth="1"
            />
            <g transform={`translate(${HOST_POINT.cx - 8}, ${HOST_POINT.cy - 8})`}>
              <SparkleStar size={16} color="#E35619" />
            </g>

            {/* Country Nodes */}
            {DELEGATIONS.map((node) => {
              const isSelected = node.id === active.id;
              const isHost = node.id === 'hu';
              return (
                <g key={node.id}>
                  {!isHost && (
                    <g
                      className={isSelected ? 'belief-bloom' : undefined}
                      key={`node-${node.id}-${isSelected}`}
                    >
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isSelected ? 12 : 9}
                        fill={
                          isSelected
                            ? 'rgba(227,86,25,0.18)'
                            : 'rgba(248,249,250,0.06)'
                        }
                        stroke={
                          isSelected ? '#E35619' : 'rgba(248,249,250,0.28)'
                        }
                        strokeWidth="1"
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isSelected ? 4.5 : 3.5}
                        fill={isSelected ? '#E35619' : '#F8F9FA'}
                      />
                    </g>
                  )}
                  <text
                    x={node.cx}
                    y={isHost ? node.cy - 25 : node.cy + 24}
                    textAnchor="middle"
                    fill={isSelected ? '#F8F9FA' : 'rgba(248,249,250,0.68)'}
                    fontSize="11"
                    fontWeight={isSelected ? '700' : '600'}
                    fontFamily="var(--font-display), sans-serif"
                  >
                    {node.code}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Country Switcher Pills */}
        <div
          role="tablist"
          aria-label="Inspect national delegations"
          className="grid grid-cols-4 gap-1.5 border-t border-white/12 pt-4"
        >
          {DELEGATIONS.map((node) => {
            const isSelected = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                className={`py-2 px-2 text-xs font-display font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA] ${
                  isSelected
                    ? 'bg-[#E35619] text-[#0B132B]'
                    : 'bg-white/5 text-[rgba(248,249,250,0.75)] hover:bg-white/10 hover:text-[#F8F9FA]'
                }`}
              >
                {node.country === 'Czech Republic' ? 'Czechia' : node.country}
              </button>
            );
          })}
        </div>

        {/* Selected Delegation Readout */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[rgba(248,249,250,0.82)] pt-1"
        >
          <span className="font-semibold text-[#F8F9FA]">
            {active.country}: {active.partner}
          </span>
          <span className="text-[rgba(248,249,250,0.68)] tabular-nums">
            {active.role}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CohortConstellation;
