'use client';

import React, { useState } from 'react';
import { useBwp } from '@/lib/bwp-context';
import { validateLeadInput, formatUsdFromCents } from '@/lib/bwp-domain';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

export function LicenseRequestModal() {
  const { requestLicenseModalPlanId } = useBwp();
  if (!requestLicenseModalPlanId) return null;
  return (
    <LicenseRequestModalBody
      key={requestLicenseModalPlanId}
      initialPlanId={requestLicenseModalPlanId}
    />
  );
}

function LicenseRequestModalBody({ initialPlanId }: { initialPlanId: string }) {
  const {
    locale,
    plans,
    closeLicenseModal,
    addLead,
  } = useBwp();

  const activePlans = plans.filter((p) => p.status !== 'inactive');

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [planId, setPlanId] = useState(initialPlanId);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedPlan = plans.find((p) => p.id === planId) ?? plans[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLeadInput(
      { fullName, company, email, country, planId, message },
      plans
    );

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, company, email, country, planId, message }),
      });
    } catch {
      // Continue with client persistence
    }

    const created = addLead({
      fullName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      country: country.trim(),
      planId,
      message: message.trim(),
    });

    setIsSubmitting(false);
    setSubmittedRef(created.id.toUpperCase());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="license-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#212824]/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-xl rounded-xl bg-white border border-[#E1E7DF] p-6 sm:p-8 shadow-xl text-[#212824]">
        <button
          type="button"
          onClick={closeLicenseModal}
          aria-label={locale === 'es' ? 'Cerrar solicitud de licencia' : 'Close license request'}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E1E7DF] text-[#59645D] hover:text-[#212824] hover:bg-[#F8FAF7] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submittedRef ? (
          <div className="py-4 space-y-5">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#212824] text-[#CBF780]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 id="license-modal-title" className="text-2xl font-bold tracking-tight">
              {locale === 'es'
                ? 'Solicitud comercial registrada en BWP Software'
                : 'Commercial request registered with BWP Software'}
            </h2>
            <p className="text-sm text-[#59645D] leading-relaxed">
              {locale === 'es'
                ? 'Hemos registrado tu solicitud de licencia y enviado una notificación al equipo comercial de BWP Software. Recibirás las instrucciones oficiales de facturación, activación criptográfica y enlace de descarga autorizado.'
                : 'We have logged your license request and notified the BWP Software commercial team. You will receive official invoicing instructions, cryptographic activation token details, and an authorized download link.'}
            </p>
            <div className="rounded-lg bg-[#F8FAF7] border border-[#E1E7DF] p-4 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#59645D]">{locale === 'es' ? 'REFERENCIA:' : 'REFERENCE:'}</span>
                <span className="font-semibold text-[#212824]">{submittedRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#59645D]">{locale === 'es' ? 'ORGANIZACIÓN:' : 'COMPANY:'}</span>
                <span className="font-semibold text-[#212824]">{company}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#59645D]">{locale === 'es' ? 'LICENCIA SELECCIONADA:' : 'SELECTED LICENSE:'}</span>
                <span className="font-semibold text-[#212824]">
                  {locale === 'es' ? selectedPlan.nameEs : selectedPlan.nameEn} ({formatUsdFromCents(selectedPlan.totalPriceCents)})
                </span>
              </div>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={closeLicenseModal}
                className="px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-sm font-semibold hover:bg-[#34483B] transition-colors"
              >
                {locale === 'es' ? 'Finalizar y volver al portal' : 'Done & return to portal'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <p className="text-xs font-mono text-[#34483B] mb-1">
                {locale === 'es' ? 'PROCESO COMERCIAL OFICIAL · BWP SOFTWARE' : 'OFFICIAL COMMERCIAL PROCESS · BWP SOFTWARE'}
              </p>
              <h2 id="license-modal-title" className="text-2xl font-bold tracking-tight text-[#212824]">
                {locale === 'es'
                  ? 'Solicitar licencia de BWP InfraDesign Studio'
                  : 'Request BWP InfraDesign Studio License'}
              </h2>
              <p className="text-sm text-[#59645D] mt-1">
                {locale === 'es'
                  ? 'Los importes indicados corresponden al período completo contratado (no son mensualidades).'
                  : 'Listed prices cover the entire contracted license term (not monthly recurring charges).'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="lead-plan" className="block text-xs font-semibold text-[#212824] mb-1.5">
                  {locale === 'es' ? 'Plan de licencia seleccionado' : 'Selected license plan'}
                </label>
                <select
                  id="lead-plan"
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value)}
                  className="w-full rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3.5 py-2.5 text-sm text-[#212824] focus:outline-none focus:border-[#212824]"
                >
                  {activePlans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {locale === 'es' ? p.nameEs : p.nameEn} — {formatUsdFromCents(p.totalPriceCents)} (
                      {locale === 'es' ? p.durationLabelEs : p.durationLabelEn})
                    </option>
                  ))}
                </select>
                {errors.planId && <p className="text-xs text-red-600 mt-1">{errors.planId}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-fullname" className="block text-xs font-semibold text-[#212824] mb-1.5">
                    {locale === 'es' ? 'Nombre completo *' : 'Full name *'}
                  </label>
                  <input
                    id="lead-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={locale === 'es' ? 'Ing. Carlos Mendoza' : 'Carlos Mendoza'}
                    className="w-full rounded-lg border border-[#E1E7DF] bg-white px-3.5 py-2 text-sm text-[#212824] focus:outline-none focus:border-[#212824]"
                  />
                  {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="lead-company" className="block text-xs font-semibold text-[#212824] mb-1.5">
                    {locale === 'es' ? 'Empresa o institución *' : 'Company or institution *'}
                  </label>
                  <input
                    id="lead-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={locale === 'es' ? 'Andes Telecom S.A.' : 'Andes Telecom Inc.'}
                    className="w-full rounded-lg border border-[#E1E7DF] bg-white px-3.5 py-2 text-sm text-[#212824] focus:outline-none focus:border-[#212824]"
                  />
                  {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-email" className="block text-xs font-semibold text-[#212824] mb-1.5">
                    {locale === 'es' ? 'Correo electrónico corporativo *' : 'Corporate email address *'}
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ingenieria@empresa.com"
                    className="w-full rounded-lg border border-[#E1E7DF] bg-white px-3.5 py-2 text-sm text-[#212824] focus:outline-none focus:border-[#212824]"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="lead-country" className="block text-xs font-semibold text-[#212824] mb-1.5">
                    {locale === 'es' ? 'País *' : 'Country *'}
                  </label>
                  <input
                    id="lead-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={locale === 'es' ? 'México, España, Chile, EE.UU...' : 'United States, Mexico, Spain...'}
                    className="w-full rounded-lg border border-[#E1E7DF] bg-white px-3.5 py-2 text-sm text-[#212824] focus:outline-none focus:border-[#212824]"
                  />
                  {errors.country && <p className="text-xs text-red-600 mt-1">{errors.country}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="lead-message" className="block text-xs font-semibold text-[#212824] mb-1.5">
                  {locale === 'es' ? 'Detalles del proyecto o consulta comercial (opcional)' : 'Project details or commercial inquiry (optional)'}
                </label>
                <textarea
                  id="lead-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    locale === 'es'
                      ? 'Indica el número de estaciones requeridas o el sector de tus proyectos (Hotelería, Corporativo, Industrial)...'
                      : 'Specify required workstation seats or target sector (Hospitality, Corporate, Industrial)...'
                  }
                  className="w-full rounded-lg border border-[#E1E7DF] bg-white px-3.5 py-2 text-sm text-[#212824] focus:outline-none focus:border-[#212824]"
                />
              </div>

              <div className="rounded-lg bg-[#F8FAF7] border border-[#E1E7DF] p-3 flex items-start gap-2.5 text-xs text-[#59645D]">
                <ShieldCheck className="w-4 h-4 text-[#34483B] shrink-0 mt-0.5" />
                <span>
                  {locale === 'es'
                    ? 'Seguridad comercial BWP: Las licencias se activan exclusivamente tras la verificación de orden en el servidor central de BWP Software.'
                    : 'BWP Commercial Security: Licenses are activated exclusively upon server-side order verification by BWP Software.'}
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeLicenseModal}
                  className="px-4 py-2.5 rounded-lg border border-[#E1E7DF] text-xs font-semibold text-[#59645D] hover:text-[#212824] transition-colors"
                >
                  {locale === 'es' ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors whitespace-nowrap shrink-0"
                >
                  {isSubmitting
                    ? locale === 'es'
                      ? 'Registrando...'
                      : 'Submitting...'
                    : locale === 'es'
                      ? 'Enviar solicitud de licencia'
                      : 'Submit License Request'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
