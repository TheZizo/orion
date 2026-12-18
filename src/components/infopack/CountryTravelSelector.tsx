'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, ArrowRight, Compass, Ticket } from 'lucide-react';
import { SparkleStar } from '@/components/motifs/SparkleStar';
import {
  COUNTRY_TRAVEL_DATA,
  CountryTravelInfo,
} from '@/lib/financialBlueprintInfopack';

const ROUTE_ARC_CONFIG: Record<
  CountryTravelInfo['id'],
  { startX: number; ctrlX: number; ctrlY: number; len: number; originCode: string; bandLabel: string }
> = {
  hu: {
    startX: 212,
    ctrlX: 244,
    ctrlY: 22,
    len: 75,
    originCode: 'HU',
    bandLabel: 'Domestic route',
  },
  cz: {
    startX: 118,
    ctrlX: 196,
    ctrlY: 10,
    len: 175,
    originCode: 'CZ',
    bandLabel: 'Central Europe route',
  },
  ro: {
    startX: 118,
    ctrlX: 196,
    ctrlY: 10,
    len: 175,
    originCode: 'RO',
    bandLabel: 'Regional cross-border route',
  },
  es: {
    startX: 34,
    ctrlX: 154,
    ctrlY: -2,
    len: 270,
    originCode: 'ES',
    bandLabel: 'Cross-continent route',
  },
};

