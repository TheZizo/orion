'use client';

import React, { useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';

export interface EligibilityCriterion {
  id: string;
  label: string;
  shortLabel?: string;
  detail?: string;
  missingHeadline?: string;
  missingGuidance?: string;
  canSolveBeforeTravel?: boolean;
}

export interface EligibilitySelfCheckProps {
  criteria: EligibilityCriterion[];
  applyUrl: string;
}

export function EligibilitySelfCheck({
  criteria,
  applyUrl,
}: EligibilitySelfCheckProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const uncheckedItems = criteria.filter((c) => !checked[c.id]);
  const completedCount = criteria.length - uncheckedItems.length;
  const allConfirmed = completedCount === criteria.length && criteria.length > 0;
  const onlySolvableLeft =
    completedCount > 0 &&
    uncheckedItems.length > 0 &&
    uncheckedItems.every((item) => item.canSolveBeforeTravel);

  return (
    <div className="space-y-6">
      {/* Header row without outer box */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[rgba(11,19,43,0.14)] pb-4">
        <div className="space-y-1">
          <h3 className="type-h3 text-[#0B132B] font-semibold">
            Quick check: Can I apply?
          </h3>
          <p className="type-caption text-[#0B132B]/70">
            Tick what already fits you. Anything left unticked updates the guidance below.
          </p>
        </div>
        <span
          aria-live="polite"
          className="text-xs font-semibold text-[#0B132B] tabular-nums"
        >
          {completedCount} / {criteria.length} confirmed
        </span>
      </div>

      {/* Borderless hairline interactive rows */}
      <ul className="divide-y divide-[rgba(11,19,43,0.10)] border-b border-[rgba(11,19,43,0.10)] list-none p-0 m-0">
        {criteria.map((item) => {
          const isChecked = Boolean(checked[item.id]);
          return (
            <li key={item.id} className="py-3.5">
              <label className="flex items-start gap-4 cursor-pointer group select-none">
                <span className="relative mt-0.5 flex items-center justify-center shrink-0">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggle(item.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 border flex items-center justify-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#E35619] ${
                      isChecked
                        ? 'bg-[#0B132B] border-[#0B132B] text-[#F8F9FA]'
                        : 'bg-white border-[rgba(11,19,43,0.32)] group-hover:border-[#0B132B]'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </span>
                </span>
                <span className="space-y-0.5 min-w-0">
                  <span
                    className={`block type-body transition-colors ${
                      isChecked ? 'text-[#0B132B] font-medium' : 'text-[#0B132B]/85'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.detail && (
                    <span className="block type-caption text-[#0B132B]/65">
                      {item.detail}
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {/* Dynamic Contextual Bottom Feedback Bar */}
      <div
        aria-live="polite"
        data-testid="eligibility-feedback"
        className={`border-l-2 p-5 transition-colors ${
          allConfirmed
            ? 'border-[#E35619] bg-[#0B132B] text-[#F8F9FA]'
            : onlySolvableLeft
              ? 'border-[#E35619] bg-[#F8F9FA] text-[#0B132B]'
              : 'border-[#0B132B]/35 bg-[#F8F9FA] text-[#0B132B]'
        }`}
      >
        {allConfirmed ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#F8F9FA]">
                You’re eligible to apply.
              </p>
              <p className="text-xs text-[rgba(248,249,250,0.82)] leading-relaxed">
                Your English level does not need to be perfect. Clicking Apply now opens Coyote Network (coyotenetwork.eu), our shared European application portal.
              </p>
            </div>
            <a
              href={applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] text-[#0B132B] font-bold text-xs px-4 py-2.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
            >
              <span>Apply now</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        ) : completedCount === 0 ? (
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0B132B]">
              Not sure if you fit? Start ticking above.
            </p>
            <p className="type-caption text-[#0B132B]/78 leading-relaxed">
              Your English level does not need to be perfect. Everyone is welcome, and the exchange is a chance to practise.
            </p>
          </div>
        ) : uncheckedItems.length === 1 ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#0B132B]">
                {uncheckedItems[0].missingHeadline ||
                  `Still needed: ${uncheckedItems[0].shortLabel || uncheckedItems[0].label}`}
              </p>
              <p className="type-caption text-[#0B132B]/80 leading-relaxed">
                {uncheckedItems[0].missingGuidance ||
                  'Confirm this requirement before submitting your application.'}
              </p>
            </div>
            {uncheckedItems[0].canSolveBeforeTravel && (
              <a
                href={applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0B132B] hover:bg-[#111D3B] text-[#F8F9FA] font-bold text-xs px-4 py-2.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619]"
              >
                <span>You can still apply</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-[#0B132B]">
              {uncheckedItems.length} items still unchecked:
            </p>
            <ul className="space-y-2 list-none p-0 m-0">
              {uncheckedItems.map((item) => (
                <li
                  key={item.id}
                  className="type-caption text-[#0B132B]/82 leading-relaxed"
                >
                  <strong className="text-[#0B132B] font-semibold">
                    {item.shortLabel || item.label}:
                  </strong>{' '}
                  {item.missingGuidance ||
                    'Required to take part in the exchange.'}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default EligibilitySelfCheck;
