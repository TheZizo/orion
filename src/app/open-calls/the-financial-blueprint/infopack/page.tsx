import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Mail, ArrowRight, Plus } from 'lucide-react';
import { ORION_ORG } from '@/lib/orionData';
import {
  COUNTRY_TRAVEL_DATA,
  VENUE_PHOTO_SLOTS,
  VenuePhotoSlot,
} from '@/lib/financialBlueprintInfopack';
import { Container } from '@/components/ui/Container';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { SparkleStar } from '@/components/motifs/SparkleStar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CopyInfopackLinkButton } from '@/components/infopack/CopyInfopackLinkButton';
import { ProgrammeFlightPlan } from '@/components/infopack/ProgrammeFlightPlan';
import { VenuePhotoShowcase } from '@/components/infopack/VenuePhotoShowcase';
import { FloatingApplyPill } from '@/components/infopack/FloatingApplyPill';
import { ReadingProgressBar } from '@/components/infopack/ReadingProgressBar';
import {
  TokajContourBackdrop,
  TokajPassportStamp,
} from '@/components/infopack/TokajEditorialMotifs';
import {
  EligibilitySelfCheck,
  EligibilityCriterion,
} from '@/components/infopack/EligibilitySelfCheck';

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

const TOPIC_CARDS = [
  {
    title: 'Everyday money',
    summary:
      'Build a real budget from your actual income, practise the 50/30/20 rule, and see what inflation really does to your savings.',
  },
  {
    title: 'Banking & staying safe',
    summary:
      'Compare bank offers and loans without the jargon, spot common financial scams and fraud, and understand how economies work.',
  },
  {
    title: 'Business games & AI tools',
    summary:
      'Cut through crypto hype, run hands-on business simulations, test budget scenarios with AI, and tackle a city challenge in Tokaj.',
  },
];

const FULL_SYLLABUS_TOPICS = [
  'Needs vs. wants and building a personal budget from real income',
  'Saving strategies such as the 50/30/20 rule and setting concrete financial goals',
  'How taxes, loans, and interest rates work in everyday life',
  'What inflation does to your purchasing power and savings',
  'Online banking, digital payments, and staying safe from cyber risks',
  'How to spot common financial scams and protect yourself from fraud',
  'Cryptocurrency myths vs. facts and how economic systems work',
  'Entrepreneurship basics, pricing, and running a team business simulation',
  'Using AI tools to test budget scenarios and co-creating a youth money tips booklet',
];

