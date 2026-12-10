'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { evaluateLicenseState } from '@/lib/bwp-domain';
import { KeyRound, Monitor, Download, ShieldCheck, RefreshCw, LifeBuoy } from 'lucide-react';

export default function CustomerAccountPortalPage() {
  const { locale, licenses, releases, openLicenseModal } = useBwp();

  // Strictly isolated to the active authenticated client account (Grupo Hotelero Pacífico S.A.)
  const currentCustomerEmail = 'rsalazar@pacifico-hoteles.com';
  const myLicenses = licenses.filter((l) => l.customerEmail === currentCustomerEmail);
  const primaryLicense = myLicenses[0];

  const [testAction, setTestAction] = useState<'validate' | 'activate'>('validate');
  const evaluation = evaluateLicenseState(primaryLicense, testAction);

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono text-[#34483B]">
              BWP CUSTOMER PORTAL · PRIVATE WORKSPACE
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#212824]">
              {locale === 'es' ? 'Portal privado del cliente' : 'Private Customer Portal'}
            </h1>
            <p className="text-xs text-[#59645D]">
              {locale === 'es'
                ? 'Titular: Ing. Roberto Salazar · Grupo Hotelero Pacífico S.A. (Datos aislados por cuenta)'
                : 'Account Holder: Roberto Salazar · Grupo Hotelero Pacífico S.A. (Strict tenant isolation)'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openLicenseModal('plan-3y')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{locale === 'es' ? 'Solicitar renovación o puestos' : 'Request renewal or seats'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            {/* Active Licenses Card */}
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#E1E7DF]">
                <div className="flex items-center gap-2 text-base font-bold text-[#212824]">
                  <KeyRound className="w-4 h-4 text-[#34483B]" />
                  <span>{locale === 'es' ? 'Mis licencias registradas' : 'My Registered Licenses'}</span>
                </div>
                <span className="text-xs font-mono text-[#34483B] font-semibold uppercase">
                  {primaryLicense?.status}
                </span>
              </div>

              {myLicenses.map((lic) => (
                <div key={lic.id} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8FAF7] p-4 rounded-xl border border-[#E1E7DF] text-xs font-mono tabular-nums">
                    <div>
                      <div className="text-[#59645D]">{locale === 'es' ? 'CLAVE DE LICENCIA' : 'LICENSE KEY'}</div>
                      <div className="font-bold text-[#212824] mt-1">{lic.licenseKey}</div>
                    </div>
                    <div>
                      <div className="text-[#59645D]">{locale === 'es' ? 'PLAN CONTRATADO' : 'CONTRACTED PLAN'}</div>
                      <div className="font-bold text-[#212824] font-sans mt-1">{lic.planName}</div>
                    </div>
                    <div>
                      <div className="text-[#59645D]">{locale === 'es' ? 'FECHA DE ACTIVACIÓN' : 'ACTIVATION DATE'}</div>
                      <div className="font-semibold text-[#212824] mt-1">
                        {lic.activatedAt ? lic.activatedAt.slice(0, 10) : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#59645D]">{locale === 'es' ? 'FECHA DE VENCIMIENTO' : 'EXPIRATION DATE'}</div>
                      <div className="font-semibold text-[#212824] mt-1">
                        {lic.expiresAt ? lic.expiresAt.slice(0, 10) : '—'}
                      </div>
                    </div>
                  </div>

                  {/* Authorized Workstations */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#212824]">
                        {locale === 'es'
                          ? `Estaciones Windows 64-bit activadas (${lic.activeDevices} de ${lic.maxDevices})`
                          : `Activated Windows 64-bit Workstations (${lic.activeDevices} of ${lic.maxDevices})`}
                      </span>
                      <span className="font-mono text-[#34483B]">
                        {locale === 'es'
                          ? `Política offline: ${lic.offlineGraceDays} días sin conexión`
                          : `Offline grace policy: ${lic.offlineGraceDays} days`}
                      </span>
                    </div>

                    <div className="divide-y divide-[#E1E7DF] border border-[#E1E7DF] rounded-xl text-xs">
                      <div className="p-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Monitor className="w-4 h-4 text-[#34483B]" />
                          <div>
                            <div className="font-semibold text-[#212824]">WS-INGENIERIA-01 (Windows 11 Pro x64)</div>
                            <div className="text-[#59645D] font-mono">HWID: BWP-WIN64-88A1 · v2.4.0</div>
                          </div>
                        </div>
                        <span className="font-mono text-[#34483B]">Activa</span>
                      </div>
                      <div className="p-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Monitor className="w-4 h-4 text-[#34483B]" />
                          <div>
                            <div className="font-semibold text-[#212824]">LAPTOP-OBRA-PACIFICO (Windows 11 Pro x64)</div>
                            <div className="text-[#59645D] font-mono">HWID: BWP-WIN64-42C9 · v2.4.0</div>
                          </div>
                        </div>
                        <span className="font-mono text-[#34483B]">Activa</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cryptographic Token & API Verification Simulator */}
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#212824]">
                  <ShieldCheck className="w-4 h-4 text-[#34483B]" />
                  <span>
                    {locale === 'es'
                      ? 'Verificación de token de licencia firmado (Integración Desktop API)'
                      : 'Signed License Token Verification (Desktop API Integration)'}
                  </span>
                </div>
                <div className="inline-flex rounded-lg border border-[#E1E7DF] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setTestAction('validate')}
                    className={`px-2.5 py-1 rounded-md font-semibold ${
                      testAction === 'validate' ? 'bg-[#212824] text-[#CBF780]' : 'text-[#59645D]'
                    }`}
                  >
                    POST /validate
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestAction('activate')}
                    className={`px-2.5 py-1 rounded-md font-semibold ${
                      testAction === 'activate' ? 'bg-[#212824] text-[#CBF780]' : 'text-[#59645D]'
                    }`}
                  >
                    POST /activate
                  </button>
                </div>
              </div>

              <div className="rounded-lg bg-[#212824] text-[#E1E7DF] p-4 font-mono text-xs space-y-1.5">
                <div>
                  <span className="text-[#CBF780]">Status: </span>
                  <span>{evaluation.valid ? 'VALID (200 OK)' : 'DENIED'}</span>
                </div>
                <div>
                  <span className="text-[#CBF780]">Remaining Seats: </span>
                  <span>{evaluation.remainingActivations}</span>
                </div>
                <div>
                  <span className="text-[#CBF780]">Signed Token: </span>
                  <span>{evaluation.signedTokenPreview}</span>
                </div>
                <div className="text-[#E1E7DF]/75">{evaluation.reason}</div>
              </div>
            </div>
          </div>

          {/* Authorized Downloads & Quick Support */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Versiones autorizadas para descarga' : 'Authorized Software Releases'}
              </h2>
              <div className="space-y-3">
                {releases.map((rel) => (
                  <div key={rel.id} className="p-3.5 rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] space-y-2 text-xs">
                    <div className="flex items-center justify-between font-mono">
                      <span className="font-bold text-[#212824]">v{rel.version} ({rel.architecture})</span>
                      <span className="text-[#59645D]">{rel.installerSizeMb} MB</span>
                    </div>
                    <Link
                      href="/downloads"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#34483B] hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{locale === 'es' ? 'Descargar instalador firmado' : 'Download signed installer'}</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#212824]">
                <LifeBuoy className="w-4 h-4 text-[#34483B]" />
                <span>{locale === 'es' ? 'Asistencia técnica y documentación' : 'Technical Support & Docs'}</span>
              </div>
              <p className="text-xs text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? '¿Necesitas liberar una estación Windows o tienes consultas técnicas sobre un proyecto?'
                  : 'Need to deactivate an old Windows workstation or have technical questions on a project?'}
              </p>
              <div className="flex flex-col gap-2 pt-1 text-xs font-semibold">
                <Link href="/support" className="text-[#212824] hover:text-[#34483B]">
                  {locale === 'es' ? 'Abrir solicitud de soporte →' : 'Create support ticket →'}
                </Link>
                <Link href="/docs" className="text-[#212824] hover:text-[#34483B]">
                  {locale === 'es' ? 'Consultar documentación v2.4.0 →' : 'Browse v2.4.0 documentation →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
