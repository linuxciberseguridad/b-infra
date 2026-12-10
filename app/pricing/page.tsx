'use client';

import React from 'react';
import { useBwp } from '@/lib/bwp-context';
import { formatUsdFromCents } from '@/lib/bwp-domain';
import { Check, ShieldCheck, Info } from 'lucide-react';

export default function PricingPage() {
  const { locale, plans, openLicenseModal } = useBwp();

  const standardPlans = plans.filter((p) => p.status === 'active');
  const pendingPlans = plans.filter((p) => p.status === 'pending_confirmation');

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            COMMERCIAL LICENSING · USD FULL-TERM PRICING
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es'
              ? 'Precios y licencias comerciales'
              : 'Commercial Licenses & Pricing'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es'
              ? 'Todos los importes están expresados en dólares estadounidenses (USD) y corresponden al pago único por todo el período contratado (6 meses, 1 año o 3 años). No son mensualidades.'
              : 'All amounts are listed in United States Dollars (USD) and cover the full contracted license term (6 months, 1 year, or 3 years) as a single payment. These are not monthly recurring fees.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Official Table Summary */}
          <div className="rounded-xl border border-[#E1E7DF] bg-white overflow-hidden">
            <div className="px-6 py-4 bg-[#F8FAF7] border-b border-[#E1E7DF] flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-sm font-bold text-[#212824]">
                {locale === 'es'
                  ? 'Tabla resumen oficial de licencias — BWP InfraDesign Studio'
                  : 'Official License Summary Table — BWP InfraDesign Studio'}
              </h2>
              <span className="text-xs font-mono text-[#34483B]">
                {locale === 'es' ? 'Moneda: Dólares Estadounidenses (USD)' : 'Currency: US Dollars (USD)'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E1E7DF] text-xs font-mono text-[#59645D] bg-white">
                  <tr>
                    <th className="py-3.5 px-6">{locale === 'es' ? 'Licencia' : 'License'}</th>
                    <th className="py-3.5 px-6">{locale === 'es' ? 'Código' : 'Code'}</th>
                    <th className="py-3.5 px-6">{locale === 'es' ? 'Duración completa' : 'Full Duration'}</th>
                    <th className="py-3.5 px-6">{locale === 'es' ? 'Estaciones autorizadas' : 'Authorized Workstations'}</th>
                    <th className="py-3.5 px-6 text-right">{locale === 'es' ? 'Precio total del período' : 'Total Term Price'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E7DF] font-mono tabular-nums text-xs">
                  {standardPlans.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F8FAF7]">
                      <td className="py-4 px-6 font-sans font-bold text-sm text-[#212824]">
                        {locale === 'es' ? p.nameEs : p.nameEn}
                      </td>
                      <td className="py-4 px-6 text-[#34483B]">{p.code}</td>
                      <td className="py-4 px-6 font-sans text-[#59645D]">
                        {locale === 'es' ? p.durationLabelEs : p.durationLabelEn}
                      </td>
                      <td className="py-4 px-6">
                        {p.maxActivations} {locale === 'es' ? 'dispositivo(s) Windows x64' : 'Windows x64 device(s)'}
                      </td>
                      <td className="py-4 px-6 text-right text-base font-bold text-[#212824]">
                        {formatUsdFromCents(p.totalPriceCents)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {standardPlans.map((plan) => {
              const isHighlighted = plan.id === 'plan-1y';
              return (
                <div
                  key={plan.id}
                  className={`rounded-xl border p-6 sm:p-8 flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-[#212824] text-white border-[#34483B]'
                      : 'bg-white text-[#212824] border-[#E1E7DF]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className={isHighlighted ? 'text-[#CBF780]' : 'text-[#34483B]'}>
                        {plan.code}
                      </span>
                      <span className={isHighlighted ? 'text-[#CBF780]' : 'text-[#59645D]'}>
                        {locale === 'es' ? 'Estado: Activo' : 'Status: Active'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">
                        {locale === 'es' ? plan.nameEs : plan.nameEn}
                      </h3>
                      <div className="mt-3 flex items-baseline gap-2 font-mono tabular-nums">
                        <span className="text-4xl font-extrabold">
                          {formatUsdFromCents(plan.totalPriceCents)}
                        </span>
                        <span className={`text-xs ${isHighlighted ? 'text-[#E1E7DF]/80' : 'text-[#59645D]'}`}>
                          USD total
                        </span>
                      </div>
                      <p className={`text-xs mt-1.5 ${isHighlighted ? 'text-[#CBF780]' : 'text-[#34483B] font-semibold'}`}>
                        {locale === 'es' ? plan.durationLabelEs : plan.durationLabelEn}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#E1E7DF]/20">
                      <p className="text-xs font-mono font-semibold">
                        {locale === 'es' ? 'CARACTERÍSTICAS INCLUIDAS:' : 'INCLUDED CAPABILITIES:'}
                      </p>
                      <ul className="space-y-2 text-xs">
                        {(locale === 'es' ? plan.featuresEs : plan.featuresEn).map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isHighlighted ? 'text-[#CBF780]' : 'text-[#34483B]'
                              }`}
                            />
                            <span className={isHighlighted ? 'text-[#E1E7DF]' : 'text-[#59645D]'}>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#E1E7DF]/20 text-xs">
                      <div>
                        <span className="font-semibold">
                          {locale === 'es' ? 'Condiciones de activación: ' : 'Activation terms: '}
                        </span>
                        <span className={isHighlighted ? 'text-[#E1E7DF]/80' : 'text-[#59645D]'}>
                          {locale === 'es' ? plan.activationTermsEs : plan.activationTermsEn}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">
                          {locale === 'es' ? 'Condiciones de renovación: ' : 'Renewal terms: '}
                        </span>
                        <span className={isHighlighted ? 'text-[#E1E7DF]/80' : 'text-[#59645D]'}>
                          {locale === 'es' ? plan.renewalTermsEs : plan.renewalTermsEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#E1E7DF]/20">
                    <button
                      type="button"
                      onClick={() => openLicenseModal(plan.id)}
                      className={`w-full py-3 px-4 rounded-lg text-xs font-semibold transition-colors ${
                        isHighlighted
                          ? 'bg-[#CBF780] text-[#212824] hover:bg-[#b8eb65]'
                          : 'bg-[#212824] text-[#CBF780] hover:bg-[#34483B]'
                      }`}
                    >
                      {locale === 'es' ? 'Solicitar licencia comercial' : 'Request commercial license'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reference Plan US$449.99 Pending Confirmation Notice */}
          {pendingPlans.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[#34483B]">
                  <Info className="w-4 h-4" />
                  <span>
                    {p.code} · {locale === 'es' ? p.badgeEs : p.badgeEn}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#212824]">
                  {locale === 'es' ? p.nameEs : p.nameEn} — {formatUsdFromCents(p.totalPriceCents)}
                </h3>
                <p className="text-xs text-[#59645D] leading-relaxed">
                  {locale === 'es'
                    ? 'Nota de configuración comercial: Este nivel tarifario (US$449.99) se mantiene en estado de confirmación previa de duración y número de puestos por parte de BWP Software antes de su habilitación comercial directa.'
                    : 'Commercial configuration notice: This tier (US$449.99) is currently pending official term duration and seat allocation confirmation by BWP Software prior to direct checkout activation.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openLicenseModal(p.id)}
                className="px-4 py-2.5 rounded-lg border border-[#212824] text-xs font-semibold text-[#212824] hover:bg-[#212824] hover:text-[#CBF780] transition-colors whitespace-nowrap shrink-0"
              >
                {locale === 'es' ? 'Consultar condiciones con BWP' : 'Inquire terms with BWP'}
              </button>
            </div>
          ))}

          {/* Commercial Process Architecture Info */}
          <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#34483B] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#212824]">
                {locale === 'es'
                  ? 'Proceso comercial y verificación de licencias BWP Software'
                  : 'BWP Software Commercial Process & License Verification'}
              </h3>
              <p className="text-xs text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? '1. Seleccionas tu plan de licencia (6 meses, 1 año o 3 años) y completas tus datos corporativos. 2. El sistema registra la solicitud y notifica a BWP Software. 3. Una vez procesada y verificada la orden en el servidor, se genera tu clave de licencia firmada criptográficamente y se habilita la descarga autorizada del instalador oficial de 64 bits.'
                  : '1. Select your license plan (6 months, 1 year, or 3 years) and submit your organization details. 2. The system registers the request and notifies BWP Software. 3. Once the order is verified server-side, your cryptographically signed license key is issued and authorized download access is enabled.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
