'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { FEATURE_MODULES } from '@/lib/bwp-catalog';
import { ArrowLeft, Check, Info, ArrowRight } from 'lucide-react';

export default function FeatureDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '2d-design';
  const { locale, openLicenseModal } = useBwp();

  const mod = FEATURE_MODULES.find((m) => m.slug === slug) ?? FEATURE_MODULES[0];

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#59645D] hover:text-[#212824]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{locale === 'es' ? 'Volver a todas las funcionalidades' : 'Back to all features'}</span>
          </Link>

          <p className="text-xs font-mono text-[#34483B]">
            {locale === 'es' ? mod.kickerEs : mod.kickerEn}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es' ? mod.titleEs : mod.titleEn}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es' ? mod.summaryEs : mod.summaryEn}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#E1E7DF] bg-[#212824] p-2">
              <div className="aspect-video rounded-lg overflow-hidden">
                <img
                  src={mod.imageUrl}
                  alt={locale === 'es' ? mod.titleEs : mod.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#34483B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#212824]">
                  {locale === 'es' ? 'Nota técnica y alcance de ingeniería' : 'Technical Note & Engineering Scope'}
                </h2>
                <p className="text-xs text-[#59645D] leading-relaxed">
                  {locale === 'es' ? mod.technicalNotesEs : mod.technicalNotesEn}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#212824]">
                {locale === 'es' ? 'Capacidades verificadas en el módulo' : 'Verified Module Capabilities'}
              </h2>
              <ul className="space-y-3 text-sm text-[#59645D]">
                {(locale === 'es' ? mod.capabilitiesEs : mod.capabilitiesEn).map((cap, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34483B] shrink-0 mt-1" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#E1E7DF] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openLicenseModal('plan-1y')}
                  className="px-4 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors"
                >
                  {locale === 'es' ? 'Obtener licencia con este módulo' : 'Get license including this module'}
                </button>
                <Link
                  href="/docs"
                  className="px-4 py-2.5 rounded-lg border border-[#E1E7DF] text-xs font-semibold text-[#212824] hover:border-[#212824]"
                >
                  {locale === 'es' ? 'Consultar documentación' : 'Read documentation'}
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5 space-y-3">
              <h3 className="text-xs font-mono font-semibold text-[#34483B]">
                {locale === 'es' ? 'OTROS MÓDULOS DE LA PLATAFORMA' : 'OTHER PLATFORM MODULES'}
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {FEATURE_MODULES.filter((m) => m.slug !== mod.slug).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/features/${other.slug}`}
                    className="flex items-center justify-between text-xs font-medium text-[#212824] hover:text-[#34483B] py-1"
                  >
                    <span>{locale === 'es' ? other.titleEs : other.titleEn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
