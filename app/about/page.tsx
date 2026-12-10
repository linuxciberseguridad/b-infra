'use client';

import React from 'react';
import { useBwp } from '@/lib/bwp-context';

export default function AboutPage() {
  const { locale } = useBwp();

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            ABOUT BWP SOFTWARE · CREATED BY BRYAN CARCAMO
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es' ? 'Acerca de BWP InfraDesign Studio' : 'About BWP InfraDesign Studio'}
          </h1>
          <p className="text-base text-[#59645D] leading-relaxed">
            Engineering the Connected World.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-6 space-y-6 text-sm text-[#59645D] leading-relaxed">
          <p>
            {locale === 'es'
              ? 'BWP InfraDesign Studio, creado por Bryan Carcamo y desarrollado bajo la firma BWP Software, nace con la misión de dotar a ingenieros de redes, telecomunicaciones, integradores de seguridad electrónica y arquitectos de una plataforma visual dedicada exclusivamente a la infraestructura tecnológica de los edificios.'
              : 'BWP InfraDesign Studio, created by Bryan Carcamo and developed under BWP Software, was built to equip network engineers, telecommunications specialists, electronic security integrators, and architects with a visual engineering studio dedicated exclusively to in-building technology infrastructure.'}
          </p>
          <p>
            {locale === 'es'
              ? 'Nuestra filosofía combina precisión geométrica en 2D, inspección espacial en 3D, validación preventiva de ingeniería y documentación técnica automatizada, manteniendo siempre la privacidad local de los planos y proyectos del cliente.'
              : 'Our engineering philosophy unifies 2D geometric precision, 3D spatial inspection, preventive engineering validation, and automated technical submittals while safeguarding local privacy for client blueprints and projects.'}
          </p>
        </div>
      </section>
    </div>
  );
}
