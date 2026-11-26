import React from 'react';
import { Metadata } from 'next';
import { DentiSaludTratamientosPage } from '@/components/dentisalud/TratamientosPage';

export const metadata: Metadata = {
  title: {
    absolute: 'Tratamientos Odontológicos en Belgrano | DentiSalud Group',
  },
  description: 'Implantes, diseño de sonrisa, blanqueamiento, ortodoncia, arreglo de caries, urgencias y más. Tratamientos odontológicos en Belgrano con atención personalizada.',
  alternates: {
    canonical: 'https://dentisaludgroup.com.ar/tratamientos',
  },
  openGraph: {
    title: 'Tratamientos Odontológicos en Belgrano | DentiSalud Group',
    description: 'Implantes, diseño de sonrisa, blanqueamiento, ortodoncia, arreglo de caries, urgencias y más. Tratamientos odontológicos en Belgrano con atención personalizada.',
    url: 'https://dentisaludgroup.com.ar/tratamientos',
    siteName: 'DentiSalud Group',
    locale: 'es_AR',
    type: 'website',
  },
};

export default function RootTratamientosPage() {
  return <DentiSaludTratamientosPage basePath="" />;
}
