import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { TwoModeContactForm } from '@/components/contact/TwoModeContactForm';
import { PARTICIPANT_FAQS } from '@/components/contact/ParticipantFaq';

export const metadata: Metadata = {
  title: 'Contact & Erasmus+ FAQ',
  description:
    'Direct lines to Orion Fiatalok Informális Csoportja in Debrecen, Hungary. Ask questions about applying or establish Erasmus+ consortium partnerships.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact & Erasmus+ FAQ — Orion',
    description:
      'Direct lines to Orion Fiatalok Informális Csoportja in Debrecen, Hungary. Ask questions about applying or establish Erasmus+ consortium partnerships.',
    url: '/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Erasmus+ FAQ — Orion',
    description:
      'Direct lines to Orion Fiatalok Informális Csoportja in Debrecen, Hungary. Ask questions about applying or establish Erasmus+ consortium partnerships.',
  },
};

export default function ContactPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PARTICIPANT_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {/* Editorial Shared PageHeader */}
      <PageHeader
        className="!border-b-0"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
        eyebrow="Communications & dispatch"
        title="Open lines to Debrecen"
        lead="Whether you are taking your very first step onto an international train or drafting an Erasmus+ consortium agreement, our team in Debrecen is here to guide the way."
        aside={
          <div className="bg-[#111D3B]/65 backdrop-blur-md border border-[rgba(248,249,250,0.14)] border-t-[rgba(248,249,250,0.22)] p-5 text-xs text-[rgba(248,249,250,0.85)] space-y-2 tabular-nums">
            <div className="font-semibold text-[#F8F9FA]">Direct Dispatch</div>
            <div className="text-[rgba(248,249,250,0.85)]">zeid@orionyouth.eu</div>
            <div className="text-[rgba(248,249,250,0.7)]">Participants: ~24–48 hours</div>
            <div className="text-[rgba(248,249,250,0.7)]">Partners: ~2–3 business days</div>
          </div>
        }
      />
      <MotionTrailDivider from="navy" to="offwhite" height={56} />

      {/* Daylight Content Canvas */}
      <div className="bg-[#F8F9FA] text-[#0B132B] py-16 md:py-24">
        <div className="container-orion">
          <Suspense
            fallback={
              <div className="py-12 text-sm text-[rgba(11,19,43,0.70)]">
                Loading contact form...
              </div>
            }
          >
            <TwoModeContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
