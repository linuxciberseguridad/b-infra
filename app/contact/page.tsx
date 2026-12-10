'use client';

import React from 'react';
import { useBwp } from '@/lib/bwp-context';

export default function ContactPage() {
  const { locale, openLicenseModal } = useBwp();

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-5xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            BWP SOFTWARE · COMMERCIAL & ENGINEERING CONTACT
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es' ? 'Contacto comercial y corporativo' : 'Commercial & Corporate Contact'}
          </h1>
          <p className="text-base text-[#59645D] max-w-2xl">
            {locale === 'es'
              ? 'Comunícate con el equipo de BWP Software para solicitudes de licencias corporativas, convenios con universidades o integraciones empresariales.'
              : 'Connect with the BWP Software team for corporate license inquiries, university academic partnerships, or enterprise deployments.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#212824]">
              {locale === 'es' ? 'Adquisición de licencias comerciales' : 'Commercial License Acquisition'}
            </h2>
            <p className="text-sm text-[#59645D] leading-relaxed">
              {locale === 'es'
                ? 'Si deseas adquirir una licencia de 6 meses (US$99.99), 1 año (US$189.99) o 3 años (US$278.99), inicia tu registro comercial directo y recibe confirmación inmediata.'
                : 'To acquire a 6-month (US$99.99), 1-year (US$189.99), or 3-year (US$278.99) license, start a direct commercial request for immediate registration.'}
            </p>
            <button
              type="button"
              onClick={() => openLicenseModal('plan-1y')}
              className="px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B]"
            >
              {locale === 'es' ? 'Abrir formulario de solicitud de licencia' : 'Open License Request Form'}
            </button>
          </div>

          <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-6 space-y-3 text-sm">
            <h2 className="text-lg font-bold text-[#212824]">BWP Software</h2>
            <p className="text-xs text-[#59645D]">
              <strong>{locale === 'es' ? 'Producto:' : 'Product:'}</strong> BWP InfraDesign Studio
            </p>
            <p className="text-xs text-[#59645D]">
              <strong>{locale === 'es' ? 'Creador:' : 'Creator:'}</strong> Bryan Carcamo
            </p>
            <p className="text-xs text-[#59645D]">
              <strong>{locale === 'es' ? 'Categoría:' : 'Category:'}</strong> Infrastructure Design & Engineering Software
            </p>
            <p className="text-xs text-[#59645D]">
              <strong>{locale === 'es' ? 'Plataforma:' : 'Platform:'}</strong> Windows 10 / 11 (64-bit)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
