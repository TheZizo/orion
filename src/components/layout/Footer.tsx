import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ORION_ORG } from '@/lib/orionData';
import { OrionLogo } from '@/components/motifs/OrionLogo';

/**
 * Celestial Footer — Compact Editorial Baseline
 *
 * Grounded on Midnight Navy (#0B132B):
 * - OrionLogo variant="full-dark" + tagline + concise institutional identity
 * - Three tight navigation columns (Mobilities, Organization, Legal)
 * - Compact baseline bar with Copyright + official "Co-funded by the European Union"
 *   logo hyperlinked to /terms#eu-funding (no project/grant number, no text disclaimer)
 */
export function Footer() {
  return (
    <footer className="w-full bg-[#0B132B] text-[#F8F9FA] border-t border-[rgba(248,249,250,0.08)] pt-10 pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="container-orion">
        {/* Top 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand & Institutional Identity (5 Columns) */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link
                href="/"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
                aria-label="Orion Homepage"
              >
                <OrionLogo variant="full-dark" height={24} />
              </Link>
              <span className="font-display font-semibold text-sm leading-none text-[rgba(248,249,250,0.88)] border-l border-[rgba(248,249,250,0.2)] pl-4 py-0.5">
                Spark something bigger.
              </span>
            </div>

            <p className="text-sm text-[rgba(248,249,250,0.74)] leading-relaxed max-w-md">
              {ORION_ORG.shortBoilerplate}
            </p>

            {/* Legal Entity, Location & Direct Email */}
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[rgba(248,249,250,0.78)]">
              <span className="font-semibold text-[#F8F9FA]">
                Orion Fiatalok Informális Csoportja
              </span>
              <span
                aria-hidden="true"
                className="h-3 w-px bg-[rgba(248,249,250,0.22)] hidden sm:inline-block"
              />
              <span>Debrecen, Hungary</span>
              <span
                aria-hidden="true"
                className="h-3 w-px bg-[rgba(248,249,250,0.22)]"
              />
              <a
                href="mailto:zeid@orionyouth.eu"
                className="underline underline-offset-2 hover:text-[#F8F9FA] transition-colors"
              >
                zeid@orionyouth.eu
              </a>
            </div>
          </div>

          {/* Navigation Columns (7 Columns split cleanly into 3 groups) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 lg:pl-6">
            {/* Mobilities */}
            <div className="space-y-2">
              <div className="text-xs font-display font-semibold text-[rgba(248,249,250,0.52)]">
                Mobilities
              </div>
              <ul className="space-y-1.5 list-none p-0 m-0">
                <li>
                  <Link
                    href="/projects"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    Projects &amp; Open Calls
                  </Link>
                </li>
                <li>
                  <Link
                    href="/open-calls/the-financial-blueprint/infopack"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    The Financial Blueprint
                  </Link>
                </li>
              </ul>
            </div>

            {/* Organization */}
            <div className="space-y-2">
              <div className="text-xs font-display font-semibold text-[rgba(248,249,250,0.52)]">
                Organization
              </div>
              <ul className="space-y-1.5 list-none p-0 m-0">
                <li>
                  <Link
                    href="/about"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    About Orion
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    Contact &amp; FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="col-span-2 sm:col-span-1 space-y-2">
              <div className="text-xs font-display font-semibold text-[rgba(248,249,250,0.52)]">
                Legal
              </div>
              <ul className="space-y-1.5 list-none p-0 m-0">
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-[rgba(248,249,250,0.82)] hover:text-[#F8F9FA] transition-colors"
                  >
                    Privacy &amp; Data Protection
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Compact Bottom Baseline: Copyright & Linked Co-funded by the EU Emblem */}
        <div className="mt-7 pt-5 border-t border-[rgba(248,249,250,0.10)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[rgba(248,249,250,0.56)] tabular-nums">
            © 2026 Orion Fiatalok Informális Csoportja. All rights reserved.
          </div>

          <Link
            href="/terms#eu-funding"
            aria-label="Co-funded by the European Union, read funding disclaimer and terms and conditions"
            className="inline-flex items-center self-start sm:self-auto opacity-95 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B132B]"
          >
            <Image
              src="/eu-cofunded-white.png"
              alt="Co-funded by the European Union"
              width={300}
              height={48}
              className="h-8 sm:h-9 w-auto"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
