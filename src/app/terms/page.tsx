import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { TermsToc } from '@/components/terms/TermsToc';
import { ORION_ORG } from '@/lib/orionData';
import {
  TERMS_AT_A_GLANCE,
  TERMS_LAST_UPDATED_LABEL,
  TERMS_SECTIONS,
  TERMS_TOC_ITEMS,
  type TermsBlock,
  type TermsTextRun,
} from '@/lib/termsData';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Plain-language terms for joining Erasmus+ youth exchanges and training courses with Orion Fiatalok Informális Csoportja: eligibility, funding, travel reimbursement, stay, safety, conduct, and EU co-funding.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms and Conditions | Orion',
    description:
      'Plain-language terms for joining Erasmus+ youth exchanges and training courses with Orion Fiatalok Informális Csoportja: eligibility, funding, travel reimbursement, stay, safety, conduct, and EU co-funding.',
    url: '/terms',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms and Conditions | Orion',
    description:
      'Plain-language terms for joining Erasmus+ youth exchanges and training courses with Orion Fiatalok Informális Csoportja: eligibility, funding, travel reimbursement, stay, safety, conduct, and EU co-funding.',
  },
};

const PAPER_LINK_CLASS =
  'font-medium text-[#0B132B] underline decoration-[rgba(11,19,43,0.35)] underline-offset-4 hover:decoration-[#E35619] transition-colors focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2';

function renderTextRuns(runs: TermsTextRun[]): React.ReactNode {
  return runs.map((run, index) => {
    if (typeof run === 'string') {
      return <React.Fragment key={index}>{run}</React.Fragment>;
    }

    if ('strong' in run && run.strong) {
      return (
        <strong key={index} className="font-semibold text-[#0B132B]">
          {run.text}
        </strong>
      );
    }

    if ('email' in run) {
      return (
        <a key={index} href={`mailto:${run.email}`} className={PAPER_LINK_CLASS}>
          {run.text}
        </a>
      );
    }

    if ('href' in run) {
      if (run.external) {
        return (
          <a
            key={index}
            href={run.href}
            target="_blank"
            rel="noopener noreferrer"
            className={PAPER_LINK_CLASS}
          >
            {run.text}
          </a>
        );
      }

      return (
        <Link key={index} href={run.href} className={PAPER_LINK_CLASS}>
          {run.text}
        </Link>
      );
    }

    return null;
  });
}

