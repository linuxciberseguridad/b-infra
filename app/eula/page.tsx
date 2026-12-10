'use client';

import React from 'react';
import { useBwp } from '@/lib/bwp-context';

export default function EulaPage() {
  const { locale } = useBwp();
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-6">
      <p className="text-xs font-mono text-[#34483B]">BWP SOFTWARE · END-USER LICENSE AGREEMENT</p>
      <h1 className="text-3xl font-extrabold text-[#212824]">
        {locale === 'es'
          ? 'Acuerdo de Licencia de Usuario Final (EULA) — BWP InfraDesign Studio'
          : 'End-User License Agreement (EULA) — BWP InfraDesign Studio'}
      </h1>
      <div className="space-y-4 text-sm text-[#59645D] leading-relaxed">
        <p>
          {locale === 'es'
            ? '1. Concesión de licencia: BWP Software otorga al titular una licencia limitada, no exclusiva e intransferible para instalar y ejecutar BWP InfraDesign Studio en estaciones Windows de 64 bits durante el plazo contratado (6 meses, 1 año o 3 años).'
            : '1. License Grant: BWP Software grants the licensee a limited, non-exclusive, non-transferable right to install and run BWP InfraDesign Studio on 64-bit Windows workstations during the contracted term (6 months, 1 year, or 3 years).'}
        </p>
        <p>
          {locale === 'es'
            ? '2. Alcance de ingeniería y responsabilidad profesional: Las herramientas de predicción RF, cálculo de metraje y validación de ingeniería de BWP InfraDesign Studio son instrumentos de diseño preliminar. No sustituyen las mediciones reales en sitio (site survey), la certificación instrumental de cableado ni las aprobaciones normativas o firmas de ingeniería requeridas por la legislación local.'
            : '2. Engineering Scope & Professional Responsibility: RF prediction, cable metering, and engineering validation tools inside BWP InfraDesign Studio are preliminary design aids. They do not replace on-site physical surveys, field cable certification testing, or licensed engineering sign-offs mandated by local building codes.'}
        </p>
        <p>
          {locale === 'es'
            ? '3. Propiedad intelectual: BWP InfraDesign Studio es propiedad intelectual de BWP Software (Created by Bryan Carcamo). Queda prohibida la ingeniería inversa, redistribución no autorizada del instalador o manipulación de los tokens criptográficos de activación.'
            : '3. Intellectual Property: BWP InfraDesign Studio is the intellectual property of BWP Software (Created by Bryan Carcamo). Reverse engineering, unauthorized installer redistribution, or tampering with cryptographic activation tokens is strictly prohibited.'}
        </p>
      </div>
    </div>
  );
}
