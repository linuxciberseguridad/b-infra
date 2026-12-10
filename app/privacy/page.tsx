'use client';

import React from 'react';
import { useBwp } from '@/lib/bwp-context';

export default function PrivacyPage() {
  const { locale } = useBwp();
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-6">
      <p className="text-xs font-mono text-[#34483B]">BWP SOFTWARE · PRIVACY POLICY</p>
      <h1 className="text-3xl font-extrabold text-[#212824]">
        {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
      </h1>
      <div className="space-y-4 text-sm text-[#59645D] leading-relaxed">
        <p>
          {locale === 'es'
            ? '1. Privacidad de planos arquitectónicos: BWP InfraDesign Studio almacena los archivos de proyectos y planos arquitectónicos localmente en la estación Windows del usuario mediante bases de datos SQLite. El servidor web de BWP Software no solicita ni transfiere los planos de tus clientes para validar licencias.'
            : '1. Architectural Blueprint Privacy: BWP InfraDesign Studio stores project files and architectural floor plans locally on the user’s Windows workstation via SQLite databases. The BWP Software web portal never uploads or transfers client blueprints to validate licenses.'}
        </p>
        <p>
          {locale === 'es'
            ? '2. Datos comerciales y de soporte: Únicamente recopilamos la información corporativa estrictamente necesaria (nombre, empresa, correo electrónico, país y plan seleccionado) para gestionar solicitudes de licencia, emitir tokens de activación y atender tickets de soporte técnico.'
            : '2. Commercial & Support Data: We collect only strictly necessary corporate contact details (name, company, email, country, and selected plan) to process license requests, issue activation tokens, and resolve technical support tickets.'}
        </p>
      </div>
    </div>
  );
}