export function CountryTravelSelector() {
  const [selectedId, setSelectedId] = useState<CountryTravelInfo['id']>('hu');
  const active =
    COUNTRY_TRAVEL_DATA.find((item) => item.id === selectedId) ??
    COUNTRY_TRAVEL_DATA[0];
  const arc = ROUTE_ARC_CONFIG[active.id];

  return (
    <div className="space-y-12">
      {/* Open Architectural Country Selector */}
      <div className="space-y-8">
        <div
          role="tablist"
          aria-label="Select your sending country"
          className="grid grid-cols-2 sm:grid-cols-4 border-b border-[rgba(11,19,43,0.16)]"
        >
          {COUNTRY_TRAVEL_DATA.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`travel-tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`travel-panel-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                className={`py-4 px-2 sm:px-4 text-left transition-colors cursor-pointer border-b-2 -mb-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E35619] ${
                  isSelected
                    ? 'border-[#E35619] text-[#0B132B]'
                    : 'border-transparent text-[#0B132B]/55 hover:text-[#0B132B]'
                }`}
              >
                <span className="block font-display text-base sm:text-lg font-bold">
                  {item.country}
                </span>
                <span className="block text-xs tabular-nums mt-0.5 opacity-75">
                  Up to €{item.maxReimbursementEUR}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Country Display */}
        <div
          role="tabpanel"
          id={`travel-panel-${active.id}`}
          aria-labelledby={`travel-tab-${active.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left 4 cols: Animated Route Arc + Monumental Reimbursement Figure */}
          <div className="lg:col-span-4 space-y-5">
            {/* Dynamic Route Arc to Tokaj */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-display font-semibold text-[#0B132B]/60">
                <span>{arc.bandLabel}</span>
                <span>Tokaj, HU</span>
              </div>
              <svg
                viewBox="0 0 308 58"
                role="img"
                aria-label={`Travel route arc from ${active.country} to Tokaj`}
                className="w-full h-14 block overflow-visible"
                fill="none"
              >
                {/* Baseline scale */}
                <line
                  x1="24"
                  y1="42"
                  x2="284"
                  y2="42"
                  stroke="rgba(11,19,43,0.14)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* Animated active Ember travel trajectory */}
                <path
                  key={`route-arc-${active.id}`}
                  d={`M ${arc.startX} 42 Q ${arc.ctrlX} ${arc.ctrlY} 274 42`}
                  stroke="#E35619"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="belief-trace"
                  style={{ '--trace-len': arc.len } as React.CSSProperties}
                />

                {/* Origin Node */}
                <g key={`origin-${active.id}`} className="belief-bloom">
                  <circle cx={arc.startX} cy="42" r="4.5" fill="#0B132B" />
                  <text
                    x={arc.startX}
                    y="56"
                    textAnchor="middle"
                    fill="#0B132B"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-display), sans-serif"
                  >
                    {arc.originCode}
                  </text>
                </g>

                {/* Destination Star Beacon at Tokaj */}
                <g transform="translate(268, 36)">
                  <SparkleStar size={12} color="#E35619" />
                </g>
                <text
                  x="274"
                  y="56"
                  textAnchor="middle"
                  fill="#E35619"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-display), sans-serif"
                >
                  TOKAJ
                </text>
              </svg>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#0B132B]/60">
                Travel paid back up to ({active.country})
              </div>
              <div className="font-display text-5xl sm:text-6xl font-bold text-[#0B132B] tabular-nums tracking-tight">
                €{active.maxReimbursementEUR}
              </div>
              <p className="type-caption text-[#0B132B]/70">
                Reimbursed after the project is completed.
              </p>
            </div>
          </div>

          {/* Right 8 cols: Partner, Deposit & Step-by-Step Support */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:border-l lg:border-[rgba(11,19,43,0.12)] lg:pl-10">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#0B132B]/60">
                Sending partner
              </div>
              <div className="text-lg font-display font-semibold text-[#0B132B]">
                {active.isInternalLink ? (
                  <Link
                    href={active.partnerUrl}
                    className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[rgba(11,19,43,0.3)] hover:text-[#E35619] hover:decoration-[#E35619] transition-colors"
                  >
                    <span>{active.partnerName}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href={active.partnerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[rgba(11,19,43,0.3)] hover:text-[#E35619] hover:decoration-[#E35619] transition-colors"
                  >
                    <span>{active.partnerName}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
              <p className="text-xs text-[#0B132B]/65 tabular-nums">
                {active.spotsLabel}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#0B132B]/60">
                Deposit rule
              </div>
              <div className="text-lg font-display font-semibold text-[#0B132B]">
                {active.depositHeadline}
              </div>
              <p className="type-caption text-[#0B132B]/75 leading-relaxed">
                {active.depositDetail}
              </p>
            </div>

            <div className="sm:col-span-2 pt-6 border-t border-[rgba(11,19,43,0.10)] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Compass
                  className="w-4 h-4 text-[#E35619] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="type-caption text-[#0B132B]/80 leading-relaxed">
                  <strong className="text-[#0B132B] font-semibold">
                    With you every step of the way.
                  </strong>{' '}
                  Once selected, we help you choose the best route to Tokaj from your city, and the Coyote Network Portal helps you keep track of travel, preparation, and every milestone.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Ticket
                  className="w-4 h-4 text-[#E35619] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="type-caption text-[#0B132B]/80 leading-relaxed">
                  <strong className="text-[#0B132B] font-semibold">
                    Keep every ticket and receipt.
                  </strong>{' '}
                  Save all tickets, invoices, and boarding passes, because you will need them for the reimbursement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Borderless Hairline Comparison Ledger */}
      <div className="overflow-x-auto border-t border-b border-[rgba(11,19,43,0.14)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[rgba(11,19,43,0.14)]">
              <th
                scope="col"
                className="py-3 pr-4 text-xs font-semibold text-[#0B132B]/65"
              >
                Country
              </th>
              <th
                scope="col"
                className="py-3 px-4 text-xs font-semibold text-[#0B132B]/65"
              >
                Partner
              </th>
              <th
                scope="col"
                className="py-3 pl-4 text-xs font-semibold text-[#0B132B]/65 text-right"
              >
                Travel paid back up to
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(11,19,43,0.08)] text-sm">
            {[
              COUNTRY_TRAVEL_DATA[3],
              COUNTRY_TRAVEL_DATA[0],
              COUNTRY_TRAVEL_DATA[1],
              COUNTRY_TRAVEL_DATA[2],
            ].map((row) => (
              <tr
                key={row.id}
                className={
                  row.id === active.id ? 'bg-[#E35619]/[0.06]' : undefined
                }
              >
                <td className="py-3.5 pr-4 font-semibold text-[#0B132B]">
                  {row.country}
                </td>
                <td className="py-3.5 px-4 text-[#0B132B]/85">
                  {row.isInternalLink ? (
                    <Link
                      href={row.partnerUrl}
                      className="underline underline-offset-4 decoration-[rgba(11,19,43,0.28)] hover:text-[#E35619] hover:decoration-[#E35619] transition-colors"
                    >
                      {row.partnerName.replace(' (host)', '')}
                    </Link>
                  ) : (
                    <a
                      href={row.partnerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-4 decoration-[rgba(11,19,43,0.28)] hover:text-[#E35619] hover:decoration-[#E35619] transition-colors"
                    >
                      <span>{row.partnerName}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </td>
                <td className="py-3.5 pl-4 font-bold text-[#0B132B] tabular-nums text-right">
                  €{row.maxReimbursementEUR}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CountryTravelSelector;
