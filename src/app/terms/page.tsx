import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { TermsExplorer } from '@/components/terms/TermsExplorer';
import { ORION_ORG } from '@/lib/orionData';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'The rules of Orion Erasmus+ youth exchanges: eligibility, funding, travel reimbursement, accommodation, safety, code of conduct, and EU co-funding statement.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms and Conditions | Orion',
    description:
      'The rules of Orion Erasmus+ youth exchanges: eligibility, funding, travel reimbursement, accommodation, safety, code of conduct, and EU co-funding statement.',
    url: '/terms',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms and Conditions | Orion',
    description:
      'The rules of Orion Erasmus+ youth exchanges: eligibility, funding, travel reimbursement, accommodation, safety, code of conduct, and EU co-funding statement.',
  },
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Terms and conditions', href: '/terms' },
        ]}
        eyebrow="Terms and conditions"
        title="The rules of our youth exchanges"
        lead="Our network standard for Erasmus+ youth exchanges organised or partnered by Orion Fiatalok Informális Csoportja. Individual project infopacks can add specific dates, packing lists and travel plans on top of these terms."
        aside={
          <div className="border border-[rgba(248,249,250,0.18)] p-5 text-xs text-[rgba(248,249,250,0.85)] space-y-2 tabular-nums">
            <div className="font-semibold text-[#F8F9FA]">Network Standard</div>
            <div className="text-[rgba(248,249,250,0.75)]">
              Orion Fiatalok Informális Csoportja
            </div>
            <div className="text-[rgba(248,249,250,0.68)]">
              12 sections covering participation &amp; travel
            </div>
          </div>
        }
      />

      <Section tone="light" spacing="lg">
        <Container>
          <div className="space-y-16 md:space-y-20">
            <TermsExplorer />

            {/* Privacy & EU Co-Funding Notice Band */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
              {/* Privacy notice card */}
              <section
                id="privacy-notice"
                aria-labelledby="terms-privacy-heading"
                className="lg:col-span-6 bg-white border border-[rgba(11,19,43,0.14)] p-6 sm:p-8 space-y-3"
              >
                <h2
                  id="terms-privacy-heading"
                  className="type-h3 text-[#0B132B]"
                >
                  Privacy: contact and applications
                </h2>
                <p className="text-sm text-[rgba(11,19,43,0.80)] leading-relaxed">
                  When you use our contact or partner forms, your name, email address and message come to our coordination desk by encrypted email (delivered via Resend) and we use them only to reply. Applications for exchanges are collected through the{' '}
                  <a
                    href={ORION_ORG.gatewayPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B132B] underline underline-offset-4 hover:text-[#E35619] transition-colors"
                  >
                    Coyote Network Portal (coyotenetwork.eu)
                  </a>{' '}
                  or designated partner forms strictly for participant selection and Erasmus+ administration.
                </p>
                <p className="text-sm text-[rgba(11,19,43,0.80)] leading-relaxed">
                  To see or delete your data, write to{' '}
                  <a
                    href={`mailto:${ORION_ORG.email}`}
                    className="font-semibold text-[#0B132B] underline decoration-[#E35619] underline-offset-4 hover:text-[#E35619] transition-colors"
                  >
                    {ORION_ORG.email}
                  </a>{' '}
                  or read our full{' '}
                  <Link
                    href="/privacy"
                    className="font-semibold text-[#0B132B] underline underline-offset-4 hover:text-[#E35619] transition-colors"
                  >
                    Privacy &amp; Data Protection notice
                  </Link>
                  .
                </p>
              </section>

              {/* EU Funding Disclaimer (#eu-funding target for Footer EU emblem) */}
              <section
                id="eu-funding"
                aria-labelledby="eu-funding-heading"
                className="lg:col-span-6 scroll-mt-28 bg-[#0B132B] text-[#F8F9FA] border border-[rgba(248,249,250,0.12)] border-t-2 border-t-[#E35619] p-6 sm:p-8 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <Image
                    src="/eu-cofunded-white.png"
                    alt="Co-funded by the European Union"
                    width={300}
                    height={48}
                    className="h-9 sm:h-10 w-auto"
                  />
                  <h2
                    id="eu-funding-heading"
                    className="type-h3 text-[#F8F9FA]"
                  >
                    Co-funded by the European Union
                  </h2>
                  <p className="text-sm text-[rgba(248,249,250,0.82)] leading-relaxed">
                    Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA). Neither the European Union nor the granting authority can be held responsible for them.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
