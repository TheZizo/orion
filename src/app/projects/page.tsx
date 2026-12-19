import React from 'react';
import { Metadata } from 'next';
import { getProjects } from '@/lib/orionData';
import { PageHeader } from '@/components/ui/PageHeader';
import { MotionTrailDivider } from '@/components/motifs/MotionTrailDivider';
import { ProjectsArchive } from '@/components/projects/ProjectsArchive';

export const metadata: Metadata = {
  title: 'Projects & Open Calls — Erasmus+ Youth Exchanges',
  description:
    'Active open calls and completed Erasmus+ youth exchanges organised and partnered by Orion Fiatalok Informális Csoportja from Debrecen.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects & Open Calls — Erasmus+ Youth Exchanges — Orion',
    description:
      'Active open calls and completed Erasmus+ youth exchanges organised and partnered by Orion Fiatalok Informális Csoportja from Debrecen.',
    url: '/projects',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects & Open Calls — Erasmus+ Youth Exchanges — Orion',
    description:
      'Active open calls and completed Erasmus+ youth exchanges organised and partnered by Orion Fiatalok Informális Csoportja from Debrecen.',
  },
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div>
      <PageHeader
        className="!border-b-0"
        eyebrow="Projects and open calls"
        title="Active and past exchanges"
        lead="Fully funded Erasmus+ youth exchanges organised and partnered by Orion Fiatalok Informális Csoportja from Debrecen."
      />
      <MotionTrailDivider from="navy" to="offwhite" height={56} />

      <div className="bg-[#F8F9FA] text-[#0B132B] py-16 md:py-24">
        <div className="container-orion">
          <ProjectsArchive initialProjects={projects} />
        </div>
      </div>
    </div>
  );
}
