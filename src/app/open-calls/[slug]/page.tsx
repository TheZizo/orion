import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Download, MapPin, ArrowRight } from 'lucide-react';
import {
  SEED_OPEN_CALLS,
  ORION_ORG,
  getOpenCallBySlug,
  formatDateRange,
} from '@/lib/orionData';
import { isSafeHttpsUrl } from '@/lib/storage';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { HybridApplicationFunnel } from '@/components/open-calls/HybridApplicationFunnel';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SEED_OPEN_CALLS.filter(
    (call) => call.slug !== 'the-financial-blueprint'
  ).map((call) => ({
    slug: call.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const call = getOpenCallBySlug(slug);

  if (!call) {
    return {
      title: 'Call Not Found',
      description: 'The requested open call trajectory could not be found.',
    };
  }

  const pageTitle =
    call.status === 'Closed'
      ? `${call.title.replace(' — Erasmus+ Youth Exchange (Completed Cohort)', '')} — Closed Call Archive`
      : `Apply: ${call.title.replace(' — Erasmus+ Youth Exchange', '')} (${call.country})`;

  return {
    title: pageTitle,
    description: call.summary,
    ...(call.status === 'Closed'
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    alternates: {
      canonical: `/open-calls/${call.slug}`,
    },
    openGraph: {
      title: `${pageTitle} — Orion`,
      description: call.summary,
      url: `/open-calls/${call.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} — Orion`,
      description: call.summary,
    },
  };
}

export default async function OpenCallDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === 'the-financial-blueprint') {
    redirect('/open-calls/the-financial-blueprint/infopack');
  }

  const call = getOpenCallBySlug(slug);

  if (!call) {
    notFound();
  }

  const datesFormatted = formatDateRange(call.startDate, call.endDate);
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.orionyouth.eu'
  ).replace(/\/$/, '');
  const cleanVenueName =
    call.venue && !call.venue.includes('TBA')
      ? call.venue
      : `${call.country} (Exact venue TBA)`;

  const educationEventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationEvent',
    name: call.title,
    description: call.summary,
    startDate: call.startDate,
    endDate: call.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: call.slug.includes('reforest')
      ? `${siteUrl}/images/projects/reforest-2.jpg`
      : `${siteUrl}/opengraph-image`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
      availability:
        call.status === 'Closed'
          ? 'https://schema.org/SoldOut'
          : 'https://schema.org/PreOrder',
      url: `${siteUrl}/open-calls/${call.slug}`,
    },
    location: {
      '@type': 'Place',
      name: cleanVenueName,
      address: {
        '@type': 'PostalAddress',
        ...(call.city && !call.city.includes('TBA')
          ? { addressLocality: call.city }
          : {}),
        addressCountry: call.country,
      },
    },
    organizer: {
      '@type': 'Organization',
      name: ORION_ORG.legalName,
      url: siteUrl,
    },
  };

  const headerAside = (
    <aside
      aria-label="Key details"
      className="bg-[#111D3B]/65 backdrop-blur-md border border-white/15 p-5"
    >
      <dl className="space-y-3 type-caption text-[rgba(248,249,250,0.85)]">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[rgba(248,249,250,0.65)]">Status</dt>
          <dd><StatusBadge status={call.status} tone="dark" /></dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[rgba(248,249,250,0.65)]">When</dt>
          <dd className="tabular-nums font-medium text-[#F8F9FA] text-right">{datesFormatted}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[rgba(248,249,250,0.65)]">Where</dt>
          <dd className="font-medium text-[#F8F9FA] text-right">
            <span>{call.city}, {call.country}</span>
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[rgba(248,249,250,0.65)]">Deadline</dt>
          <dd className="tabular-nums font-medium text-[#F8F9FA] text-right">{call.applicationDeadline}</dd>
        </div>
      </dl>
    </aside>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(educationEventJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {/* Page Header on Midnight Navy with Deterministic Stardust & Elliptical Orbit */}
      <PageHeader
        className="!border-b-0"
        breadcrumb={[
          { label: 'Open calls', href: '/open-calls' },
          { label: call.title },
        ]}
        eyebrow={call.actionType}
        title={call.title}
        lead={call.summary}
        aside={headerAside}
      />
      <MotionTrailDivider from="navy" to="offwhite" height={56} />

      {/* Main Content on Off-White Canvas */}
      <Section tone="light" spacing="lg">
        <Container>
          <div className="grid-orion">
            {/* Left 8 Columns: Narrative, Timeline & Logistics */}
            <div className="col-span-12 lg:col-span-8 space-y-12">
              {call.status === 'Closed' && (
                <div className="border-l-2 border-[#E35619] bg-white border-y border-r border-[rgba(11,19,43,0.12)] p-4 sm:p-5">
                  <Link
                    href={call.slug.includes('reforest') ? '/projects/reforest' : '/projects'}
                    className="text-sm font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B] focus-visible:ring-offset-2"
                  >
                    This cohort has returned home. Explore the ReForest impact story and photo gallery
                  </Link>
                </div>
              )}

              {/* Emotional Payoff */}
              <div className="space-y-4">
                <p className="type-body-lg text-[#0B132B] font-medium leading-relaxed">
                  {call.emotionalPayoff}
                </p>
              </div>

              {/* A day in the exchange (Borderless Ember Phase Rail) */}
              <div className="space-y-6 pt-6 border-t border-[rgba(11,19,43,0.10)]">
                <div>
                  <h2 className="type-h2 text-[#0B132B] font-bold">
                    A day in the exchange
                  </h2>
                  <p className="type-caption text-[#0B132B]/70 mt-1">
                    Non-formal learning schedule balancing immersive workshops, group reflection, and intercultural connection.
                  </p>
                </div>

                <ol className="divide-y divide-[rgba(11,19,43,0.10)] border-t border-b border-[rgba(11,19,43,0.10)] my-6 list-none">
                  {call.dailyExperience.map((item, idx) => (
                    <li key={idx} className="py-5 flex items-baseline gap-5">
                      <span
                        className="text-sm font-bold text-[#E35619] tabular-nums shrink-0"
                        aria-hidden="true"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <h3 className="type-h3 text-[#0B132B] font-semibold text-lg">
                          {item.label}
                        </h3>
                        <p className="type-body text-[#0B132B]/80">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Venue */}
              <div className="space-y-4 pt-6 border-t border-[rgba(11,19,43,0.10)]">
                <h2 className="type-h2 text-[#0B132B] font-bold">
                  Venue
                </h2>

                <div className="border-t border-[rgba(11,19,43,0.12)] pt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 type-body font-semibold text-[#0B132B]">
                      <MapPin className="w-5 h-5 text-[#E35619]" aria-hidden="true" />
                      <span>{call.city}, {call.country}</span>
                    </div>
                  </div>

                  <p className="type-body text-[#0B132B]/80">
                    <strong className="text-[#0B132B] font-medium">Venue:</strong>{' '}
                    {call.venue && !call.venue.includes('TBA')
                      ? call.venue
                      : `${call.country} (exact host centre details shared in the official Infopack)`}
                  </p>
                  <p className="type-caption text-[#0B132B]/70">
                    Host accommodation, full board (3 meals per day + coffee breaks), and workshop facilities are 100% funded by Erasmus+.
                  </p>
                </div>
              </div>

              {/* Travel Reimbursement Policy (Distance Band Table Removed per Item 21) */}
              <div className="space-y-4 pt-6 border-t border-[rgba(11,19,43,0.10)]">
                <div>
                  <h2 className="type-h2 text-[#0B132B] font-bold">
                    Travel reimbursement
                  </h2>
                  <p className="type-body text-[#0B132B]/80 mt-1 leading-relaxed">
                    Roundtrip travel costs are reimbursed up to the official Erasmus+ standard limits upon submission of valid travel tickets, boarding passes, and receipts.
                  </p>
                </div>

                {call.reimbursementNotes && (
                  <p className="type-caption text-[#0B132B]/75 italic border-l-2 border-[#0B132B]/20 pl-4 py-1">
                    {call.reimbursementNotes}
                  </p>
                )}
              </div>

              {/* Who Can Apply */}
              <div className="space-y-4 pt-6 border-t border-[rgba(11,19,43,0.10)]">
                <h2 className="type-h2 text-[#0B132B] font-bold">
                  Who can apply
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-2">
                  <div className="border-t border-[rgba(11,19,43,0.12)] pt-4">
                    <span className="block text-xs text-[#0B132B]/60 font-medium">
                      Age eligibility
                    </span>
                    <span className="type-h3 text-[#0B132B] font-bold tabular-nums mt-1 block">
                      {call.ageRange}
                    </span>
                  </div>

                  <div className="border-t border-[rgba(11,19,43,0.12)] pt-4">
                    <span className="block text-xs text-[#0B132B]/60 font-medium">
                      Cohort per partner
                    </span>
                    <span className="type-body font-bold text-[#0B132B] tabular-nums mt-1 block">
                      {call.participantsPerCountry}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="type-caption font-semibold text-[#0B132B]">
                    Eligibility checklist:
                  </h3>
                  <ul className="space-y-2 list-disc pl-5">
                    {call.eligibility.map((item, idx) => (
                      <li key={idx} className="type-body text-[#0B132B]/85">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Partner Organisations & Themes */}
              <div className="space-y-6 pt-6 border-t border-[rgba(11,19,43,0.10)]">
                <div className="space-y-2">
                  <h3 className="type-caption font-semibold text-[#0B132B]">
                    Partner organisations:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {call.partnerOrgs.map((org, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 border border-[rgba(11,19,43,0.14)] bg-white text-xs text-[#0B132B]"
                      >
                        {org}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="type-caption font-semibold text-[#0B132B]">
                    Thematic focus:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {call.themes.map((theme, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 border border-[rgba(11,19,43,0.14)] bg-white text-xs text-[#0B132B]/80"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Infopack Access Block */}
              <div className="pt-6 border-t border-[rgba(11,19,43,0.10)]">
                {isSafeHttpsUrl(call.infopackUrl) ? (
                  <a
                    href={call.infopackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-none px-5 py-2.5 text-sm md:text-base font-semibold tracking-tight border border-[rgba(11,19,43,0.18)] text-[#0B132B] hover:bg-[rgba(11,19,43,0.05)] hover:border-[rgba(11,19,43,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B] focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer select-none w-full sm:w-auto"
                  >
                    <span>
                      {call.slug.includes('reforest')
                        ? 'View official ReForest page & infopack ↗'
                        : 'View official project page & infopack ↗'}
                    </span>
                  </a>
                ) : call.infopackUrl && call.infopackUrl.startsWith('/') && call.infopackUrl.endsWith('.pdf') ? (
                  <a
                    href={call.infopackUrl}
                    download
                    className="inline-flex items-center justify-center rounded-none px-5 py-2.5 text-sm md:text-base font-semibold tracking-tight border border-[rgba(11,19,43,0.18)] text-[#0B132B] hover:bg-[rgba(11,19,43,0.05)] hover:border-[rgba(11,19,43,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B] focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer select-none w-full sm:w-auto"
                  >
                    <Download className="w-4 h-4 mr-2" aria-hidden="true" />
                    <span>Download Infopack PDF</span>
                  </a>
                ) : call.infopackUrl && call.infopackUrl.startsWith('/') ? (
                  <Link
                    href={call.infopackUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-none px-5 py-2.5 text-sm md:text-base font-semibold tracking-tight bg-[#0B132B] text-[#F8F9FA] hover:bg-[#111D3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E35619] focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer select-none w-full sm:w-auto"
                  >
                    <span>Read the official Infopack</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 border border-[rgba(11,19,43,0.14)] bg-white text-xs font-semibold text-[rgba(11,19,43,0.7)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E35619]" aria-hidden="true" />
                    <span>Infopack coming soon</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right 4 Columns: Sticky Observatory Dock */}
            <aside className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-[#0B132B] text-[#F8F9FA] border-t-2 border-t-[#E35619] p-6 space-y-5 lg:sticky lg:top-24">
                <h3 className="type-h3 text-base font-semibold text-[#F8F9FA]">
                  Trajectory details
                </h3>

                <dl className="space-y-3 type-caption text-[rgba(248,249,250,0.85)]">
                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
                    <dt className="text-[rgba(248,249,250,0.65)]">Status</dt>
                    <dd><StatusBadge status={call.status} tone="dark" /></dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
                    <dt className="text-[rgba(248,249,250,0.65)]">Type</dt>
                    <dd className="font-semibold text-[#F8F9FA] text-right">{call.actionType}</dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
                    <dt className="text-[rgba(248,249,250,0.65)]">Destination</dt>
                    <dd className="font-semibold text-[#F8F9FA] text-right">{call.city}, {call.country}</dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
                    <dt className="text-[rgba(248,249,250,0.65)]">Cohort size</dt>
                    <dd className="font-medium text-[#F8F9FA] tabular-nums text-right">{call.participantsPerCountry}</dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
                    <dt className="text-[rgba(248,249,250,0.65)]">Application</dt>
                    <dd className="font-medium text-[#F8F9FA] text-right">
                      {call.status === 'Opening soon'
                        ? 'Opening soon'
                        : call.applicationMode === 'internal'
                          ? 'Network portal'
                          : 'Partner portal'}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-white/10">
                    <dt className="text-[rgba(248,249,250,0.65)]">Deadline</dt>
                    <dd className="font-semibold text-[#F8F9FA] tabular-nums text-right">{call.applicationDeadline}</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  {call.status === 'Closed' ? (
                    <Link
                      href="/open-calls"
                      className="block w-full py-2.5 px-4 text-center text-xs font-bold bg-[#E35619] text-[#0B132B] hover:bg-[#eb6124] active:bg-[#c9460e] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]"
                    >
                      Browse active open calls
                    </Link>
                  ) : (
                    <a
                      href="#apply"
                      className="block w-full py-2.5 px-4 text-center text-xs font-bold bg-[#E35619] text-[#0B132B] hover:bg-[#eb6124] active:bg-[#c9460e] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]"
                    >
                      {call.status === 'Opening soon'
                        ? 'Register early interest'
                        : 'Jump to application'}
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>

          {/* Dedicated Application Funnel Section */}
          <div id="apply" className="mt-16 pt-10 border-t border-[rgba(11,19,43,0.14)]">
            <HybridApplicationFunnel call={call} />
          </div>
        </Container>
      </Section>
    </>
  );
}
