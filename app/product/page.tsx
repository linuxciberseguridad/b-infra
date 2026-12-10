'use client';

import React from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { IMAGE_PATHS, FEATURE_MODULES, PROFESSIONALS_LIST } from '@/lib/bwp-catalog';
import { ArrowRight, Check, Monitor, ShieldAlert, Database } from 'lucide-react';

export default function ProductPage() {
  const { locale, openLicenseModal } = useBwp();

  const positioningCategories = [
    {
      es: 'Software de ingeniería de infraestructura tecnológica',
      en: 'Technology Infrastructure Engineering Software',
    },
    {
      es: 'Software de planificación de redes',
      en: 'Network Planning Software',
    },
    {
      es: 'Software de diseño de telecomunicaciones',
      en: 'Telecommunications Design Software',
    },
    {
      es: 'Software de planificación de seguridad electrónica',
      en: 'Electronic Security Planning Software',
    },
    {
      es: 'Software de modelado tecnológico 2D y 3D',
      en: '2D and 3D Technology Modeling Software',
    },
    {
      es: 'Software de documentación de instalaciones',
      en: 'Installation Documentation Software',
    },
    {
      es: 'Software de planificación de proyectos IT',
      en: 'IT Project Planning Software',
    },
  ];

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#34483B]">
                BWP SOFTWARE · INFRASTRUCTURE DESIGN & ENGINEERING SOFTWARE
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
                BWP InfraDesign Studio
              </h1>
              <p className="text-lg font-semibold text-[#34483B]">
                {locale === 'es'
                  ? 'Del plano arquitectónico a la planificación tecnológica.'
                  : 'From architectural blueprint to technology infrastructure planning.'}
              </p>
              <p className="text-sm text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'BWP InfraDesign Studio es un software profesional de escritorio para Windows que transforma planos arquitectónicos en proyectos de infraestructura tecnológica, permitiendo planificar redes, telecomunicaciones, videovigilancia, conectividad inalámbrica, cableado estructurado y sistemas de control de acceso dentro de un entorno visual de ingeniería.'
                  : 'BWP InfraDesign Studio is a professional Windows desktop software that transforms architectural floor plans into technology infrastructure projects, enabling engineers to plan networks, telecommunications, video surveillance, wireless connectivity, structured cabling, and access control systems inside a visual engineering environment.'}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openLicenseModal('plan-1y')}
                  className="px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors"
                >
                  {locale === 'es' ? 'Solicitar licencia comercial' : 'Request commercial license'}
                </button>
                <Link
                  href="/downloads"
                  className="px-5 py-2.5 rounded-lg border border-[#E1E7DF] bg-white text-[#212824] text-xs font-semibold hover:border-[#212824] transition-colors"
                >
                  {locale === 'es' ? 'Ver requisitos técnicos Windows x64' : 'View Windows x64 technical specs'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#E1E7DF] bg-[#212824] p-2">
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src={IMAGE_PATHS.hero3d}
                    alt="BWP InfraDesign Studio Windows Desktop Interface"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Posicionamiento Comercial y Alcance Técnico */}
      <section className="py-16 border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-mono text-[#34483B]">
              {locale === 'es' ? 'POSICIONAMIENTO DEL SOFTWARE' : 'SOFTWARE POSITIONING'}
            </p>
            <h2 className="text-2xl font-bold text-[#212824]">
              {locale === 'es'
                ? 'Especialización en infraestructura tecnológica dentro de edificios'
                : 'Specialized in in-building technology infrastructure'}
            </h2>
            <p className="text-sm text-[#59645D] leading-relaxed">
              {locale === 'es'
                ? 'BWP InfraDesign Studio complementa el flujo de trabajo de arquitectos, ingenieros e integradores tecnológicos. Permite trabajar sobre los planos arquitectónicos existentes para definir cada componente tecnológico antes de ejecutar la obra física.'
                : 'BWP InfraDesign Studio complements the workflow of architects, engineers, and systems integrators. It works directly over architectural plans to define every technology component before physical installation begins.'}
            </p>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#212824]">
                <ShieldAlert className="w-4 h-4 text-[#34483B]" />
                <span>
                  {locale === 'es'
                    ? 'Claridad de alcance técnico y profesional'
                    : 'Technical & professional scope clarity'}
                </span>
              </div>
              <p className="text-xs text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'BWP InfraDesign Studio no se anuncia como sustituto completo de AutoCAD, Revit ni de herramientas certificadas de ingeniería estructural o civil. Su especialización dedicada es el diseño, modelado 2D/3D y documentación de la infraestructura tecnológica instalada dentro de los edificios.'
                  : 'BWP InfraDesign Studio is not advertised as a full replacement for AutoCAD, Revit, or certified structural/civil engineering software. Its dedicated specialization is the 2D/3D design, modeling, and documentation of technology infrastructure installed inside buildings.'}
              </p>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#212824]">
                <Database className="w-4 h-4 text-[#34483B]" />
                <span>
                  {locale === 'es'
                    ? 'Privacidad de proyectos locales (SQLite)'
                    : 'Local Project Privacy (SQLite)'}
                </span>
              </div>
              <p className="text-xs text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'La aplicación de escritorio almacena los proyectos localmente en la estación del ingeniero mediante SQLite. Nunca es necesario transferir los planos confidenciales de tus clientes al servidor web para validar una licencia.'
                  : 'The desktop application stores projects locally on the engineer’s workstation via SQLite. Confidential client floor plans never need to be transferred to the web server to validate a license.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-base font-bold text-[#212824]">
              {locale === 'es'
                ? 'Categorías oficiales del producto'
                : 'Official product categories'}
            </h3>
            <div className="divide-y divide-[#E1E7DF] border border-[#E1E7DF] rounded-xl bg-white">
              {positioningCategories.map((cat, idx) => (
                <div key={idx} className="p-4 flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-[#34483B] shrink-0" />
                  <span className="font-medium text-[#212824]">
                    {locale === 'es' ? cat.es : cat.en}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enlace a los 9 Módulos */}
      <section className="pt-16">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#212824]">
              {locale === 'es' ? 'Los 9 módulos de BWP InfraDesign Studio' : 'The 9 Modules of BWP InfraDesign Studio'}
            </h2>
            <Link href="/features" className="text-xs font-semibold text-[#34483B] hover:underline">
              {locale === 'es' ? 'Ver índice completo →' : 'View full index →'}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_MODULES.map((m) => (
              <Link
                key={m.slug}
                href={`/features/${m.slug}`}
                className="rounded-xl border border-[#E1E7DF] p-5 hover:border-[#212824] transition-colors space-y-2"
              >
                <div className="text-[11px] font-mono text-[#34483B]">
                  {locale === 'es' ? m.kickerEs : m.kickerEn}
                </div>
                <h3 className="text-base font-bold text-[#212824]">
                  {locale === 'es' ? m.titleEs : m.titleEn}
                </h3>
                <p className="text-xs text-[#59645D] line-clamp-2">
                  {locale === 'es' ? m.summaryEs : m.summaryEn}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
