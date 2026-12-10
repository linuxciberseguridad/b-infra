'use client';

import React, { useState } from 'react';
import { useBwp } from '@/lib/bwp-context';
import { ShieldCheck, Download, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DownloadsPage() {
  const { locale, releases, licenses, openLicenseModal } = useBwp();
  const [licenseKeyInput, setLicenseKeyInput] = useState('BWP-IDS-3Y-9F8A-44C1-2026');
  const [authorizedToken, setAuthorizedToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleAuthorizeDownload = (version: string) => {
    const trimmed = licenseKeyInput.trim();
    const matched = licenses.find(
      (l) => l.licenseKey.toLowerCase() === trimmed.toLowerCase() && l.status === 'active'
    );
    if (!matched) {
      setAuthorizedToken(null);
      setAuthError(
        locale === 'es'
          ? 'Se requiere una clave de licencia activa para generar un enlace temporal de descarga autorizada. Puedes usar la clave demostrativa BWP-IDS-3Y-9F8A-44C1-2026 o solicitar una licencia.'
          : 'An active license key is required to generate a temporary authorized download link. You can test with demo key BWP-IDS-3Y-9F8A-44C1-2026 or request a new license.'
      );
      return;
    }

    setAuthError(null);
    const expMinutes = 15;
    setAuthorizedToken(
      `https://downloads.bwp-software.com/releases/BWP-InfraDesign-Studio-${version}-x64.exe?token=BWP-AUTH-${Date.now()}&expires=${expMinutes}m`
    );
  };

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            BWP DOWNLOAD CENTER · WINDOWS 64-BIT (x64)
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es' ? 'Centro de descargas autorizadas' : 'Authorized Download Center'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es'
              ? 'Distribución oficial de instaladores de producción de BWP InfraDesign Studio para Windows de 64 bits. Incluye verificación de integridad SHA-256, requisitos técnicos y notas de versión.'
              : 'Official distribution of production installers for BWP InfraDesign Studio on 64-bit Windows. Includes SHA-256 integrity checksums, system requirements, and release notes.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {/* Authorization Gate */}
          <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#212824]">
              <KeyRound className="w-4 h-4 text-[#34483B]" />
              <span>
                {locale === 'es'
                  ? 'Autorización de descarga mediante clave de licencia activa'
                  : 'Download Authorization via Active License Key'}
              </span>
            </div>
            <p className="text-xs text-[#59645D]">
              {locale === 'es'
                ? 'Las descargas de producción generan un enlace temporal firmado asociado a tu licencia comercial. (Clave activa de demostración pre-cargada para prueba).'
                : 'Production downloads generate a temporary signed URL tied to your commercial license. (Active demo key pre-filled for verification).'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                aria-label={locale === 'es' ? 'Clave de licencia para autorizar descarga' : 'License key for download authorization'}
                value={licenseKeyInput}
                onChange={(e) => setLicenseKeyInput(e.target.value)}
                placeholder="BWP-IDS-3Y-9F8A-44C1-2026"
                className="flex-1 rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3.5 py-2 text-xs font-mono text-[#212824]"
              />
              <button
                type="button"
                onClick={() => handleAuthorizeDownload(releases[0].version)}
                className="px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors whitespace-nowrap shrink-0"
              >
                {locale === 'es' ? 'Generar enlace temporal autorizado' : 'Generate authorized temporary link'}
              </button>
              <button
                type="button"
                onClick={() => openLicenseModal('plan-1y')}
                className="px-4 py-2.5 rounded-lg border border-[#E1E7DF] text-xs font-semibold text-[#212824] hover:border-[#212824] whitespace-nowrap shrink-0"
              >
                {locale === 'es' ? 'Solicitar nueva licencia' : 'Request new license'}
              </button>
            </div>

            {authError && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-3 flex items-center gap-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {authorizedToken && (
              <div className="rounded-lg bg-[#F8FAF7] border border-[#34483B] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#212824]">
                  <CheckCircle2 className="w-4 h-4 text-[#34483B]" />
                  <span>
                    {locale === 'es'
                      ? 'Enlace de descarga temporal autorizado (Vigencia: 15 minutos)'
                      : 'Authorized temporary download link generated (Valid for 15 minutes)'}
                  </span>
                </div>
                <p className="text-xs font-mono text-[#34483B] break-all">{authorizedToken}</p>
              </div>
            )}
          </div>

          {/* Releases List */}
          <div className="space-y-6">
            {releases.map((rel) => (
              <div
                key={rel.id}
                className="rounded-xl border border-[#E1E7DF] bg-white p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E1E7DF]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 text-xs font-mono text-[#34483B]">
                      <span>VERSION {rel.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{rel.releaseDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {rel.status === 'available'
                          ? locale === 'es'
                            ? 'Producción Comercial'
                            : 'Commercial Production'
                          : rel.status}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-[#212824]">
                      BWP InfraDesign Studio v{rel.version} ({rel.architecture})
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAuthorizeDownload(rel.version)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {locale === 'es'
                        ? `Autorizar descarga v${rel.version} (${rel.installerSizeMb} MB)`
                        : `Authorize download v${rel.version} (${rel.installerSizeMb} MB)`}
                    </span>
                  </button>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono tabular-nums bg-[#F8FAF7] p-4 rounded-xl border border-[#E1E7DF]">
                  <div>
                    <div className="text-[#59645D]">{locale === 'es' ? 'SISTEMA OPERATIVO' : 'OPERATING SYSTEM'}</div>
                    <div className="font-semibold text-[#212824] mt-1">{rel.os}</div>
                  </div>
                  <div>
                    <div className="text-[#59645D]">{locale === 'es' ? 'ARQUITECTURA' : 'ARCHITECTURE'}</div>
                    <div className="font-semibold text-[#212824] mt-1">{rel.architecture}</div>
                  </div>
                  <div>
                    <div className="text-[#59645D]">{locale === 'es' ? 'TAMAÑO DEL INSTALADOR' : 'INSTALLER SIZE'}</div>
                    <div className="font-semibold text-[#212824] mt-1">{rel.installerSizeMb} MB</div>
                  </div>
                  <div>
                    <div className="text-[#59645D]">{locale === 'es' ? 'FIRMA DIGITAL' : 'DIGITAL SIGNATURE'}</div>
                    <div className="font-semibold text-[#34483B] mt-1 inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>BWP Software Official CodeSign</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs font-mono bg-[#212824] text-[#E1E7DF] p-3.5 rounded-lg overflow-x-auto">
                  <span className="text-[#CBF780]">SHA-256: </span>
                  <span>{rel.sha256}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold text-[#212824]">
                      {locale === 'es' ? 'Requisitos técnicos del sistema' : 'System Technical Requirements'}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[#59645D] list-disc list-inside">
                      {(locale === 'es' ? rel.requirementsEs : rel.requirementsEn).map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold text-[#212824]">
                      {locale === 'es' ? 'Notas de lanzamiento' : 'Release Notes'}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[#59645D] list-disc list-inside">
                      {(locale === 'es' ? rel.notesEs : rel.notesEn).map((note, i) => (
                        <li key={i}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
