'use client';

import React, { useState } from 'react';
import { useBwp } from '@/lib/bwp-context';
import { SHOWCASE_PROJECTS } from '@/lib/bwp-catalog';
import { Check, Maximize2, X } from 'lucide-react';

export default function ShowcasePage() {
  const { locale, openLicenseModal } = useBwp();
  const [selectedViewMode, setSelectedViewMode] = useState<Record<string, '2d' | '3d'>>({});
  const [zoomUrl, setZoomUrl] = useState<string | null>(null);

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            BWP INFRADESIGN STUDIO · PROJECT SHOWCASE
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es'
              ? 'Galería de proyectos demostrativos e ingeniería'
              : 'Engineering Project Showcase & Gallery'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es'
              ? 'Explora cómo BWP InfraDesign Studio organiza múltiples edificios, niveles, superficies, cientos de dispositivos tecnológicos, vistas 2D/3D y entregables técnicos. Todos los casos publicados son proyectos demostrativos autorizados por BWP Software.'
              : 'Explore how BWP InfraDesign Studio structures multiple buildings, floor levels, areas, hundreds of technology devices, 2D/3D views, and technical deliverables. All published cases are authorized BWP Software reference demonstrations.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {SHOWCASE_PROJECTS.map((proj) => {
            const mode = selectedViewMode[proj.id] ?? '3d';
            const currentImg = mode === '3d' ? proj.capture3dUrl : proj.capture2dUrl;

            return (
              <div
                key={proj.id}
                className="rounded-xl border border-[#E1E7DF] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] p-1">
                      <button
                        type="button"
                        onClick={() => setSelectedViewMode((prev) => ({ ...prev, [proj.id]: '3d' }))}
                        className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                          mode === '3d' ? 'bg-[#212824] text-[#CBF780]' : 'text-[#59645D] hover:text-[#212824]'
                        }`}
                      >
                        {locale === 'es' ? 'Captura 3D' : '3D Capture'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedViewMode((prev) => ({ ...prev, [proj.id]: '2d' }))}
                        className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                          mode === '2d' ? 'bg-[#212824] text-[#CBF780]' : 'text-[#59645D] hover:text-[#212824]'
                        }`}
                      >
                        {locale === 'es' ? 'Captura 2D / RF / Topología' : '2D / RF / Topology Capture'}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setZoomUrl(currentImg)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#212824] hover:text-[#34483B]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{locale === 'es' ? 'Ampliar captura' : 'Expand capture'}</span>
                    </button>
                  </div>

                  <div className="aspect-video rounded-xl overflow-hidden border border-[#E1E7DF] bg-[#212824]">
                    <img
                      src={currentImg}
                      alt={locale === 'es' ? proj.nameEs : proj.nameEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="text-xs text-[#59645D]">
                    <span>{locale === 'es' ? proj.sectorEs : proj.sectorEn}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{locale === 'es' ? proj.tagTypeEs : proj.tagTypeEn}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-[#212824]">
                    {locale === 'es' ? proj.nameEs : proj.nameEn}
                  </h2>

                  <p className="text-sm text-[#59645D] leading-relaxed">
                    {locale === 'es' ? proj.descriptionEs : proj.descriptionEn}
                  </p>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#F8FAF7] border border-[#E1E7DF] font-mono tabular-nums">
                    <div>
                      <div className="text-lg font-bold text-[#212824]">{proj.buildingsCount}</div>
                      <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Edificios' : 'Buildings'}</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#212824]">{proj.levelsCount}</div>
                      <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Niveles' : 'Levels'}</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#212824]">{proj.areaSqm.toLocaleString()}</div>
                      <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Superficie m²' : 'Area m²'}</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#212824]">{proj.plannedDevicesCount}</div>
                      <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Dispositivos' : 'Devices'}</div>
                    </div>
                  </div>

                  <div className="text-xs text-[#34483B] font-medium">
                    {locale === 'es' ? proj.deviceBreakdownEs : proj.deviceBreakdownEn}
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#E1E7DF]">
                    <p className="text-xs font-mono font-semibold text-[#212824]">
                      {locale === 'es' ? 'ENTREGABLES GENERADOS:' : 'GENERATED DELIVERABLES:'}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#59645D]">
                      {(locale === 'es' ? proj.deliverablesEs : proj.deliverablesEn).map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#34483B] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => openLicenseModal('plan-1y')}
                      className="px-4 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors"
                    >
                      {locale === 'es' ? 'Diseñar proyectos similares con BWP' : 'Design similar projects with BWP'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {zoomUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#212824]/85 p-4"
        >
          <div className="relative max-w-5xl w-full rounded-xl bg-[#212824] border border-[#34483B] p-4">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setZoomUrl(null)}
                aria-label="Close"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#34483B] text-[#CBF780]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomUrl}
              alt="Expanded project capture"
              referrerPolicy="no-referrer"
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}