const ELIGIBILITY_CRITERIA: EligibilityCriterion[] = [
  {
    id: 'age',
    label: 'Aged 18 to 26',
    shortLabel: 'Age 18 to 26',
    missingHeadline: 'Age limit is 18 to 26 for this cohort',
    missingGuidance:
      'Erasmus+ Youth Exchange rules set the participant age range at 18 to 26 for this project. If you are outside this range, check our other projects or contact us about future mobilities.',
    canSolveBeforeTravel: false,
  },
  {
    id: 'residence',
    label: 'Living in Hungary, Romania, Spain or the Czech Republic',
    detail: 'Citizenship is not required, only living in one of the four countries',
    shortLabel: 'Country of residence',
    missingHeadline: 'You need to live in one of the four partner countries',
    missingGuidance:
      'Places are allocated for residents of Hungary, Romania, Spain, and the Czech Republic. Citizenship is not required, only living in one of these four countries.',
    canSolveBeforeTravel: false,
  },
  {
    id: 'interest',
    label: 'Curious about money, economics or entrepreneurship',
    shortLabel: 'Interest in the topic',
    missingHeadline: 'No prior finance experience is required',
    missingGuidance:
      'You do not need to study economics or be good with numbers already. Simple curiosity about everyday money choices is more than enough.',
    canSolveBeforeTravel: true,
  },
  {
    id: 'attendance',
    label: 'Available for all 10 days, including travel days',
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
      'Ready to join the online prep calls and share the booklet at home afterwards',
    shortLabel: 'Online prep and local sharing',
    missingHeadline: 'Preparation and sharing are lightweight and supported',
    missingGuidance:
      'The online prep meetings are short calls with your national group and host team so you feel ready before travelling. Sharing afterwards can be as simple as passing our money tips booklet to friends, classmates, or a local group.',
    canSolveBeforeTravel: true,
  },
  {
    id: 'insurance',
    label: 'Arranging mandatory travel insurance for 18–28 March 2027',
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
      'Snacks, drinks or small items from home for the intercultural night',
      'Your own medication, if you need any',
    ],
  },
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
      { '@type': 'ListItem', position: 1, name: 'Projects', item: `${siteUrl}/projects` },
      { '@type': 'ListItem', position: 2, name: 'The Financial Blueprint Infopack' },
    ],
  };

  return (
    <>
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. Warm Hero Masthead: All Essential Facts Upfront + Apply CTA #1 */}
      <section
        id="infopack-hero"
        className="relative bg-[#0B132B] text-[#F8F9FA] overflow-hidden pt-12 pb-14 md:pt-16 md:pb-16"
      >
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left 7 cols: Title, Warm Hook & Funding Line */}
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

              <div className="text-xs font-display font-semibold text-[#E35619]">
                Erasmus+ Youth Exchange Infopack
              </div>

              <h1 className="type-display text-[#F8F9FA] tracking-tight">
                The Financial Blueprint
              </h1>

              <p className="type-body-lg text-[rgba(248,249,250,0.86)] max-w-[56ch] leading-relaxed">
                Ten days of real-life money skills, interactive games, and new friends from four countries in the Tokaj hills, Hungary.
              </p>

              <p className="pt-3 border-t border-white/12 text-xs text-[rgba(248,249,250,0.76)]">
                Funded by Erasmus+: accommodation, 3 meals a day, workshops, and travel up to country limits are covered.
              </p>
            </div>

            {/* Right 5 cols: Crystal-Clear Quick Facts + Apply CTA #1 */}
            <aside
              aria-label="Infopack quick facts"
              className="lg:col-span-5 space-y-5"
            >
              <dl className="divide-y divide-white/12 border-y border-white/12 text-sm text-[rgba(248,249,250,0.88)]">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[rgba(248,249,250,0.62)]">Status</dt>
                  <dd>
                    <StatusBadge status="Open" tone="dark" />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[rgba(248,249,250,0.62)]">When</dt>
                  <dd className="tabular-nums font-semibold text-[#F8F9FA] text-right">
                    18 to 28 March 2027
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[rgba(248,249,250,0.62)]">Where</dt>
                  <dd className="font-medium text-[#F8F9FA] text-right">
                    Bodrogkeresztúr, Hungary (Tokaj)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="text-[rgba(248,249,250,0.62)] shrink-0">Group</dt>
                  <dd className="tabular-nums text-right">
                    <div className="font-semibold text-[#F8F9FA]">
                      40 people, ages 18–26
                    </div>
                    <div className="text-xs text-[rgba(248,249,250,0.7)] mt-0.5">
                      10 participants from each country{' '}
                      <span className="whitespace-nowrap">(HU, RO, ES, CZ)</span>
                    </div>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[rgba(248,249,250,0.62)]">Apply by</dt>
                  <dd className="tabular-nums font-bold text-[#F8F9FA] text-right">
                    {DEADLINE_LABEL}
                  </dd>
                </div>
              </dl>

              <div className="space-y-2.5 print:hidden">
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

      <MotionTrailDivider from="navy" to="paper" height={48} />

      {/* UNIFIED OPEN WARM PAPER EDITORIAL CANVAS (#F7F5F0) — ZERO CARD GRIDS */}
      <div className="w-full bg-[#F7F5F0] text-[#0B132B]">
        {/* 2. The Story — Pure Asymmetric Editorial Typography + Whisper-Thin Tokaj Contours */}
        <section className="relative overflow-hidden py-12 md:py-16">
          <TokajContourBackdrop
            variant="right"
            className="hidden md:block absolute -right-12 -bottom-10 w-[460px] lg:w-[560px] h-auto"
          />
          <Container className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-display font-semibold text-[#E35619] tabular-nums">
                  01 / Why this exchange
                </div>
                <h2 className="type-h1 text-[#0B132B] text-balance">
                  Money skills school never taught us, with 39 new friends.
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5 max-w-[58ch] lg:pt-6">
                <p className="type-body-lg text-[#0B132B]/90 leading-relaxed">
                  Most of us finish school without ever learning how to build a real budget, read a bank offer, or spot a scam. The moment we move out or start university, we are left to figure it out alone.
                </p>
                <p className="type-body text-[#0B132B]/78 leading-relaxed">
                  For ten days in the Tokaj hills, 10 participants from each of Hungary, Romania, Spain, and the Czech Republic will live, cook, play, and learn together. You do not need to be outgoing, fluent in English, or good with numbers. Come curious, and the group will do the rest.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* 3. What We Will Do + 10-Day Rhythm + Open Apply Checkpoint #2 */}
        <section className="py-12 md:py-16 border-t border-[rgba(11,19,43,0.12)]">
          <Container>
            <div className="space-y-14">
              {/* Open 3-Row Numbered Editorial Index (Zero Topic Cards) */}
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-end">
                  <div className="lg:col-span-5 space-y-2">
                    <div className="text-xs font-display font-semibold text-[#E35619] tabular-nums">
                      02 / What we will do
                    </div>
                    <h2 className="type-h2 text-[#0B132B]">
                      Zero lectures. All hands-on.
                    </h2>
                  </div>
                  <p className="lg:col-span-7 type-body text-[#0B132B]/75 max-w-[56ch] m-0">
                    Everything runs through interactive workshops, team simulations, debates, a city challenge in Tokaj, and intercultural nights.
                  </p>
                </div>

                <ol className="divide-y divide-[rgba(11,19,43,0.12)] border-y border-[rgba(11,19,43,0.14)] list-none m-0 p-0">
                  {TOPIC_CARDS.map((card, idx) => (
                    <li
                      key={card.title}
                      className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline transition-colors hover:bg-white/60 px-2 -mx-2"
                    >
                      <span
                        className="md:col-span-1 font-display text-2xl sm:text-3xl font-bold text-[#0B132B]/22 group-hover:text-[#E35619] transition-colors tabular-nums leading-none"
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="md:col-span-4 font-display text-xl sm:text-2xl font-bold text-[#0B132B] transition-transform duration-300 group-hover:translate-x-1 m-0">
                        {card.title}
                      </h3>
                      <p className="md:col-span-7 text-sm sm:text-base text-[#0B132B]/78 leading-relaxed m-0 max-w-[56ch]">
                        {card.summary}
                      </p>
                    </li>
                  ))}
                </ol>

                {/* Borderless Inline Full-Syllabus Toggle */}
                <details className="group">
                  <summary className="list-none cursor-pointer inline-flex items-center gap-2.5 text-sm font-display font-semibold text-[#0B132B] hover:text-[#E35619] transition-colors py-1">
                    <Plus
                      className="w-4 h-4 text-[#E35619] shrink-0 transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                    <span className="underline underline-offset-4 decoration-[rgba(11,19,43,0.25)] group-hover:decoration-[#E35619]">
                      See all 9 topics covered during the exchange
                    </span>
                  </summary>
                  <ol className="mt-5 pt-5 border-t border-[rgba(11,19,43,0.10)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 list-none p-0 m-0">
                    {FULL_SYLLABUS_TOPICS.map((topic, index) => (
                      <li
                        key={topic}
                        className="flex items-baseline gap-3 text-sm text-[#0B132B]/80 leading-relaxed"
                      >
                        <span className="text-[11px] font-display font-bold text-[#E35619] tabular-nums shrink-0">
                          0{index + 1}
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              </div>

              {/* Floating 18 to 28 March Calendar (No Outer Box) */}
              <div className="pt-12 border-t border-[rgba(11,19,43,0.12)]">
                <ProgrammeFlightPlan />
              </div>

              {/* Open Editorial Apply Checkpoint #2 (No Heavy Dark Rectangle) */}
              <div
                id="infopack-cta-mid"
                className="border-y border-[rgba(11,19,43,0.18)] py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden"
              >
                <div className="flex items-start gap-4">
                  <SparkleStar
                    size={22}
                    color="#E35619"
                    className="shrink-0 mt-1"
                  />
                  <div className="space-y-1">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#0B132B] m-0">
                      Sound like your kind of ten days?
                    </p>
                    <p className="text-sm text-[#0B132B]/70 m-0 tabular-nums">
                      Takes about 10 minutes on Coyote Network. Apply by {DEADLINE_LABEL}.
                    </p>
                  </div>
                </div>
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-sm px-6 py-3.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B]"
                >
                  <span>Apply on Coyote Network</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. Who Can Apply + Sculptural 50% Editorial Margin */}
        <section className="py-12 md:py-16 border-t border-[rgba(11,19,43,0.12)]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-display font-semibold text-[#E35619] tabular-nums">
                    03 / Eligibility
                  </div>
                  <h2 className="type-h2 text-[#0B132B]">Who can apply</h2>
                </div>
                <EligibilitySelfCheck
                  criteria={ELIGIBILITY_CRITERIA}
                  applyUrl={APPLY_URL}
                />
              </div>

              {/* Open Sculptural Pull-Stat Margin (Zero Dark Box) */}
              <aside
                aria-label="Fewer opportunities priority"
                className="lg:col-span-5 lg:border-l lg:border-[rgba(11,19,43,0.12)] lg:pl-10 lg:pt-8 space-y-5"
              >
                <div className="space-y-3">
                  <div className="font-display text-6xl sm:text-7xl font-bold text-[#E35619] tracking-tighter leading-none tabular-nums">
                    50%
                  </div>
                  <div className="w-12 h-[2px] bg-[#E35619]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#0B132B] m-0">
                    Priority for fewer opportunities
                  </h3>
                </div>
                <p className="type-body text-[#0B132B]/80 leading-relaxed m-0">
                  Half of each national group is reserved for young people facing social, economic, geographical, or educational barriers. If this describes you, you will be given priority.
                </p>
                <p className="text-xs text-[#0B132B]/62 leading-relaxed pt-4 border-t border-[rgba(11,19,43,0.10)] m-0">
                  Selection is based on motivation, curiosity, gender balance, and equal opportunities.
                </p>
              </aside>
            </div>
          </Container>
        </section>

        {/* 5. Travel, Deposit & Sending Partners — Open 4-Row Architectural Ledger */}
        <section className="py-12 md:py-16 border-t border-[rgba(11,19,43,0.12)]">
          <Container>
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-end">
                <div className="lg:col-span-5 space-y-2">
                  <div className="text-xs font-display font-semibold text-[#E35619] tabular-nums">
                    04 / Travel &amp; partners
                  </div>
                  <h2 className="type-h2 text-[#0B132B] text-balance">
                    Costs, deposit &amp; your sending team
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-3 max-w-[58ch]">
                  <p className="type-body text-[#0B132B]/78 leading-relaxed m-0">
                    Once selected, we help you pick the best route to Tokaj and track every step on the Coyote Network Portal. Travel is refunded after the exchange up to your country’s limit (keep your tickets, invoices, and boarding passes).
                  </p>
                  <p className="text-sm text-[#0B132B]/80 leading-relaxed border-l-2 border-[#E35619] pl-4 m-0">
                    <strong className="font-semibold text-[#0B132B]">
                      Green travel:
                    </strong>{' '}
                    Travel to the project is organised as green travel, meaning using low-emission transport such as trains, buses, or carpooling for most of your round trip whenever practical.
                  </p>
                </div>
              </div>

              {/* Open Full-Width 4-Row Ledger (Zero Country Card Grid) */}
              <div>
                {/* Desktop Column Headings */}
                <div
                  aria-hidden="true"
                  className="hidden md:grid md:grid-cols-12 gap-6 pb-3 border-b border-[rgba(11,19,43,0.22)] text-xs font-medium text-[#0B132B]/55"
                >
                  <div className="md:col-span-3">Country</div>
                  <div className="md:col-span-2">Travel limit</div>
                  <div className="md:col-span-3">Deposit</div>
                  <div className="md:col-span-4">Sending partner</div>
                </div>

                <ul className="divide-y divide-[rgba(11,19,43,0.12)] border-b border-[rgba(11,19,43,0.16)] md:border-t-0 border-t border-[rgba(11,19,43,0.16)] list-none m-0 p-0">
                  {COUNTRY_TRAVEL_DATA.map((item) => {
                    const distancePercent = Math.max(
                      22,
                      Math.round((item.maxReimbursementEUR / 309) * 100)
                    );
                    return (
                      <li
                        key={item.id}
                        className="group py-5 sm:py-6 grid grid-cols-12 gap-x-4 gap-y-3 md:gap-6 items-baseline md:items-center border-l-2 border-l-transparent hover:border-l-[#E35619] hover:bg-white/65 pl-3 -ml-3 pr-2 transition-colors"
                      >
                        {/* Country + Spots */}
                        <div className="col-span-7 md:col-span-3">
                          <h3 className="font-display text-lg font-bold text-[#0B132B] m-0">
                            {item.country === 'Czechia'
                              ? 'Czech Republic'
                              : item.country}
                          </h3>
                          <span className="text-xs text-[#0B132B]/55 tabular-nums">
                            10 participants
                          </span>
                        </div>

                        {/* Travel Limit + Proportional Route Trail */}
                        <div className="col-span-5 md:col-span-2 text-right md:text-left">
                          <span className="text-[11px] text-[#0B132B]/50 block">
                            Up to
                          </span>
                          <span className="font-display text-2xl font-bold text-[#0B132B] tabular-nums leading-none">
                            €{item.maxReimbursementEUR}
                          </span>
                          <div
                            aria-hidden="true"
                            className="mt-2 ml-auto md:ml-0 h-[3px] w-20 sm:w-24 bg-[rgba(11,19,43,0.11)] relative overflow-hidden"
                          >
                            <span
                              className="block h-full bg-[#0B132B]/40 group-hover:bg-[#E35619] transition-colors duration-300"
                              style={{ width: `${distancePercent}%` }}
                            />
                          </div>
                        </div>

                        {/* Deposit */}
                        <div className="col-span-12 md:col-span-3 text-sm text-[#0B132B]/78 leading-snug">
                          <span className="font-semibold text-[#0B132B] block">
                            {item.depositHeadline}
                          </span>
                          <span className="text-xs text-[#0B132B]/65">
                            {item.id === 'hu'
                              ? 'Returned after you complete the exchange.'
                              : 'Your booked travel tickets confirm your spot.'}
                          </span>
                        </div>

                        {/* Sending Partner Live Link */}
                        <div className="col-span-12 md:col-span-4 text-sm">
                          <span className="md:hidden text-[11px] text-[#0B132B]/50 block mb-0.5">
                            Sending partner
                          </span>
                          {item.isInternalLink ? (
                            <Link
                              href={item.partnerUrl}
                              className="inline-flex items-center gap-1.5 font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 decoration-[rgba(11,19,43,0.28)] hover:decoration-[#E35619] transition-colors"
                            >
                              <span>{item.partnerName}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          ) : (
                            <a
                              href={item.partnerUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 decoration-[rgba(11,19,43,0.28)] hover:decoration-[#E35619] transition-colors"
                            >
                              <span>{item.partnerName}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Apply CTA #3 Right Below Open Ledger */}
              <div
                id="infopack-cta-travel"
                className="flex flex-wrap items-center gap-5 print:hidden"
              >
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-sm px-6 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B]"
                >
                  <span>Apply on Coyote Network</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <span className="text-xs text-[#0B132B]/65">
                  No participation fee. You only arrange your mandatory travel insurance.
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* 6. Where You Will Stay, Packing & Contact (Zero Stats Box, Zero Empty Dashed Boxes) */}
        <section className="relative overflow-hidden py-12 md:py-16 border-t border-[rgba(11,19,43,0.12)]">
          <TokajContourBackdrop
            variant="left"
            className="hidden md:block absolute -left-24 -top-12 w-[480px] h-auto opacity-75"
          />
          <Container className="relative z-10">
            <div className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-display font-semibold text-[#E35619] tabular-nums">
                      05 / Venue &amp; stay
                    </div>
                    <h2 className="type-h2 text-[#0B132B]">
                      Where you will stay
                    </h2>
                  </div>
                  <p className="type-body text-[#0B132B]/85 leading-relaxed">
                    We are staying at <strong>Betlehem Evangélikus Pihenőház</strong> in Bodrogkeresztúr, a peaceful village in the Tokaj wine region.
                  </p>
                  <p className="type-body text-[#0B132B]/78 leading-relaxed">
                    Participants stay in separate apartments for women and men, with breakfast, lunch, dinner, and bed linen provided on site. Tell us about any dietary needs in your form. Because the venue is a Lutheran church guesthouse with a chapel, we respect the house rules together from day one.
                  </p>
                </div>

                {/* Open Hairline Key-Value Ledger (Zero Grey Box) */}
                <dl className="lg:col-span-6 lg:pt-7 divide-y divide-[rgba(11,19,43,0.12)] border-y border-[rgba(11,19,43,0.14)] text-sm m-0">
                  <div className="py-3.5 flex items-baseline justify-between gap-6">
                    <dt className="text-[#0B132B]/58 shrink-0">Rooms</dt>
                    <dd className="font-medium text-[#0B132B] text-right m-0 tabular-nums">
                      Shared rooms of up to 5 (bunk beds, private apartment bathrooms)
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-6">
                    <dt className="text-[#0B132B]/58 shrink-0">Meals</dt>
                    <dd className="font-medium text-[#0B132B] text-right m-0">
                      Breakfast, lunch &amp; dinner included
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-6">
                    <dt className="text-[#0B132B]/58 shrink-0">Provided</dt>
                    <dd className="font-medium text-[#0B132B] text-right m-0">
                      Bed linen &amp; Wi-Fi on site
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-6">
                    <dt className="text-[#0B132B]/58 shrink-0">Surroundings</dt>
                    <dd className="font-medium text-[#0B132B] text-right m-0 tabular-nums">
                      5 km from Tokaj, 500 m to village shop
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Venue & Region Photos (Quiet hairline when empty; borderless gallery once photos added) */}
              <VenuePhotoShowcase photos={venuePhotos} />

              {/* Borderless Inline Packing & Post-Selection Drawer */}
              <details className="group border-y border-[rgba(11,19,43,0.14)]">
                <summary className="list-none cursor-pointer py-5 flex items-center justify-between gap-4 font-display font-bold text-base text-[#0B132B] hover:text-[#E35619] transition-colors">
                  <span>Packing list &amp; what happens after you are selected</span>
                  <Plus
                    className="w-4 h-4 text-[#E35619] shrink-0 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>

                <div className="pb-6 pt-2 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {PACKING_GROUPS.map((group) => (
                      <div key={group.group} className="space-y-2.5">
                        <h3 className="text-xs font-display font-bold text-[#E35619] m-0">
                          {group.group}
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#0B132B]/82 list-disc pl-4 m-0">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-5 border-t border-[rgba(11,19,43,0.10)] text-sm text-[#0B132B]/80">
                    <div>
                      <strong className="text-[#0B132B] block mb-1">
                        Before the exchange
                      </strong>
                      You join the WhatsApp group and track your tasks on the Coyote Network Portal, with a short online call to plan travel and the intercultural night.
                    </div>
                    <div>
                      <strong className="text-[#0B132B] block mb-1">
                        After the exchange
                      </strong>
                      You receive your Youthpass certificate, help share our youth money tips booklet in your community, and stay connected with the group.
                    </div>
                  </div>
                </div>
              </details>

              {/* Friendly Open Contact Strip */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2">
                <div className="space-y-1">
                  <h2 className="type-h3 text-[#0B132B]">
                    Questions before applying?
                  </h2>
                  <p className="text-sm text-[#0B132B]/72 m-0">
                    Hosted by{' '}
                    <Link
                      href="/about"
                      className="font-semibold text-[#0B132B] underline underline-offset-4 hover:text-[#E35619]"
                    >
                      Orion (Debrecen, Hungary)
                    </Link>
                    . Reach out to Zeid Isaac directly, or read our{' '}
                    <Link
                      href="/terms"
                      className="font-semibold text-[#0B132B] underline underline-offset-4 hover:text-[#E35619]"
                    >
                      exchange terms
                    </Link>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm shrink-0">
                  <a
                    href="mailto:zeid@orionyouth.eu"
                    className="inline-flex items-center gap-2 font-semibold text-[#0B132B] hover:text-[#E35619] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#E35619]" aria-hidden="true" />
                    <span>zeid@orionyouth.eu</span>
                  </a>
                  <a
                    href="https://www.instagram.com/orion.hungary/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#0B132B] hover:text-[#E35619] transition-colors"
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
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </div>

      <MotionTrailDivider from="paper" to="navy" height={48} />

      {/* 6. Warm Closing Invitation Band + Tokaj Travel Stamp + Apply CTA #4 */}
      <section
        id="infopack-closing"
        className="w-full bg-[#0B132B] text-[#F8F9FA] py-14 md:py-16"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-9 max-w-3xl space-y-5">
              <div className="text-xs font-semibold text-[rgba(248,249,250,0.72)] tabular-nums">
                Application deadline: {DEADLINE_LABEL}
              </div>
              <h2 className="type-h1 sm:text-5xl font-display font-bold text-[#F8F9FA] leading-tight text-balance">
                Come for the money skills, leave with friends from all over the world.
              </h2>
              <div className="space-y-3 pt-1 print:hidden">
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
                  , our shared European partner portal used by Hungary, Romania, Spain, and Czechia to manage applications and exchange updates.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-1.5 text-xs text-[rgba(248,249,250,0.58)] leading-relaxed">
                <p className="font-semibold text-[rgba(248,249,250,0.78)] tabular-nums m-0">
                  Project number: {GRANT_NUMBER}
                </p>
                <p className="m-0">{ORION_ORG.erasmusDisclaimer}</p>
              </div>
            </div>

            {/* Decorative Tokaj Postal Cancellation Stamp (Desktop open margin) */}
            <div className="hidden lg:flex lg:col-span-3 justify-end">
              <TokajPassportStamp tone="dark" />
            </div>
          </div>
        </Container>
      </section>

      {/* Smart Floating Apply Pill (glides in between Hero and Closing Band) */}
      <FloatingApplyPill
        applyUrl={APPLY_URL}
        deadlineLabel={DEADLINE_LABEL}
      />
    </>
  );
}
