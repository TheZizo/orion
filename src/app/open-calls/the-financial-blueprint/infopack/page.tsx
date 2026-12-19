import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Mail, ArrowRight, ChevronDown } from 'lucide-react';
import { ORION_ORG } from '@/lib/orionData';
import {
  COUNTRY_TRAVEL_DATA,
  VENUE_PHOTO_SLOTS,
  VenuePhotoSlot,
} from '@/lib/financialBlueprintInfopack';
import { Container } from '@/components/ui/Container';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CopyInfopackLinkButton } from '@/components/infopack/CopyInfopackLinkButton';
import { ProgrammeFlightPlan } from '@/components/infopack/ProgrammeFlightPlan';
import { VenuePhotoShowcase } from '@/components/infopack/VenuePhotoShowcase';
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

const FIRST_TIME_REASSURANCES = [
  {
    worry: '“My English isn’t perfect”',
    answer:
      'Nobody grades your grammar. We speak everyday English, explain tricky words together, and your country team always has your back.',
  },
  {
    worry: '“I’ve never done an exchange”',
    answer:
      'Most people applying are joining for the first time. You travel to Tokaj with your national group and we guide you through every step.',
  },
  {
    worry: '“I’m bad with math or money”',
    answer:
      'Zero exams, zero lectures, and zero scary spreadsheets. Everything runs through team games, real-life scenarios, and open discussions.',
  },
];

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
  'What inflation does to your purchasing power and savings',
  'How banks, loans, interest rates, and everyday financial services work',
  'How to spot common financial scams and protect yourself from fraud',
  'How economies work and the differences between economic systems',
  'Cryptocurrency realities, risks, and separating hype from facts',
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. Warm Hero Masthead: All Essential Facts Upfront + Apply CTA #1 */}
      <section className="relative bg-[#0B132B] text-[#F8F9FA] overflow-hidden pt-12 pb-14 md:pt-16 md:pb-16">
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
                      10 participants from each country (HU, RO, ES, CZ)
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

      <MotionTrailDivider from="navy" to="offwhite" height={48} />

      {/* 2. What It's Really About + First Time? No Stress. */}
      <section className="w-full bg-[#F8F9FA] text-[#0B132B] py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="type-h1 text-[#0B132B]">
                Money skills school never taught us, with 39 new friends.
              </h2>
              <p className="type-body-lg text-[#0B132B]/90 leading-relaxed">
                Most of us finish school without ever learning how to build a real budget, read a bank offer, or spot a scam. The moment we move out or start university, we are left to figure it out alone.
              </p>
              <p className="type-body text-[#0B132B]/80 leading-relaxed">
                For ten days in the Tokaj hills, 10 participants from each of Hungary, Romania, Spain, and the Czech Republic will live, cook, play, and learn together. You will leave with real money habits, a Youthpass certificate, and friends across Europe.
              </p>
            </div>

            {/* First time? No stress — 3-row human reassurance sheet */}
            <aside
              aria-label="First time? No stress"
              className="lg:col-span-6 bg-white border border-[rgba(11,19,43,0.12)] border-t-2 border-t-[#E35619]"
            >
              <div className="px-6 py-4 border-b border-[rgba(11,19,43,0.09)] flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-[#0B132B] m-0">
                  First time? No stress.
                </h3>
                <span className="text-xs text-[#0B132B]/55">
                  3 quick truths
                </span>
              </div>

              <ol className="divide-y divide-[rgba(11,19,43,0.09)] list-none m-0 p-0">
                {FIRST_TIME_REASSURANCES.map((item, idx) => (
                  <li
                    key={item.worry}
                    className="group px-6 py-4 hover:bg-[#F8F9FA]/80 transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className="font-display text-xs font-bold text-[#E35619] tabular-nums pt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <p className="font-display text-sm font-bold text-[#0B132B] m-0">
                          {item.worry}
                        </p>
                        <p className="text-sm text-[#0B132B]/78 leading-relaxed m-0">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </Container>
      </section>

      {/* 3. What You'll Do & How the 10 Days Flow + Mid-Page Apply CTA #2 */}
      <section className="w-full bg-white text-[#0B132B] py-12 md:py-16 border-t border-[rgba(11,19,43,0.10)]">
        <Container>
          <div className="space-y-12">
            {/* 3 Warm, Open Topic Cards (No Tabs, No Corporate Console) */}
            <div className="space-y-6">
              <div className="max-w-2xl space-y-2">
                <h2 className="type-h2 text-[#0B132B]">
                  What we will actually do
                </h2>
                <p className="type-body text-[#0B132B]/75">
                  Zero lectures. Everything happens through workshops, team simulations, debates, a city challenge in Tokaj, and intercultural nights.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TOPIC_CARDS.map((card, idx) => (
                  <div
                    key={card.title}
                    className="bg-[#F8F9FA] border border-[rgba(11,19,43,0.10)] border-t-2 border-t-[#E35619] p-6 space-y-2.5"
                  >
                    <div className="text-xs font-display font-bold text-[#E35619] tabular-nums">
                      0{idx + 1}
                    </div>
                    <h3 className="type-h3 text-[#0B132B]">{card.title}</h3>
                    <p className="text-sm text-[#0B132B]/80 leading-relaxed m-0">
                      {card.summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Optional 1-click Full Syllabus Drawer */}
              <details className="group border border-[rgba(11,19,43,0.12)] bg-[#F8F9FA]">
                <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 text-sm font-display font-semibold text-[#0B132B] hover:text-[#E35619] transition-colors">
                  <span>See all 9 topics covered during the exchange</span>
                  <ChevronDown
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <ul className="px-5 pb-5 pt-2 border-t border-[rgba(11,19,43,0.08)] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-[#0B132B]/80 list-disc pl-9 m-0">
                  {FULL_SYLLABUS_TOPICS.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </details>
            </div>

            {/* Interactive 18 to 28 March Calendar (Fixed Labels + 5s Gliding Bar) */}
            <div className="pt-10 border-t border-[rgba(11,19,43,0.10)]">
              <ProgrammeFlightPlan />
            </div>

            {/* Mid-Page Apply Checkpoint (CTA #2) */}
            <div className="bg-[#0B132B] text-[#F8F9FA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 print:hidden">
              <div className="space-y-1">
                <p className="font-display text-lg sm:text-xl font-bold text-[#F8F9FA] m-0">
                  Sound like your kind of 10 days?
                </p>
                <p className="text-sm text-[rgba(248,249,250,0.78)] m-0 tabular-nums">
                  Applications take about 10 minutes on Coyote Network. Deadline: {DEADLINE_LABEL}.
                </p>
              </div>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E35619] hover:bg-[#eb6124] active:bg-[#c9460e] text-[#0B132B] font-bold text-sm px-6 py-3.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F9FA]"
              >
                <span>Apply on Coyote Network</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Who Can Apply + All 4 Countries Travel, Deposit & Partner Links (No Tabs!) */}
      <section className="w-full bg-[#F8F9FA] text-[#0B132B] py-12 md:py-16 border-t border-[rgba(11,19,43,0.10)]">
        <Container>
          <div className="space-y-14">
            {/* Top: Eligibility Self-Check + Compact 50% Fewer Opportunities Note */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 space-y-5">
                <h2 className="type-h2 text-[#0B132B]">Who can apply</h2>
                <EligibilitySelfCheck
                  criteria={ELIGIBILITY_CRITERIA}
                  applyUrl={APPLY_URL}
                />
              </div>

              <div className="lg:col-span-4 bg-[#0B132B] text-[#F8F9FA] p-6 sm:p-7 space-y-4 border-t-2 border-t-[#E35619]">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-bold text-[#E35619] tabular-nums leading-none">
                    50%
                  </span>
                  <span className="text-xs font-display font-semibold text-[rgba(248,249,250,0.78)]">
                    Priority for fewer opportunities
                  </span>
                </div>
                <p className="text-sm text-[rgba(248,249,250,0.84)] leading-relaxed m-0">
                  Half of each national group is reserved for young people facing social, economic, geographical, or educational barriers. If this describes you, you will be given priority.
                </p>
                <p className="text-xs text-[rgba(248,249,250,0.68)] pt-3 border-t border-white/12 m-0">
                  Selection is based on motivation, curiosity, gender balance, and equal opportunities.
                </p>
              </div>
            </div>

            {/* Bottom: Travel Limits, Deposit & Sending Partners — All 4 Visible at Once */}
            <div className="pt-12 border-t border-[rgba(11,19,43,0.12)] space-y-6">
              <div className="max-w-3xl space-y-2">
                <h2 className="type-h2 text-[#0B132B]">
                  Travel, deposit &amp; your sending organisation
                </h2>
                <p className="type-body text-[#0B132B]/80 leading-relaxed">
                  You arrange your own travel to Tokaj, and once selected we help you choose the best route and track everything on the Coyote Network Portal. Travel costs are refunded after the exchange up to your country’s limit (keep your tickets, invoices, and boarding passes).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {COUNTRY_TRAVEL_DATA.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[rgba(11,19,43,0.12)] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#0B132B] m-0">
                          {item.country === 'Czechia'
                            ? 'Czech Republic'
                            : item.country}
                        </h3>
                        <span className="text-[11px] text-[#0B132B]/55 tabular-nums">
                          10 participants
                        </span>
                      </div>

                      <div className="pt-2 border-t border-[rgba(11,19,43,0.08)]">
                        <div className="text-[11px] text-[#0B132B]/58">
                          Travel reimbursed up to
                        </div>
                        <div className="font-display text-2xl font-bold text-[#0B132B] tabular-nums">
                          €{item.maxReimbursementEUR}
                        </div>
                      </div>

                      <div className="text-xs text-[#0B132B]/80 leading-relaxed">
                        <span className="font-semibold text-[#0B132B] block">
                          {item.depositHeadline}
                        </span>
                        {item.id === 'hu'
                          ? 'Returned after you complete the exchange.'
                          : 'Your booked tickets confirm your spot.'}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[rgba(11,19,43,0.08)] text-xs">
                      <div className="text-[11px] text-[#0B132B]/55 mb-1">
                        Sending partner
                      </div>
                      {item.isInternalLink ? (
                        <Link
                          href={item.partnerUrl}
                          className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 transition-colors"
                        >
                          <span>{item.partnerName}</span>
                          <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={item.partnerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#E35619] underline underline-offset-4 transition-colors"
                        >
                          <span>{item.partnerName}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Apply CTA #3 (Always Visible Right Below Eligibility & Travel) */}
              <div className="pt-2 flex flex-wrap items-center gap-4 print:hidden">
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
          </div>
        </Container>
      </section>

      {/* 5. Where You'll Stay, Practicals Drawer & Contact */}
      <section className="w-full bg-white text-[#0B132B] py-12 md:py-16 border-t border-[rgba(11,19,43,0.10)]">
        <Container>
          <div className="space-y-10">
            {/* Compact Venue & Stay Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-3">
                <h2 className="type-h2 text-[#0B132B]">
                  Where you will stay
                </h2>
                <p className="type-body text-[#0B132B]/85 leading-relaxed">
                  We are staying at <strong>Betlehem Evangélikus Pihenőház</strong> in Bodrogkeresztúr, a quiet village in the Tokaj wine region (5 km from Tokaj, with a village shop 500 m away and Wi-Fi on site).
                </p>
                <p className="type-body text-[#0B132B]/80 leading-relaxed">
                  You will stay in separate apartments for women and men (shared rooms of up to 5 with bunk beds and private apartment bathrooms). Breakfast, lunch, dinner, and bed linen are all provided on site. Tell us about any dietary needs when you apply.
                </p>
              </div>

              <div className="lg:col-span-6 bg-[#F8F9FA] border border-[rgba(11,19,43,0.10)] p-6 space-y-4">
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <dt className="text-xs text-[#0B132B]/58">Rooms</dt>
                    <dd className="font-display text-base font-bold text-[#0B132B] mt-0.5 tabular-nums">
                      Up to 5
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#0B132B]/58">Meals</dt>
                    <dd className="font-display text-base font-bold text-[#0B132B] mt-0.5">
                      3 per day
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#0B132B]/58">Bed linen</dt>
                    <dd className="font-display text-base font-bold text-[#0B132B] mt-0.5">
                      Provided
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#0B132B]/58">Wi-Fi</dt>
                    <dd className="font-display text-base font-bold text-[#0B132B] mt-0.5">
                      Available
                    </dd>
                  </div>
                </dl>
                <p className="text-xs text-[#0B132B]/70 pt-3 border-t border-[rgba(11,19,43,0.10)] m-0">
                  The venue is a Lutheran church guesthouse with a chapel on site, so we ask everyone to respect the house rules (we go through them together on day one).
                </p>
              </div>
            </div>

            {/* Compact Venue & Region Photos (Ready for Uploads) */}
            <VenuePhotoShowcase photos={venuePhotos} />

            {/* Single Collapsible Drawer for Packing & Post-Selection Prep */}
            <details className="group border border-[rgba(11,19,43,0.14)] bg-[#F8F9FA]">
              <summary className="list-none cursor-pointer px-5 sm:px-6 py-4 flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base text-[#0B132B] hover:text-[#E35619] transition-colors">
                <span>Packing list &amp; what happens after you are selected</span>
                <ChevronDown
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[rgba(11,19,43,0.10)] space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {PACKING_GROUPS.map((group) => (
                    <div key={group.group} className="space-y-2">
                      <h3 className="text-xs font-bold text-[#E35619]">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[rgba(11,19,43,0.10)] text-sm text-[#0B132B]/80">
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

            {/* Friendly 1-Row Contact & About Strip */}
            <div className="pt-8 border-t border-[rgba(11,19,43,0.12)] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="type-h3 text-[#0B132B]">
                  Questions before applying?
                </h2>
                <p className="text-sm text-[#0B132B]/75 m-0">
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

              <div className="flex flex-wrap items-center gap-5 text-sm shrink-0">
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

      <MotionTrailDivider from="white" to="navy" height={48} />

      {/* 6. Warm Closing Invitation Band + Apply CTA #4 */}
      <section className="w-full bg-[#0B132B] text-[#F8F9FA] py-14 md:py-16">
        <Container>
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-semibold text-[rgba(248,249,250,0.72)] tabular-nums">
              Application deadline: {DEADLINE_LABEL}
            </div>
            <h2 className="type-h1 sm:text-5xl font-display font-bold text-[#F8F9FA] leading-tight">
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
        </Container>
      </section>
    </>
  );
}
