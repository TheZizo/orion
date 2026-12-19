import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Mail, ArrowRight } from 'lucide-react';
import { ORION_ORG } from '@/lib/orionData';
import {
  COUNTRY_TRAVEL_DATA,
  VENUE_PHOTO_SLOTS,
  VenuePhotoSlot,
} from '@/lib/financialBlueprintInfopack';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SparkleStar } from '@/components/motifs/SparkleStar';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { CopyInfopackLinkButton } from '@/components/infopack/CopyInfopackLinkButton';
import { InfopackToc, TocSectionItem } from '@/components/infopack/InfopackToc';
import { EurobarometerChart } from '@/components/infopack/EurobarometerChart';
import { ExchangeMomentsDeck } from '@/components/infopack/ExchangeMomentsDeck';
import { BlueprintCurriculumExplorer } from '@/components/infopack/BlueprintCurriculumExplorer';
import { ProgrammeFlightPlan } from '@/components/infopack/ProgrammeFlightPlan';
import { VenuePhotoShowcase } from '@/components/infopack/VenuePhotoShowcase';
import {
  EligibilitySelfCheck,
  EligibilityCriterion,
} from '@/components/infopack/EligibilitySelfCheck';
import { CountryTravelSelector } from '@/components/infopack/CountryTravelSelector';

const APPLY_URL = 'https://coyotenetwork.eu/projects/financial-blueprint/apply';
const GRANT_NUMBER = '2026-1-HU01-KA152-YOU-000399636';
const DEADLINE_LABEL = '4 March 2027';

export const metadata: Metadata = {
  title: 'The Financial Blueprint Infopack',
  description:
    'Official infopack for The Financial Blueprint Erasmus+ Youth Exchange (18 to 28 March 2027, Bodrogkeresztúr, Hungary). Programme, eligibility, travel reimbursement, venue, and application details.',
  alternates: {
    canonical: '/open-calls/the-financial-blueprint/infopack',
  },
  openGraph: {
    title: 'The Financial Blueprint Infopack | Orion',
    description:
      'Erasmus+ Youth Exchange in Bodrogkeresztúr, Hungary (18 to 28 March 2027). Full participant infopack, travel limits, venue details, and application portal.',
    url: '/open-calls/the-financial-blueprint/infopack',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Financial Blueprint Infopack | Orion',
    description:
      'Erasmus+ Youth Exchange in Bodrogkeresztúr, Hungary (18 to 28 March 2027). Apply by 4 March 2027.',
  },
};

const TOC_SECTIONS: TocSectionItem[] = [
  { id: 'story', label: 'Story' },
  { id: 'curriculum', label: 'What you learn' },
  { id: 'programme', label: 'Programme' },
  { id: 'eligibility', label: 'Who can apply' },
  { id: 'travel', label: 'Travel & deposit' },
  { id: 'venue', label: 'Venue & packing' },
  { id: 'partners', label: 'Partners & contact' },
];

