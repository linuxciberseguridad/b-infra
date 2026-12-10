'use client';

import React from 'react';
import { useBwp } from '@/lib/bwp-context';

export default function TermsPage() {
  const { locale } = useBwp();
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-6">
      <p className="text-xs font-mono text-[#34483B]">BWP SOFTWARE · TERMS OF SERVICE</p>
      <h1 className="text-3xl font-extrabold text-[#212824]">
        {locale === 'es' ? 'Términos de Servicio del Portal Oficial' : 'Official Portal Terms of Service'}
      </h1>
      <div className="space-y-4 text-sm text-[#59645D] leading-relaxed">
        <p>
          {locale === 'es'
            ? '1. Finalidad del portal: Este sitio web oficial es operado por BWP Software para presentar, documentar, comercializar y distribuir de forma autorizada la aplicación de escritorio BWP InfraDesign Studio.'
            : '1. Portal Purpose: This official website is operated by BWP Software to present, document, commercialize, and distribute authorized installers for the BWP InfraDesign Studio desktop application.'}
        </p>
        <p>
          {locale === 'es'
            ? '2. Precios y vigencia: Los planes publicados en dólares estadounidenses (US$99.99 por 6 meses, US$189.99 por 1 año y US$278.99 por 3 años) corresponden al período total contratado.'
            : '2. Pricing & Term Validity: Published USD plans (US$99.99 for 6 months, US$189.99 for 1 year, and US$278.99 for 3 years) cover the entire contracted period.'}
        </p>
      </div>
    </div>
  );
}
