import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { TREATMENTS } from '@/data/dentisalud-data';
import { DentiSaludTratamientoDetailPage } from '@/components/dentisalud/TratamientoDetailPage';

interface PageProps {
  params: Promise<{
    treatmentSlug: string;
  }>;
}

export async function generateStaticParams() {
  return TREATMENTS.map((t) => ({ treatmentSlug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { treatmentSlug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === treatmentSlug);

  if (!treatment) {
    return { title: 'Tratamiento No Encontrado' };
  }

  const cleanTitle = treatment.metaTitle.replace(/\s*\|\s*DentiSalud Group.*/i, '').trim();

  return {
    title: {
      absolute: `${cleanTitle} | DentiSalud Group`,
    },
    description: treatment.metaDescription,
    alternates: {
      canonical: `https://dentisaludgroup.com.ar/tratamientos/${treatment.slug}`,
    },
    openGraph: {
      title: `${cleanTitle} | DentiSalud Group`,
      description: treatment.metaDescription,
      url: `https://dentisaludgroup.com.ar/tratamientos/${treatment.slug}`,
      siteName: 'DentiSalud Group',
      locale: 'es_AR',
      type: 'website',
    },
  };
}

export default async function RootTreatmentDetailPage({ params }: PageProps) {
  const { treatmentSlug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === treatmentSlug);

  if (!treatment) {
    notFound();
  }

  return <DentiSaludTratamientoDetailPage treatment={treatment} basePath="" />;
}