const ELIGIBILITY_CRITERIA: EligibilityCriterion[] = [
  {
    id: 'age',
    label: 'Aged 18 to 26',
    shortLabel: 'Age 18 to 26',
    missingHeadline: 'Age limit is 18 to 26 for this cohort',
    missingGuidance:
      'Erasmus+ Youth Exchange rules set the participant age range at 18 to 26 for this project. If you are outside this range, keep an eye on our other open calls or contact us about future mobilities.',
    canSolveBeforeTravel: false,
  },
  {
    id: 'residence',
    label: 'Living in Hungary, Romania, Spain or the Czech Republic',
    shortLabel: 'Country of residence',
    missingHeadline: 'You need to live in one of the four partner countries',
    missingGuidance:
      'Places are allocated for residents of Hungary, Romania, Spain, and the Czech Republic. Citizenship is not required, only living in one of these four countries.',
    canSolveBeforeTravel: false,
  },
  {
    id: 'interest',
    label: 'Interested in money, economics or entrepreneurship',
    shortLabel: 'Interest in the topic',
    missingHeadline: 'No prior finance experience is required',
    missingGuidance:
      'You do not need to study economics or be good with numbers already. Simple curiosity about everyday money choices is more than enough.',
    canSolveBeforeTravel: true,
  },
  {
    id: 'attendance',
    label: 'Able to be present for the whole programme, including travel days',
    shortLabel: 'Full attendance (18 to 28 March 2027)',
    detail: '18 March 2027 (arrival) to 28 March 2027 (departure)',
    missingHeadline: 'Full attendance is required by Erasmus+ rules',
    missingGuidance:
      'Participants need to attend the entire exchange from 18 March (arrival) to 28 March 2027 (departure), as partial attendance is not allowed under Erasmus+ funding rules.',
    canSolveBeforeTravel: false,
  },
  {
    id: 'prep-share',
    label:
      'Ready to join the online preparation meetings and to share the results in your community afterwards',
    shortLabel: 'Online prep and local sharing',
    missingHeadline: 'Preparation and sharing are lightweight and supported',
    missingGuidance:
      'The online prep meetings are short calls with your national group and host team so you feel ready before travelling. Sharing afterwards can be as simple as passing our money tips booklet to friends, classmates, or a local group.',
    canSolveBeforeTravel: true,
  },
  {
    id: 'insurance',
    label:
      'Arranging mandatory travel insurance for 18–28 March 2027',
    detail:
      'Covering medical emergencies, accidents and repatriation (bring your EHIC too if you have one, but it does not replace travel insurance)',
    shortLabel: 'Travel insurance (mandatory)',
    missingHeadline: 'Travel insurance (mandatory)',
    missingGuidance:
      'Arrange your own travel insurance for 18–28 March 2027, covering medical emergencies, accidents and repatriation. Bring your EHIC too if you have one, but it does not replace travel insurance.',
    canSolveBeforeTravel: true,
  },
];

const PACKING_GROUPS = [
  {
    group: 'Documents & money',
    items: [
      'ID card or passport',
      'Travel insurance policy (mandatory) and your European Health Insurance Card (EHIC) if you have one',
      'Some Hungarian forints (HUF) or a bank card for small personal purchases',
    ],
  },
  {
    group: 'Clothing & stay',
    items: [
      'Warm clothes for March (it can be cold) and comfortable shoes for outdoor activities',
      'A towel (bed linen is provided)',
      'A reusable water bottle or cup',
    ],
  },
  {
    group: 'Personal & culture',
    items: [
      'Food, drinks and anything else that shows off your country for the intercultural night',
      'Your own medication, if you need any',
    ],
  },
];

const TEAM_NAMES = ['Zeid', 'Roberta', 'Jázmin', 'Jordan', 'Ismail'];

const HERO_STARS = [
  { x: 10, y: 20, r: 1.1, o: 0.32 },
  { x: 24, y: 74, r: 0.9, o: 0.25 },
  { x: 42, y: 18, r: 1.0, o: 0.36 },
  { x: 58, y: 66, r: 1.2, o: 0.3 },
  { x: 74, y: 24, r: 1.3, o: 0.42 },
  { x: 88, y: 58, r: 1.0, o: 0.34 },
  { x: 94, y: 22, r: 1.1, o: 0.38 },
];

const PHOTO_EXTENSIONS = ['.jpg', '.jpeg', '.webp', '.png'] as const;

