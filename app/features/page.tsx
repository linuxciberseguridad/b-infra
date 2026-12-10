'use client';

import React from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { FEATURE_MODULES } from '@/lib/bwp-catalog';
import { ArrowRight, Check } from 'lucide-react';

export default function FeaturesIndexPage() {
  const { locale, openLicenseModal } = useBwp();

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            BWP INFRADESIGN STUDIO · {locale === 'es' ? '9 MÓDULOS DE INGENIERÍA' : '9 ENGINEERING MODULES'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es'
              ? 'Funcionalidades y módulos especializados'
              : 'Specialized Engineering Modules & Features'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es'
              ? 'Explora en detalle cada módulo de BWP InfraDesign Studio: desde la planimetría arquitectónica 2D y modelado 3D hasta el cálculo de presupuesto PoE, mapas de calor RF, videovigilancia, control de acceso y validación de ingeniería.'
              : 'Explore every BWP InfraDesign Studio module in detail: from 2D architectural floor plans and 3D modeling to PoE budget calculations, RF heatmaps, video surveillance, access control, and engineering validation.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {FEATURE_MODULES.map((mod) => (
            <div
              key={mod.slug}
              className="rounded-xl border border-[#E1E7DF] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-mono text-[#34483B]">
                  {locale === 'es' ? mod.kickerEs : mod.kickerEn}
                </div>
                <h2 className="text-2xl font-bold text-[#212824]">
                  {locale === 'es' ? mod.titleEs : mod.titleEn}
                </h2>
                <p className="text-sm text-[#59645D] leading-relaxed">
                  {locale === 'es' ? mod.summaryEs : mod.summaryEn}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#212824]">
                  {(locale === 'es' ? mod.capabilitiesEs : mod.capabilitiesEn).slice(0, 4).map((cap, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#34483B] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 flex items-center gap-4">
                  <Link
                    href={`/features/${mod.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors"
                  >
                    <span>{locale === 'es' ? 'Abrir página del módulo' : 'Open module page'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-video rounded-lg overflow-hidden border border-[#E1E7DF] bg-[#212824]">
                  <img
                    src={mod.imageUrl}
                    alt={locale === 'es' ? mod.titleEs : mod.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
