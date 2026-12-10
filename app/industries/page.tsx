'use client';

import React from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { INDUSTRIES_DATA } from '@/lib/bwp-catalog';
import { ArrowRight, Check } from 'lucide-react';

export default function IndustriesPage() {
  const { locale } = useBwp();

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            INDUSTRIES & ARCHITECTURAL SECTORS
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es'
              ? 'Sectores y tipos de arquitectura'
              : 'Industries & Architectural Building Types'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es'
              ? 'Aplicaciones de BWP InfraDesign Studio según la tipología del edificio: desde complejos hoteleros y torres corporativas hasta campus universitarios, hospitales, plantas industriales e infraestructura especializada.'
              : 'Applications of BWP InfraDesign Studio tailored by building typology: from hotel resorts and corporate towers to university campuses, hospitals, industrial plants, and specialized facilities.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INDUSTRIES_DATA.map((ind) => (
            <div
              key={ind.slug}
              className="rounded-xl border border-[#E1E7DF] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video bg-[#212824] overflow-hidden">
                  <img
                    src={ind.imageUrl}
                    alt={locale === 'es' ? ind.nameEs : ind.nameEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h2 className="text-xl font-bold text-[#212824]">
                    {locale === 'es' ? ind.nameEs : ind.nameEn}
                  </h2>
                  <p className="text-sm text-[#59645D]">
                    {locale === 'es' ? ind.subtitleEs : ind.subtitleEn}
                  </p>
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-mono font-semibold text-[#34483B]">
                      {locale === 'es' ? 'INFRAESTRUCTURA QUE SE PUEDE PLANIFICAR:' : 'INFRASTRUCTURE YOU CAN PLAN:'}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#59645D]">
                      {(locale === 'es' ? ind.infrastructureEs : ind.infrastructureEn).slice(0, 4).map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#34483B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-[#E1E7DF]">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#212824] hover:text-[#34483B]"
                >
                  <span>{locale === 'es' ? 'Ver especificaciones del sector' : 'View sector specifications'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
