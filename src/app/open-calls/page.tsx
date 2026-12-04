import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { getOpenCalls } from '@/lib/orionData';
import { PageHeader } from '@/components/ui/PageHeader';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { OpenCallsDirectory } from '@/components/open-calls/OpenCallsDirectory';

export const metadata: Metadata = {
  title: 'Open Calls — Funded Erasmus+ Youth Exchanges',
  description:
    'Explore fully funded Erasmus+ youth exchanges and training courses open to legal residents of partner countries.',
  alternates: {
    canonical: '/open-calls',
  },
  openGraph: {
    title: 'Open Calls — Funded Erasmus+ Youth Exchanges — Orion',
    description:
      'Explore fully funded Erasmus+ youth exchanges and training courses open to legal residents of partner countries.',
    url: '/open-calls',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Open Calls — Funded Erasmus+ Youth Exchanges — Orion',
    description:
      'Explore fully funded Erasmus+ youth exchanges and training courses open to legal residents of partner countries.',
  },
};

export default function OpenCallsPage() {
  const calls = getOpenCalls();

  return (
    <>
      <PageHeader
        className="!border-b-0"
        eyebrow="Open calls"
        title="Find your next trajectory."
        lead="Explore fully funded Erasmus+ mobilities organised by Orion and accredited partners, open to legal residents of each project’s partner countries regardless of citizenship."
      />
      <MotionTrailDivider from="navy" to="offwhite" height={56} />

      <Section tone="light" spacing="lg">
        <Container>
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-[rgba(11,19,43,0.60)]">
                Loading calls...
              </div>
            }
          >
            <OpenCallsDirectory initialCalls={calls} />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
