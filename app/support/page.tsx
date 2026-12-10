'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { validateSupportTicketInput, SupportTicket } from '@/lib/bwp-domain';
import { CheckCircle2, LifeBuoy, BookOpen } from 'lucide-react';

export default function SupportCenterPage() {
  const { locale, tickets, addTicket } = useBwp();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [category, setCategory] = useState<SupportTicket['category']>('activation');
  const [priority, setPriority] = useState<SupportTicket['priority']>('normal');
  const [softwareVersion, setSoftwareVersion] = useState('2.4.0-x64');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [createdTicketCode, setCreatedTicketCode] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSupportTicketInput({
      customerName,
      customerEmail,
      category,
      priority,
      subject,
      description,
      softwareVersion,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    try {
      await fetch('/api/v1/support/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          category,
          priority,
          subject,
          description,
          softwareVersion,
        }),
      });
    } catch {
      // Handled by local context store
    }

    const tkt = addTicket({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      category,
      priority,
      subject: subject.trim(),
      description: description.trim(),
      softwareVersion,
    });

    setCreatedTicketCode(tkt.ticketCode);
    setSubject('');
    setDescription('');
  };

  const statusLabels: Record<SupportTicket['status'], { es: string; en: string }> = {
    open: { es: 'Abierto', en: 'Open' },
    in_review: { es: 'En revisión', en: 'In review' },
    pending_customer: { es: 'Pendiente del cliente', en: 'Pending customer' },
    resolved: { es: 'Resuelto', en: 'Resolved' },
    closed: { es: 'Cerrado', en: 'Closed' },
  };

  return (
    <div className="pb-20">
      <section className="bg-[#F8FAF7] border-b border-[#E1E7DF] py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-xs font-mono text-[#34483B]">
            BWP TECHNICAL SUPPORT CENTER
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#212824]">
            {locale === 'es' ? 'Centro de soporte técnico y asistencia' : 'Technical Support & Assistance Center'}
          </h1>
          <p className="text-base text-[#59645D] max-w-3xl leading-relaxed">
            {locale === 'es'
              ? 'Registra solicitudes de asistencia sobre instalación, activación de licencias, reporte de errores o consultas técnicas. Nuestro equipo atiende según las condiciones vigentes de tu licencia.'
              : 'Submit assistance tickets regarding installation, license activation, bug reports, or technical questions. Our team responds according to your active license terms.'}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Ticket Submission Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#212824]">
                  {locale === 'es' ? 'Crear ticket de soporte' : 'Create Support Ticket'}
                </h2>
                <LifeBuoy className="w-5 h-5 text-[#34483B]" />
              </div>

              {createdTicketCode && (
                <div className="rounded-xl bg-[#F8FAF7] border border-[#34483B] p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#34483B] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-[#212824]">
                      {locale === 'es'
                        ? `Ticket registrado exitosamente: ${createdTicketCode}`
                        : `Support ticket logged: ${createdTicketCode}`}
                    </p>
                    <p className="text-[#59645D]">
                      {locale === 'es'
                        ? 'El ticket ha sido asignado al equipo de soporte técnico de BWP Software y ya aparece en el registro inferior.'
                        : 'Your ticket has been assigned to BWP Software Technical Support and is listed in the tracker below.'}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sup-name" className="block text-xs font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Nombre del contacto *' : 'Contact name *'}
                    </label>
                    <input
                      id="sup-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ing. Elena Vance"
                      className="w-full rounded-lg border border-[#E1E7DF] px-3.5 py-2 text-sm text-[#212824]"
                    />
                    {errors.customerName && <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>}
                  </div>

                  <div>
                    <label htmlFor="sup-email" className="block text-xs font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Correo electrónico *' : 'Email address *'}
                    </label>
                    <input
                      id="sup-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="evance@empresa.com"
                      className="w-full rounded-lg border border-[#E1E7DF] px-3.5 py-2 text-sm text-[#212824]"
                    />
                    {errors.customerEmail && <p className="text-xs text-red-600 mt-1">{errors.customerEmail}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="sup-cat" className="block text-xs font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Categoría' : 'Category'}
                    </label>
                    <select
                      id="sup-cat"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as SupportTicket['category'])}
                      className="w-full rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3 py-2 text-xs text-[#212824]"
                    >
                      <option value="installation">{locale === 'es' ? 'Instalación' : 'Installation'}</option>
                      <option value="activation">{locale === 'es' ? 'Activación' : 'Activation'}</option>
                      <option value="licensing">{locale === 'es' ? 'Consultas de licencia' : 'License inquiry'}</option>
                      <option value="bug_report">{locale === 'es' ? 'Reporte de error' : 'Bug report'}</option>
                      <option value="commercial">{locale === 'es' ? 'Solicitud comercial' : 'Commercial request'}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sup-prio" className="block text-xs font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Prioridad' : 'Priority'}
                    </label>
                    <select
                      id="sup-prio"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as SupportTicket['priority'])}
                      className="w-full rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3 py-2 text-xs text-[#212824]"
                    >
                      <option value="low">{locale === 'es' ? 'Baja' : 'Low'}</option>
                      <option value="normal">{locale === 'es' ? 'Normal' : 'Normal'}</option>
                      <option value="high">{locale === 'es' ? 'Alta' : 'High'}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sup-ver" className="block text-xs font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Versión del software' : 'Software version'}
                    </label>
                    <input
                      id="sup-ver"
                      type="text"
                      value={softwareVersion}
                      onChange={(e) => setSoftwareVersion(e.target.value)}
                      className="w-full rounded-lg border border-[#E1E7DF] px-3 py-2 text-xs font-mono text-[#212824]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sup-subject" className="block text-xs font-semibold text-[#212824] mb-1">
                    {locale === 'es' ? 'Asunto *' : 'Subject *'}
                  </label>
                  <input
                    id="sup-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      locale === 'es'
                        ? 'Ej. Reasignación de licencia a nueva estación Windows 11'
                        : 'E.g., License seat transfer to new Windows 11 workstation'
                    }
                    className="w-full rounded-lg border border-[#E1E7DF] px-3.5 py-2 text-sm text-[#212824]"
                  />
                  {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="sup-desc" className="block text-xs font-semibold text-[#212824] mb-1">
                    {locale === 'es' ? 'Descripción técnica detallada *' : 'Detailed technical description *'}
                  </label>
                  <textarea
                    id="sup-desc"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      locale === 'es'
                        ? 'Describe los pasos realizados, el código de licencia o las características de tu estación Windows...'
                        : 'Describe the steps taken, license key reference, or Windows workstation specifications...'
                    }
                    className="w-full rounded-lg border border-[#E1E7DF] px-3.5 py-2 text-sm text-[#212824]"
                  />
                  {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors"
                >
                  {locale === 'es' ? 'Registrar ticket de soporte' : 'Submit Support Ticket'}
                </button>
              </form>
            </div>
          </div>

          {/* Active Tickets Tracker & Self-Service Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#212824]">
                <BookOpen className="w-4 h-4 text-[#34483B]" />
                <span>{locale === 'es' ? 'Documentación y resolución rápida' : 'Documentation & Quick Troubleshooting'}</span>
              </div>
              <p className="text-xs text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'Consulta los artículos técnicos sobre calibración de escala 2D, presupuesto PoE, mapas RF y activación offline antes de abrir un ticket.'
                  : 'Browse technical articles covering 2D scale calibration, PoE budgeting, RF heatmaps, and offline activation before opening a ticket.'}
              </p>
              <Link
                href="/docs"
                className="inline-block text-xs font-semibold text-[#212824] underline decoration-[#CBF780] decoration-2 underline-offset-4"
              >
                {locale === 'es' ? 'Abrir Centro de Documentación →' : 'Open Documentation Center →'}
              </Link>
            </div>

            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h3 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Historial reciente de tickets' : 'Recent Support Tickets'}
              </h3>
              <div className="divide-y divide-[#E1E7DF]">
                {tickets.map((t) => (
                  <div key={t.id} className="py-3.5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between font-mono">
                      <span className="font-bold text-[#212824]">{t.ticketCode}</span>
                      <span className="text-[#34483B]">
                        {locale === 'es' ? statusLabels[t.status].es : statusLabels[t.status].en}
                      </span>
                    </div>
                    <p className="font-semibold text-[#212824]">{t.subject}</p>
                    <p className="text-[#59645D] line-clamp-2">{t.description}</p>
                    <div className="text-[11px] text-[#59645D]">
                      <span>{t.customerName}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{t.assignee}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