function TermsBlockRenderer({ block }: { block: TermsBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p className="font-body text-[15.5px] sm:text-base leading-[1.68] text-[rgba(11,19,43,0.86)] text-pretty tabular-nums">
          {renderTextRuns(block.runs)}
        </p>
      );

    case 'list':
      return (
        <ul className="space-y-3.5 pl-5 list-disc marker:text-[rgba(11,19,43,0.45)]">
          {block.items.map((itemRuns, itemIdx) => (
            <li
              key={itemIdx}
              className="font-body text-[15.5px] sm:text-base leading-[1.68] text-[rgba(11,19,43,0.86)] text-pretty tabular-nums"
            >
              {renderTextRuns(itemRuns)}
            </li>
          ))}
        </ul>
      );

    case 'comparison':
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 py-6 border-y border-[rgba(11,19,43,0.14)]">
          {block.items.map((item) => (
            <div key={item.title} className="space-y-3">
              <div className="space-y-0.5">
                <h3 className="font-display text-lg md:text-xl font-semibold text-[#0B132B] text-balance">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-[rgba(11,19,43,0.65)] tabular-nums">
                  {item.subtitle}
                </p>
              </div>
              <p className="font-body text-[15.5px] sm:text-base leading-[1.65] text-[rgba(11,19,43,0.86)] text-pretty tabular-nums">
                {item.description}
              </p>
              <dl className="pt-2 border-t border-[rgba(11,19,43,0.10)] divide-y divide-[rgba(11,19,43,0.10)] text-sm">
                {item.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-2 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-[rgba(11,19,43,0.65)] shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-medium text-[#0B132B] tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      );

    case 'travelModes':
      return (
        <div className="border-y border-[rgba(11,19,43,0.14)] divide-y divide-[rgba(11,19,43,0.12)]">
          {block.items.map((rule) => (
            <div key={rule.mode} className="py-5 space-y-3">
              <div className="space-y-1">
                <h3 className="font-display text-lg md:text-xl font-semibold text-[#0B132B] text-balance">
                  {rule.mode}
                </h3>
                <p className="font-body text-[15.5px] sm:text-base leading-[1.65] text-[rgba(11,19,43,0.86)] text-pretty tabular-nums">
                  {rule.summary}
                </p>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-sm">
                <div className="space-y-0.5">
                  <dt className="font-semibold text-[#0B132B]">Covered</dt>
                  <dd className="text-[rgba(11,19,43,0.82)] leading-relaxed tabular-nums">
                    {rule.covered}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="font-semibold text-[#0B132B]">Not covered</dt>
                  <dd className="text-[rgba(11,19,43,0.82)] leading-relaxed tabular-nums">
                    {rule.notCovered}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      );

    case 'note':
      return (
        <div className="border-l-2 border-[#E35619] pl-4 py-1 space-y-1">
          <p className="text-sm font-semibold text-[#0B132B]">{block.label}</p>
          <p className="font-body text-[15.5px] sm:text-base leading-[1.65] text-[rgba(11,19,43,0.86)] text-pretty tabular-nums">
            {renderTextRuns(block.runs)}
          </p>
        </div>
      );
  }
}

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        id="terms-hero"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Terms and conditions', href: '/terms' },
        ]}
        title="Terms and conditions"
        lead={
          <>
            What you agree to when you join a youth exchange or training course
            with {ORION_ORG.legalName}, set out in plain words. Individual
            project infopacks, such as{' '}
            <Link
              href="/open-calls/the-financial-blueprint/infopack"
              className="text-[#F8F9FA] underline decoration-[rgba(248,249,250,0.45)] underline-offset-4 hover:decoration-[#E35619] transition-colors"
            >
              The Financial Blueprint infopack
            </Link>
            , may add specific dates, age brackets, packing guidance, and travel
            caps on top of these general terms.
          </>
        }
        aside={
          <aside
            aria-label="Document details"
            className="border-t border-[rgba(248,249,250,0.16)] text-xs text-[rgba(248,249,250,0.85)]"
          >
            <dl className="divide-y divide-[rgba(248,249,250,0.14)]">
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[rgba(248,249,250,0.68)] shrink-0">
                  Organisation
                </dt>
                <dd className="text-right text-[#F8F9FA] font-medium">
                  {ORION_ORG.legalName}
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[rgba(248,249,250,0.68)] shrink-0">
                  Home base
                </dt>
                <dd className="text-right text-[#F8F9FA]">{ORION_ORG.seat}</dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[rgba(248,249,250,0.68)] shrink-0">
                  Applies to
                </dt>
                <dd className="text-right text-[#F8F9FA]">
                  Youth exchanges and training courses
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[rgba(248,249,250,0.68)] shrink-0">
                  Questions
                </dt>
                <dd className="text-right">
                  <a
                    href={`mailto:${ORION_ORG.email}`}
                    className="text-[#F8F9FA] underline decoration-[rgba(248,249,250,0.45)] underline-offset-4 hover:decoration-[#E35619] transition-colors"
                  >
                    {ORION_ORG.email}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        }
      />

      <MotionTrailDivider from="navy" to="paper" className="print:hidden" />

      <div className="bg-[#F7F5F0] text-[#0B132B] py-12 sm:py-16">
        <Container>
          {/* At a glance: open hairline-divided ledger */}
          <section
            id="at-a-glance"
            className="pb-12 sm:pb-16 border-b border-[rgba(11,19,43,0.14)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
              <h2 className="type-h2 text-[#0B132B] text-balance">
                At a glance
              </h2>
              <p className="text-xs sm:text-sm text-[rgba(11,19,43,0.65)] tabular-nums">
                {TERMS_LAST_UPDATED_LABEL}
              </p>
            </div>
            <p className="font-body text-[15.5px] sm:text-base leading-[1.68] text-[rgba(11,19,43,0.86)] max-w-[68ch] mb-6 text-pretty">
              Five essentials before you apply. The full terms below explain how
              every rule works in practice.
            </p>
            <ol className="divide-y divide-[rgba(11,19,43,0.12)] border-y border-[rgba(11,19,43,0.14)]">
              {TERMS_AT_A_GLANCE.map((item) => (
                <li
                  key={item.number}
                  className="py-4 grid grid-cols-1 sm:grid-cols-[2.75rem_minmax(0,1fr)_auto] items-baseline gap-2 sm:gap-5"
                >
                  <span className="text-sm font-display font-semibold tabular-nums text-[rgba(11,19,43,0.62)]">
                    {item.number}
                  </span>
                  <p className="font-body text-[15.5px] sm:text-base leading-[1.65] text-[#0B132B] text-pretty tabular-nums">
                    {item.text}
                  </p>
                  <a
                    href={`#${item.targetId}`}
                    className={`${PAPER_LINK_CLASS} text-sm shrink-0 tabular-nums`}
                  >
                    {item.targetLabel}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* 12-column reading grid */}
          <div className="pt-12 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3 lg:sticky lg:top-[calc(var(--orion-nav-h)+1.5rem)] lg:self-start">
              <TermsToc
                items={TERMS_TOC_ITEMS}
                contactEmail={ORION_ORG.email}
              />
            </div>

            <div className="lg:col-span-9">
              <article id="terms-article" className="max-w-[68ch] space-y-14 sm:space-y-16">
                {TERMS_SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    tabIndex={-1}
                    className="scroll-mt-[calc(var(--orion-nav-h)+1.5rem)] pt-10 first:pt-0 border-t first:border-t-0 border-[rgba(11,19,43,0.12)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-4 space-y-5"
                  >
                    <h2 className="type-h2 text-[#0B132B] text-balance flex items-baseline gap-3.5">
                      <span className="text-sm font-display font-semibold text-[rgba(11,19,43,0.62)] tabular-nums shrink-0">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </h2>
                    <div className="space-y-5">
                      {section.blocks.map((block, blockIdx) => (
                        <TermsBlockRenderer key={blockIdx} block={block} />
                      ))}
                    </div>
                  </section>
                ))}
              </article>
            </div>
          </div>

          {/* Closing hairline-topped related links strip */}
          <div className="mt-16 pt-8 border-t border-[rgba(11,19,43,0.14)] flex flex-col md:flex-row md:items-baseline md:justify-between gap-6">
            <div className="space-y-1">
              <p className="font-display text-base font-semibold text-[#0B132B]">
                Questions about these terms?
              </p>
              <p className="text-sm text-[rgba(11,19,43,0.78)]">
                Reach {ORION_ORG.legalName} directly at{' '}
                <a
                  href={`mailto:${ORION_ORG.email}`}
                  className={PAPER_LINK_CLASS}
                >
                  {ORION_ORG.email}
                </a>
                .
              </p>
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <li>
                <Link href="/privacy" className={PAPER_LINK_CLASS}>
                  Privacy &amp; Data Protection
                </Link>
              </li>
              <li>
                <Link href="/projects" className={PAPER_LINK_CLASS}>
                  Projects &amp; Open Calls
                </Link>
              </li>
              <li>
                <Link href="/partners" className={PAPER_LINK_CLASS}>
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className={PAPER_LINK_CLASS}>
                  Contact &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>
        </Container>
      </div>

      <MotionTrailDivider from="paper" to="navy" className="print:hidden" />

      <section
        id="eu-funding"
        aria-labelledby="eu-funding-heading"
        className="scroll-mt-[calc(var(--orion-nav-h)+1.5rem)] bg-[#0B132B] text-[#F8F9FA] py-14 sm:py-16 border-t border-[rgba(248,249,250,0.12)] print:bg-[#0B132B] print:[print-color-adjust:exact]"
      >
        <Container>
          <div className="max-w-[68ch] space-y-4">
            <Image
              src="/eu-cofunded-white.png"
              alt="Co-funded by the European Union"
              width={300}
              height={48}
              className="h-9 sm:h-10 w-auto"
            />
            <h2 id="eu-funding-heading" className="type-h2 text-[#F8F9FA]">
              Co-funded by the European Union
            </h2>
            <p className="font-body text-[15.5px] sm:text-base leading-[1.68] text-[rgba(248,249,250,0.84)] text-pretty">
              Funded by the European Union. Views and opinions expressed are
              however those of the author(s) only and do not necessarily reflect
              those of the European Union or the European Education and Culture
              Executive Agency (EACEA). Neither the European Union nor the
              granting authority can be held responsible for them.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
