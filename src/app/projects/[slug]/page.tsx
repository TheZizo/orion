import React from 'react';
import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getProjects, getProjectBySlug, ORION_ORG } from '@/lib/orionData';
import { ProjectDetailView } from '@/components/projects/ProjectDetailView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getProjects().filter(
    (p) => p.slug !== 'the-financial-blueprint'
  );
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const pageTitle = `${project.title} (${project.country})`;

  return {
    title: pageTitle,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${pageTitle} — Orion`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: 'article',
      images: project.gallery[0]
        ? [{ url: project.gallery[0].src, alt: project.gallery[0].alt }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} — Orion`,
      description: project.summary,
      images: project.gallery[0] ? [project.gallery[0].src] : undefined,
    },
  };
}

export default async function ProjectSlugPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === 'the-financial-blueprint') {
    redirect('/open-calls/the-financial-blueprint/infopack');
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.orionyouth.eu'
  ).replace(/\/$/, '');
  const cleanLocationName =
    project.locationLabel && !project.locationLabel.includes('TBA')
      ? project.locationLabel
      : `${project.country} (Exact venue TBA)`;

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: project.title,
    description: project.summary,
    startDate: project.startDate,
    endDate: project.endDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: cleanLocationName,
      address: {
        '@type': 'PostalAddress',
        addressCountry: project.country,
      },
    },
    ...(project.gallery[0]
      ? {
          image: project.gallery[0].src.startsWith('http')
            ? project.gallery[0].src
            : `${siteUrl}${project.gallery[0].src}`,
        }
      : {}),
    organizer: {
      '@type': 'Organization',
      name: ORION_ORG.legalName,
      url: siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <ProjectDetailView project={project} />
    </>
  );
}