function resolveVenuePhotos(): VenuePhotoSlot[] {
  const publicDir = path.join(process.cwd(), 'public');
  return VENUE_PHOTO_SLOTS.map((slot) => {
    const baseWithoutExt = slot.src.replace(/\.[^/.]+$/, '');
    for (const ext of PHOTO_EXTENSIONS) {
      const candidateSrc = `${baseWithoutExt}${ext}`;
      const diskPath = path.join(publicDir, candidateSrc.replace(/^\//, ''));
      if (fs.existsSync(diskPath)) {
        return { ...slot, src: candidateSrc, hasFile: true };
      }
    }
    return { ...slot, hasFile: false };
  });
}

export default function FinancialBlueprintInfopackPage() {
  const venuePhotos = resolveVenuePhotos();
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.orionyouth.eu'
  ).replace(/\/$/, '');

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Open calls', item: `${siteUrl}/open-calls` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'The Financial Blueprint',
        item: `${siteUrl}/open-calls/the-financial-blueprint`,
      },
      { '@type': 'ListItem', position: 3, name: 'Infopack' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. Bespoke Financial Blueprint Editorial Masthead on Midnight Navy */}
      <section className="relative bg-[#0B132B] text-[#F8F9FA] overflow-hidden pt-14 pb-16 md:pt-20 md:pb-20">
        {/* Subtle Architectural Blueprint Drafting Grid + Celestial Arc */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden select-none"
          aria-hidden="true"
        >
          <svg
            className="absolute inset-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="blueprint-draft-grid"
                width="64"
                height="64"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 64 0 L 0 0 0 64"
                  fill="none"
                  stroke="rgba(248,249,250,0.038)"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="blueprint-hero-fade" cx="68%" cy="46%" r="62%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="60%" stopColor="white" stopOpacity="0.45" />
                <stop offset="100%" stopColor="black" stopOpacity="0" />
              </radialGradient>
              <mask id="blueprint-hero-mask">
                <rect width="100%" height="100%" fill="url(#blueprint-hero-fade)" />
              </mask>
            </defs>

            <rect
              width="100%"
              height="100%"
              fill="url(#blueprint-draft-grid)"
              mask="url(#blueprint-hero-mask)"
            />

            {/* Precision compass arc sweeping across right sky */}
            <g mask="url(#blueprint-hero-mask)" fill="none">
              <ellipse
                cx="86%"
                cy="48%"
                rx="380"
                ry="220"
                stroke="rgba(248,249,250,0.10)"
                strokeWidth="1"
              />
              <ellipse
                cx="86%"
                cy="48%"
                rx="280"
                ry="160"
                stroke="rgba(227,86,25,0.22)"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
            </g>

            {HERO_STARS.map((s, idx) => (
              <circle
                key={idx}
                cx={`${s.x}%`}
                cy={`${s.y}%`}
                r={s.r}
                fill="#F8F9FA"
                opacity={s.o}
              />
            ))}
          </svg>

          <div className="absolute right-[14%] top-[28%] opacity-85 hidden lg:block">
            <SparkleStar size={12} color="#E35619" />
          </div>
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left 7 cols: Title, Context & Drafting Coordinates */}
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-[rgba(248,249,250,0.68)] list-none p-0 m-0">
                  <li>
                    <Link
                      href="/projects"
                      className="hover:text-[#F8F9FA] underline-offset-4 hover:underline transition-colors"
                    >
                      Projects
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-[rgba(248,249,250,0.32)]">
                    /
                  </li>
                  <li
                    aria-current="page"
                    className="text-[#F8F9FA] font-medium"
                  >
                    The Financial Blueprint
                  </li>
                </ol>
              </nav>

              <Eyebrow tone="dark">Erasmus+ Youth Exchange Infopack</Eyebrow>

              <h1 className="type-display text-[#F8F9FA] tracking-tight">
                The Financial Blueprint
              </h1>

              <p className="type-body-lg text-[rgba(248,249,250,0.82)] max-w-[58ch] leading-relaxed">
                Ten days of practical money skills, simulations, and international community in Bodrogkeresztúr, Hungary (Tokaj wine region).
              </p>

              {/* Funding Summary Line */}
              <p className="pt-3 border-t border-white/12 text-xs text-[rgba(248,249,250,0.74)]">
                Funded by Erasmus+ (accommodation, meals, workshops and travel up to country limits)
              </p>
            </div>

            {/* Right 5 cols: Borderless Dossier Ledger & Primary Actions */}
            <aside
              aria-label="Infopack quick facts"
              className="lg:col-span-5 space-y-6"
            >
              <dl className="divide-y divide-white/12 border-y border-white/12 text-sm text-[rgba(248,249,250,0.86)]">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[rgba(248,249,250,0.62)]">Status</dt>
                  <dd>
                    <StatusBadge status="Open" tone="dark" />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[rgba(248,249,250,0.62)]">Dates</dt>
                  <dd className="tabular-nums font-semibold text-[#F8F9FA] text-right">
                    18 to 28 March 2027
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[rgba(248,249,250,0.62)]">Location</dt>
                  <dd className="font-medium text-[#F8F9FA] text-right">
                    Bodrogkeresztúr, Hungary
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[rgba(248,249,250,0.62)]">Cohort</dt>
                  <dd className="tabular-nums font-medium text-[#F8F9FA] text-right">
                    40 people across 4 countries
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[rgba(248,249,250,0.62)]">Apply by</dt>
                  <dd className="tabular-nums font-bold text-[#F8F9FA] text-right">
                    {DEADLINE_LABEL}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3 print:hidden">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={APPLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-sm py-3.5 px-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]"
                  >
                    <span>Apply on Coyote Network</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>

                  <CopyInfopackLinkButton
                    tone="dark"
                    size="md"
                    label="Copy link"
                    className="sm:w-auto"
                  />
                </div>
                <p className="text-xs text-[rgba(248,249,250,0.68)] leading-relaxed m-0">
                  Applications open on{' '}
                  <span className="text-[rgba(248,249,250,0.9)] font-medium">
                    Coyote Network
                  </span>
                  , our shared European partner portal where you submit your form and track every step of your exchange.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <MotionTrailDivider from="navy" to="offwhite" height={56} />

      {/* Full-Width Sticky Chapter Ribbon */}
      <InfopackToc sections={TOC_SECTIONS} applyUrl={APPLY_URL} />

      {/* 2. The Story & Animated 2023 Eurobarometer Data Sculpture (Daylight Canvas) */}
      <Section tone="light" spacing="lg" id="story" className="scroll-mt-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 6 cols: Two Short, Airy Editorial Paragraphs */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="type-h1 text-[#0B132B]">
                Why we built this exchange
              </h2>
              <p className="type-body-lg text-[#0B132B] leading-relaxed">
                Money is part of almost every decision we make, from groceries and coffee with friends to rent, bills and saving for the future. Yet many young people finish school without ever learning how to make a budget, read a bank offer or understand what inflation does to their savings.
              </p>
              <p className="type-body text-[#0B132B]/85 leading-relaxed">
                The moment they move out or start university, they face these choices alone for the first time. The Financial Blueprint brings together young people from four of the lowest-scoring countries in Europe to change that, through hands-on workshops, simulations and a supportive international group where everyone learns together.
              </p>
            </div>

            {/* Right 6 cols: Interactive Scroll-Animated Eurobarometer Data Sculpture */}
            <div className="lg:col-span-6">
              <EurobarometerChart />
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Full-Bleed Warm White Editorial Spread: More Than a Project + Interactive Constellation */}
      <section className="w-full bg-white text-[#0B132B] py-16 md:py-24 border-t border-[rgba(11,19,43,0.10)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-display font-semibold text-[#0B132B]/60">
                More than a project
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] leading-tight tracking-tight">
                For ten days you will live, eat, learn and laugh with about 40 people.
              </p>
              <p className="type-body-lg text-[#0B132B]/88 leading-relaxed">
                The money skills are why we are getting together, but they are not the only thing you will take home. The groups travel from four partner countries, but the people in them often come from all over the world: local students, international students, people who moved for work or for love. You will share rooms, swap stories over dinner, try dishes you have never heard of at the intercultural night, and stay up later than planned talking with someone you met three days earlier.
              </p>
              <p className="type-body-lg text-[#0B132B] font-medium leading-relaxed border-l-2 border-[#E35619] pl-5">
                Youth exchanges are where many of us made friends we still visit, found the courage to speak up in a group, and saw our own country through someone else’s eyes for the first time. You do not need to be outgoing or experienced. Come curious and open, and the group will do the rest.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ExchangeMomentsDeck />
            </div>
          </div>
        </Container>
      </section>

      {/* Seamless Transition from White into Midnight Navy Observatory */}
      <MotionTrailDivider from="white" to="navy" height={56} />

      {/* 4. Midnight Navy Observatory: Objectives, Interactive Curriculum & Activities */}
      <Section
        tone="dark"
        spacing="lg"
        id="curriculum"
        className="scroll-mt-28 relative overflow-hidden"
      >
        {/* Subtle Deterministic Star-Dust Field */}
        <svg
          viewBox="0 0 1280 440"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          {[
            { cx: 120, cy: 52, r: 1.2, o: 0.28 },
            { cx: 360, cy: 96, r: 1.4, o: 0.22 },
            { cx: 640, cy: 40, r: 1.1, o: 0.34 },
            { cx: 920, cy: 82, r: 1.3, o: 0.24 },
            { cx: 1180, cy: 58, r: 1.2, o: 0.32 },
            { cx: 240, cy: 360, r: 1.3, o: 0.2 },
            { cx: 820, cy: 380, r: 1.2, o: 0.3 },
            { cx: 1120, cy: 320, r: 1.5, o: 0.36 },
          ].map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#F8F9FA"
              opacity={star.o}
            />
          ))}
        </svg>

        <Container className="relative z-10">
          <BlueprintCurriculumExplorer />
        </Container>
      </Section>

      <MotionTrailDivider from="navy" to="offwhite" height={56} />

      {/* 5. When, Where, Who + Horizontal 3-Act Programme Flow (Daylight Canvas) */}
      <Section
        tone="light"
        spacing="lg"
        id="programme"
        className="scroll-mt-28"
      >
        <Container>
          <div className="space-y-20">
            {/* Monumental Borderless Facts Strip */}
            <div className="space-y-8">
              <h2 className="type-h2 text-[#0B132B]">When, where and who</h2>
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[rgba(11,19,43,0.14)] pt-8">
                <div className="space-y-2">
                  <dt className="text-xs font-semibold text-[#E35619]">When</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] tabular-nums leading-tight">
                    18 to 28 March 2027
                  </dd>
                  <dd className="type-caption text-[#0B132B]/72">
                    18 March arrival and 28 March departure.
                  </dd>
                </div>

                <div className="space-y-2">
                  <dt className="text-xs font-semibold text-[#E35619]">Where</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] leading-tight">
                    Bodrogkeresztúr, Hungary
                  </dd>
                  <dd className="type-caption text-[#0B132B]/72">
                    Betlehem Evangélikus Pihenőház in the Tokaj wine region.
                  </dd>
                </div>

                <div className="space-y-2">
                  <dt className="text-xs font-semibold text-[#E35619]">Who</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] tabular-nums leading-tight">
                    40 people, ages 18–26
                  </dd>
                  <dd className="type-caption text-[#0B132B]/72 tabular-nums">
                    Hungary, Romania, Spain and the Czech Republic: 8 participants (aged 18–26) + 2 group leaders each.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive 10-Day Programme Flight Plan */}
            <div className="pt-14 border-t border-[rgba(11,19,43,0.12)]">
              <ProgrammeFlightPlan />
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. Crisp Paper Spread: Interactive Eligibility Self-Check & 50% Inclusion */}
      <section
        id="eligibility"
        className="scroll-mt-28 w-full bg-white text-[#0B132B] py-16 md:py-24 border-t border-[rgba(11,19,43,0.10)]"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="type-h1 text-[#0B132B]">Who can apply</h2>
              <EligibilitySelfCheck
                criteria={ELIGIBILITY_CRITERIA}
                applyUrl={APPLY_URL}
              />
            </div>

            {/* Right 5 cols: Monumental 50% Fewer Opportunities Feature + 40-Star Matrix */}
            <div className="lg:col-span-5 bg-[#0B132B] text-[#F8F9FA] p-8 md:p-10 space-y-6 border-t-2 border-t-[#E35619]">
              <div className="flex items-end justify-between gap-4">
                <div className="font-display text-6xl sm:text-7xl font-bold text-[#E35619] tabular-nums leading-none">
                  50%
                </div>
                <span className="text-xs font-display text-[rgba(248,249,250,0.68)] tabular-nums text-right">
                  Half of every national group
                </span>
              </div>

              {/* 40-Star Cohort Inclusion Matrix (4 countries x 10 places, 5 Ember + 5 Off-White each) */}
              <div
                aria-label="Visual showing 50 percent inclusion priority across all four national delegations of ten people"
                className="space-y-2 py-4 border-y border-white/12"
              >
                {['HU', 'RO', 'ES', 'CZ'].map((code) => (
                  <div key={code} className="flex items-center gap-3">
                    <span className="w-6 text-[11px] font-display font-semibold text-[rgba(248,249,250,0.62)] tabular-nums">
                      {code}
                    </span>
                    <div className="flex items-center justify-between flex-1 gap-1">
                      {Array.from({ length: 10 }, (_, idx) => (
                        <SparkleStar
                          key={idx}
                          size={12}
                          color={idx < 5 ? '#E35619' : 'rgba(248,249,250,0.34)'}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 text-[11px] text-[rgba(248,249,250,0.62)]">
                  <span className="inline-flex items-center gap-1.5">
                    <SparkleStar size={10} color="#E35619" />
                    <span>Priority for fewer opportunities</span>
                  </span>
                  <span className="tabular-nums">40 total</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="type-h3 text-[#F8F9FA]">
                  Participants with fewer opportunities
                </h3>
                <p className="type-body text-[rgba(248,249,250,0.86)] leading-relaxed">
                  We want everyone to have the chance to take part, whatever their background. Half of each national group will be young people facing social, economic, geographical or educational barriers that make international opportunities harder to reach. If this describes you, you will be given priority in the selection.
                </p>
              </div>
              <p className="pt-4 border-t border-white/12 text-xs text-[rgba(248,249,250,0.72)] leading-relaxed">
                Selection is based on motivation, interest in the topic, gender balance and equal opportunities.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Daylight Canvas: Travel, Reimbursement & Support */}
      <Section
        tone="light"
        spacing="lg"
        id="travel"
        borderTop
        className="scroll-mt-28"
      >
        <Container>
          <div className="space-y-12">
            <div className="max-w-3xl space-y-4">
              <h2 className="type-h1 text-[#0B132B]">
                Travel, reimbursement and deposit
              </h2>
              <p className="type-body-lg text-[#0B132B]/85 leading-relaxed">
                Participants arrange their own travel to Tokaj. Once you are selected, we will help you choose the best route from your city, guide you every step of the way, and give you access to the Coyote Network Portal to keep track of everything. Your travel costs are paid back after the project is completed, up to the limit for your country.
              </p>
            </div>

            <CountryTravelSelector />
          </div>
        </Container>
      </Section>

      {/* 8. Crisp Paper Spread: Venue, Accommodation & Packing Guide */}
      <section
        id="venue"
        className="scroll-mt-28 w-full bg-white text-[#0B132B] py-16 md:py-24 border-t border-[rgba(11,19,43,0.10)]"
      >
        <Container>
          <div className="space-y-20">
            {/* Top: Venue & Accommodation Editorial Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="type-h2 text-[#0B132B]">
                  Bodrogkeresztúr &amp; the Tokaj region
                </h2>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  The exchange takes place in Bodrogkeresztúr, a village in the Tokaj wine region in northeast Hungary. The town of Tokaj is 5 km away. There is a shop 500 m from the venue, and Wi-Fi is available.
                </p>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  The venue is a guesthouse of the Lutheran church, with a chapel on site, so we ask everyone to respect the house rules. We will go through them together on the first day.
                </p>

                {/* Architectural Bodrogkeresztúr Proximity Schematic */}
                <div className="pt-5 border-t border-[rgba(11,19,43,0.12)] space-y-3">
                  <div className="text-xs font-display font-semibold text-[#0B132B]/60">
                    Local surroundings
                  </div>
                  <svg
                    viewBox="0 0 460 54"
                    role="img"
                    aria-label="Proximity schematic from Betlehem Evangélikus Pihenőház: 500 metres to village shop, 5 kilometres to Tokaj"
                    className="w-full h-14 block overflow-visible"
                    fill="none"
                  >
                    <line
                      x1="22"
                      y1="20"
                      x2="438"
                      y2="20"
                      stroke="rgba(11,19,43,0.18)"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="22"
                      y1="20"
                      x2="174"
                      y2="20"
                      stroke="#E35619"
                      strokeWidth="2"
                    />
                    {/* Venue anchor */}
                    <g transform="translate(15, 13)">
                      <SparkleStar size={14} color="#E35619" />
                    </g>
                    <text
                      x="22"
                      y="44"
                      fill="#0B132B"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      Guesthouse (Wi-Fi)
                    </text>

                    {/* 500 m shop */}
                    <circle cx="174" cy="20" r="4" fill="#0B132B" />
                    <text
                      x="174"
                      y="10"
                      textAnchor="middle"
                      fill="#E35619"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      500 m
                    </text>
                    <text
                      x="174"
                      y="44"
                      textAnchor="middle"
                      fill="#0B132B"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      Village shop
                    </text>

                    {/* 5 km Tokaj */}
                    <circle
                      cx="438"
                      cy="20"
                      r="4.5"
                      fill="#FFFFFF"
                      stroke="#0B132B"
                      strokeWidth="1.6"
                    />
                    <text
                      x="438"
                      y="10"
                      textAnchor="end"
                      fill="#0B132B"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      5 km
                    </text>
                    <text
                      x="438"
                      y="44"
                      textAnchor="end"
                      fill="#0B132B"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      Town of Tokaj
                    </text>
                  </svg>
                </div>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-[rgba(11,19,43,0.12)] lg:pl-12 space-y-6">
                <h2 className="type-h2 text-[#0B132B]">
                  Betlehem Evangélikus Pihenőház
                </h2>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  Participants are accommodated in separate apartments for women and men, in shared rooms of up to 5 people with bunk beds, and each apartment has its own bathroom.
                </p>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  All meals (breakfast, lunch and dinner) are served on site. Please tell us about any allergies or dietary needs in the application form. Bed linen is provided.
                </p>

                <dl className="grid grid-cols-3 gap-6 pt-4 border-t border-[rgba(11,19,43,0.12)]">
                  <div>
                    <dt className="text-xs text-[#0B132B]/60">Rooms</dt>
                    <dd className="font-display text-lg font-bold text-[#0B132B] tabular-nums mt-1">
                      Up to 5
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#0B132B]/60">Meals</dt>
                    <dd className="font-display text-lg font-bold text-[#0B132B] mt-1">
                      All on site
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#0B132B]/60">Linen</dt>
                    <dd className="font-display text-lg font-bold text-[#0B132B] mt-1">
                      Provided
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Middle: Tokaj & Accommodation Photo Showcase */}
            <VenuePhotoShowcase photos={venuePhotos} />

            {/* Bottom: What to Bring (Grouped Editorial Columns, Zero Bullet Dots) */}
            <div className="pt-14 border-t border-[rgba(11,19,43,0.12)] space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="type-h2 text-[#0B132B]">What to bring</h2>
                <p className="type-caption text-[#0B132B]/68">
                  Selected participants will also get a full preparation tracker on the Coyote Network Portal.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {PACKING_GROUPS.map((group) => (
                  <div key={group.group} className="space-y-4">
                    <h3 className="text-xs font-bold text-[#E35619] border-b border-[rgba(11,19,43,0.12)] pb-2.5">
                      {group.group}
                    </h3>
                    <div className="space-y-3">
                      {group.items.map((item) => (
                        <p
                          key={item}
                          className="type-body text-[#0B132B]/85 leading-relaxed"
                        >
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Daylight Canvas: Before & After, Partners, About Orion & Contact */}
      <Section
        tone="light"
        spacing="lg"
        id="partners"
        borderTop
        className="scroll-mt-28"
      >
        <Container>
          <div className="space-y-20">
            {/* Before & After Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="border-t-2 border-[#0B132B] pt-5 space-y-3">
                <h2 className="type-h3 text-[#0B132B]">Before the exchange</h2>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  After selection, you will join the project WhatsApp group and track your steps on the Coyote Network Portal. Your national group will meet online to plan the intercultural night and travel, and there will be one online meeting with everyone and the host team.
                </p>
              </div>

              <div className="border-t-2 border-[#E35619] pt-5 space-y-3">
                <h2 className="type-h3 text-[#0B132B]">After the exchange</h2>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  You will share what you learned with young people in your community, help spread the booklet, and stay connected with the group.
                </p>
              </div>
            </div>

            {/* Partners Open Hairline Strip */}
            <div className="space-y-6 pt-12 border-t border-[rgba(11,19,43,0.12)]">
              <h2 className="type-h2 text-[#0B132B]">Partners</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {COUNTRY_TRAVEL_DATA.map((partner) => (
                  <div
                    key={partner.id}
                    className="border-t border-[rgba(11,19,43,0.16)] pt-4 space-y-2"
                  >
                    <div className="text-xs font-semibold text-[#0B132B]/58">
                      {partner.country === 'Czechia'
                        ? 'Czech Republic'
                        : partner.country}
                    </div>
                    <div className="font-display text-base font-bold text-[#0B132B]">
                      {partner.partnerName}
                    </div>
                    <div>
                      {partner.isInternalLink ? (
                        <Link
                          href={partner.partnerUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 transition-colors"
                        >
                          <span>About Orion</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={partner.partnerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 transition-colors"
                        >
                          <span>Visit partner site</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="sr-only">
                            {partner.partnerName} (opens in a new tab)
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* About Us & Contact */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-[rgba(11,19,43,0.12)]">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="type-h2 text-[#0B132B]">About us</h2>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  Orion is a youth group based in Debrecen, Hungary, founded by local Hungarian and international university students. Our mission is to “create the brightest stars”: to help young people reach their full potential through non-formal learning and new experiences.
                </p>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  Many of us first met through Erasmus+ projects, and we know from our own experience how much a single youth exchange can change. Now we want to pass that on.
                </p>
                <div className="pt-2 space-y-1.5 text-sm text-[#0B132B]">
                  <p className="font-semibold">
                    Team: {TEAM_NAMES.join(', ')}
                  </p>
                  <p className="type-caption text-[#0B132B]/75">
                    <strong className="text-[#0B132B] font-semibold">
                      Facilitators:
                    </strong>{' '}
                    Zeid Isaac (Orion)
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[rgba(11,19,43,0.12)] lg:pl-10 space-y-4">
                <h2 className="type-h2 text-[#0B132B]">Contact</h2>
                <p className="type-body text-[#0B132B]/80">
                  Have a question before applying? Reach out directly to Zeid Isaac, Orion.
                </p>
                <div className="space-y-3 pt-1 text-sm">
                  <div>
                    <a
                      href="mailto:zeid@orionyouth.eu"
                      className="inline-flex items-center gap-2.5 font-semibold text-[#0B132B] hover:text-[#E35619] transition-colors"
                    >
                      <Mail
                        className="w-4 h-4 text-[#E35619] shrink-0"
                        aria-hidden="true"
                      />
                      <span>zeid@orionyouth.eu</span>
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://www.instagram.com/orion.hungary/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-semibold text-[#0B132B] hover:text-[#E35619] transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-[#E35619] shrink-0"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span>@orion.hungary</span>
                      <ExternalLink
                        className="w-3.5 h-3.5 opacity-60"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Seamless Horizon Curve from Daylight Off-White into Midnight Navy */}
      <MotionTrailDivider from="offwhite" to="navy" height={56} />

      {/* 10. Closing Invitation Band on Midnight Navy */}
      <Section tone="dark" spacing="lg">
        <Container>
          <div className="max-w-3xl space-y-6">
            <div className="text-xs font-semibold text-[rgba(248,249,250,0.72)] tabular-nums">
              Application deadline: {DEADLINE_LABEL}
            </div>
            <h2 className="type-display text-[#F8F9FA]">
              Come for the money skills, leave with friends from all over the world.
            </h2>
            <p className="type-body-lg text-[rgba(248,249,250,0.82)] leading-relaxed">
              Let’s build your financial blueprint together! Apply through the Coyote Network Portal. We select participants based on motivation, interest in the topic, gender balance and equal opportunities.
            </p>
            <div className="space-y-3 pt-2 print:hidden">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-sm px-6 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]"
                >
                  <span>Apply on Coyote Network Portal</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>

                <CopyInfopackLinkButton
                  tone="dark"
                  size="md"
                  label="Copy infopack link"
                />
              </div>
              <p className="text-xs text-[rgba(248,249,250,0.68)] leading-relaxed m-0 max-w-xl">
                Opens{' '}
                <span className="text-[rgba(248,249,250,0.9)] font-medium">
                  coyotenetwork.eu
                </span>
                , the shared European partner portal Orion uses with all four sending organisations to manage applications, prep tasks, and travel updates.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-2 text-xs text-[rgba(248,249,250,0.58)] leading-relaxed">
              <p className="font-semibold text-[rgba(248,249,250,0.78)] tabular-nums">
                Project number: {GRANT_NUMBER}
              </p>
              <p>{ORION_ORG.erasmusDisclaimer}</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
