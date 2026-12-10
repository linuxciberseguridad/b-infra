'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { INDUSTRIES_DATA } from '@/lib/bwp-catalog';
import { ArrowLeft, Check, ShieldAlert, ArrowRight } from 'lucide-react';

export default function IndustryDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : 'hospitality';
  const { locale, openLicenseModal } = useBwp();

  const ind = INDUSTRIES_DATA.find((i) => i.slug === slug) ?? INDUSTRIES_DATA[0];

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#59645D] hover:text-[#212824]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{locale === 'es' ? 'Volver a todos los sectores' : 'Back to all industries'}</span>
          </Link>
          <p className="text-xs font-mono text-[#34483B]">
            BWP INFRADESIGN STUDIO · {ind.slug.toUpperCase()}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es' ? ind.nameEs : ind.nameEn}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl">
            {locale === 'es' ? ind.subtitleEs : ind.subtitleEn}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#E1E7DF] bg-[#212824]">
              <div className="aspect-video">
                <img
                  src={ind.imageUrl}
                  alt={locale === 'es' ? ind.nameEs : ind.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#212824]">
                {locale === 'es'
                  ? 'Infraestructura tecnológica que se puede planificar'
                  : 'Technology Infrastructure You Can Plan'}
              </h2>
              <ul className="space-y-3 text-sm text-[#59645D]">
                {(locale === 'es' ? ind.infrastructureEs : ind.infrastructureEn).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34483B] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#34483B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#212824]">
                  {locale === 'es'
                    ? 'Verificación técnica y normativa del sector'
                    : 'Technical Verification & Regulatory Notice'}
                </h3>
                <p className="text-xs text-[#59645D] leading-relaxed">
                  {locale === 'es' ? ind.verificationNoteEs : ind.verificationNoteEn}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Tipologías de edificios aplicables' : 'Applicable Building Typologies'}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#59645D]">
                {(locale === 'es' ? ind.applicationsEs : ind.applicationsEn).map((app, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#34483B]">0{i + 1}.</span>
                    <span className="font-medium text-[#212824]">{app}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#E1E7DF]">
                <button
                  type="button"
                  onClick={() => openLicenseModal('plan-1y')}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors"
                >
                  {locale === 'es' ? 'Solicitar licencia para proyectos del sector' : 'Request license for this sector'}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5 space-y-2.5">
              <h3 className="text-xs font-mono font-semibold text-[#34483B]">
                {locale === 'es' ? 'EXPLORAR OTROS SECTORES' : 'EXPLORE OTHER SECTORS'}
              </h3>
              {INDUSTRIES_DATA.filter((o) => o.slug !== ind.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/industries/${other.slug}`}
                  className="flex items-center justify-between text-xs font-medium text-[#212824] hover:text-[#34483B] py-1"
                >
                  <span>{locale === 'es' ? other.nameEs : other.nameEn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
