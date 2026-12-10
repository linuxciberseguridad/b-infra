'use client';

import React from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { Check, Download } from 'lucide-react';

export default function ReleaseNotesPage() {
  const { locale, releases } = useBwp();

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            PRODUCT UPDATES & CHANGELOG
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es'
              ? 'Actualizaciones y notas de lanzamiento'
              : 'Product Updates & Release Notes'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl">
            {locale === 'es'
              ? 'Historial oficial de versiones comerciales verificadas de BWP InfraDesign Studio para Windows 64-bit.'
              : 'Official changelog of verified commercial releases for BWP InfraDesign Studio on 64-bit Windows.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          {releases.map((rel) => (
            <div key={rel.id} className="rounded-xl border border-[#E1E7DF] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E1E7DF]">
                <div>
                  <span className="text-xs font-mono text-[#34483B]">
                    {rel.releaseDate} · {rel.architecture}
                  </span>
                  <h2 className="text-2xl font-bold text-[#212824] mt-1">
                    BWP InfraDesign Studio v{rel.version}
                  </h2>
                </div>
                <Link
                  href="/downloads"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{locale === 'es' ? 'Ir al centro de descargas' : 'Go to Download Center'}</span>
                </Link>
              </div>

              <ul className="space-y-3 text-sm text-[#59645D]">
                {(locale === 'es' ? rel.notesEs : rel.notesEn).map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34483B] shrink-0 mt-1" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
