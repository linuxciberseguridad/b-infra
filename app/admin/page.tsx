'use client';

import React, { useState } from 'react';
import { useBwp } from '@/lib/bwp-context';
import { formatUsdFromCents, MediaAsset, LeadRequest, SupportTicket } from '@/lib/bwp-domain';
import {
  LayoutDashboard,
  Image as ImageIcon,
  DollarSign,
  Users,
  KeyRound,
  LifeBuoy,
  Shield,
  Plus,
  Check,
} from 'lucide-react';

type AdminRole =
  | 'Super Administrator'
  | 'Content Manager'
  | 'Sales Manager'
  | 'Technical Support'
  | 'License Manager';

type AdminTab = 'dashboard' | 'media' | 'pricing' | 'leads' | 'licenses' | 'support' | 'audit';

export default function BwpAdminPanelPage() {
  const {
    locale,
    plans,
    updatePlanPrice,
    leads,
    updateLeadStatus,
    tickets,
    updateTicketStatus,
    licenses,
    mediaAssets,
    addMediaAsset,
    updateMediaAsset,
    auditLogs,
  } = useBwp();

  const [activeRole, setActiveRole] = useState<AdminRole>('Super Administrator');
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Media Library form state
  const [newTitleEs, setNewTitleEs] = useState('');
  const [newDescEs, setNewDescEs] = useState('');
  const [newCategory, setNewCategory] = useState<MediaAsset['category']>('Editor 3D');
  const [newVersion, setNewVersion] = useState('2.4.0-x64');
  const [newImageUrl, setNewImageUrl] = useState('/images/bwp_infradesign_3d_editor_hero_1796924474542.jpg');

  // Pricing editor state
  const [editingPriceDollars, setEditingPriceDollars] = useState<Record<string, string>>({});

  const mediaCategories: MediaAsset['category'][] = [
    'Portada',
    'Editor 2D',
    'Editor 3D',
    'Topología',
    'Mapa RF',
    'Catálogo',
    'Inventario',
    'Reportes',
    'Proyectos',
    'Validación',
    'Interfaz del software',
    'Logo oficial',
    'Material comercial',
  ];

  const handleCreateMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitleEs.trim()) return;
    addMediaAsset({
      titleEs: newTitleEs.trim(),
      titleEn: newTitleEs.trim(),
      descriptionEs: newDescEs.trim() || 'Captura oficial verificada por BWP Software.',
      descriptionEn: newDescEs.trim() || 'Official screenshot verified by BWP Software.',
      altEs: newTitleEs.trim(),
      altEn: newTitleEs.trim(),
      category: newCategory,
      displayOrder: mediaAssets.length + 1,
      language: 'ES/EN',
      published: true,
      softwareVersion: newVersion,
      imageUrl: newImageUrl.trim(),
    });
    setNewTitleEs('');
    setNewDescEs('');
  };

  const handleSavePlanPrice = (planId: string) => {
    const raw = editingPriceDollars[planId];
    if (!raw) return;
    const parsed = Number.parseFloat(raw);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    const cents = Math.round(parsed * 100);
    updatePlanPrice(planId, cents);
  };

  return (
    <div className="pb-20">
      <section className="bg-[#212824] text-white border-b border-[#34483B] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#CBF780]">
              BWP SOFTWARE · PRIVATE ADMINISTRATION CONSOLE
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight mt-1">
              {locale === 'es'
                ? 'Panel Administrativo de BWP InfraDesign Studio'
                : 'BWP InfraDesign Studio Administration Console'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="admin-role-select" className="text-xs font-mono text-[#E1E7DF]">
              {locale === 'es' ? 'Rol activo (RBAC):' : 'Active Role (RBAC):'}
            </label>
            <select
              id="admin-role-select"
              value={activeRole}
              onChange={(e) => setActiveRole(e.target.value as AdminRole)}
              className="rounded-lg border border-[#34483B] bg-[#191F1C] px-3 py-1.5 text-xs font-semibold text-[#CBF780]"
            >
              <option value="Super Administrator">Super Administrator</option>
              <option value="Content Manager">Content Manager</option>
              <option value="Sales Manager">Sales Manager</option>
              <option value="Technical Support">Technical Support</option>
              <option value="License Manager">License Manager</option>
            </select>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-1.5">
          {[
            { id: 'dashboard', labelEs: 'Dashboard Comercial', labelEn: 'Commercial Dashboard', icon: LayoutDashboard },
            { id: 'media', labelEs: 'Media Library (13 Categorías)', labelEn: 'Media Library (13 Categories)', icon: ImageIcon },
            { id: 'pricing', labelEs: 'Pricing & Licencias', labelEn: 'Pricing & Plans', icon: DollarSign },
            { id: 'leads', labelEs: `Leads Comerciales (${leads.length})`, labelEn: `Commercial Leads (${leads.length})`, icon: Users },
            { id: 'licenses', labelEs: `Registro de Licencias (${licenses.length})`, labelEn: `Licenses Registry (${licenses.length})`, icon: KeyRound },
            { id: 'support', labelEs: `Tickets de Soporte (${tickets.length})`, labelEn: `Support Tickets (${tickets.length})`, icon: LifeBuoy },
            { id: 'audit', labelEs: 'Audit Logs & RBAC', labelEn: 'Audit Logs & RBAC', icon: Shield },
          ].map((item) => {
            const Icon = item.icon;
            const selected = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-[#212824] text-[#CBF780]'
                    : 'text-[#59645D] hover:bg-[#F8FAF7] hover:text-[#212824]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{locale === 'es' ? item.labelEs : item.labelEn}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Admin Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono tabular-nums">
                <div className="rounded-xl border border-[#E1E7DF] bg-white p-5">
                  <div className="text-xs text-[#59645D]">SOLICITUDES COMERCIALES (LEADS)</div>
                  <div className="text-2xl font-bold text-[#212824] mt-1">{leads.length}</div>
                </div>
                <div className="rounded-xl border border-[#E1E7DF] bg-white p-5">
                  <div className="text-xs text-[#59645D]">LICENCIAS ACTIVAS</div>
                  <div className="text-2xl font-bold text-[#212824] mt-1">
                    {licenses.filter((l) => l.status === 'active').length}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E1E7DF] bg-white p-5">
                  <div className="text-xs text-[#59645D]">CAPTURAS PUBLICADAS</div>
                  <div className="text-2xl font-bold text-[#212824] mt-1">
                    {mediaAssets.filter((m) => m.published).length}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E1E7DF] bg-white p-5">
                  <div className="text-xs text-[#59645D]">TICKETS ABIERTOS</div>
                  <div className="text-2xl font-bold text-[#212824] mt-1">
                    {tickets.filter((t) => t.status !== 'resolved' && t.status !== 'closed').length}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
                <h2 className="text-base font-bold text-[#212824]">
                  {locale === 'es'
                    ? 'Estado de los 19 módulos administrativos de BWP'
                    : 'Status of the 19 BWP Administrative Modules'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  {[
                    { name: 'Dashboard', state: 'Operativo' },
                    { name: 'Content Manager', state: 'Operativo' },
                    { name: 'Media Library (S3/R2 ready)', state: 'Operativo' },
                    { name: 'Industries (8 Sectores)', state: 'Operativo' },
                    { name: 'Features (9 Módulos)', state: 'Operativo' },
                    { name: 'Showcase Projects', state: 'Operativo' },
                    { name: 'Pricing & Plans', state: 'Operativo' },
                    { name: 'Commercial Leads', state: 'Operativo' },
                    { name: 'Customers', state: 'Operativo' },
                    { name: 'Orders (Fase 3)', state: 'Pre-configurado' },
                    { name: 'Licenses Registry', state: 'Operativo' },
                    { name: 'Software Releases', state: 'Operativo' },
                    { name: 'Documentation Center', state: 'Operativo' },
                    { name: 'Technical Support', state: 'Operativo' },
                    { name: 'Translations (ES/EN)', state: 'Operativo' },
                    { name: 'SEO Manager (JSON-LD)', state: 'Operativo' },
                    { name: 'Users & Roles (5 Roles)', state: 'Operativo' },
                    { name: 'Audit Logs', state: 'Operativo' },
                    { name: 'General Settings', state: 'Operativo' },
                  ].map((m) => (
                    <div
                      key={m.name}
                      className="p-3 rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] flex items-center justify-between"
                    >
                      <span className="font-semibold text-[#212824]">{m.name}</span>
                      <span className="font-mono text-[11px] text-[#34483B]">{m.state}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
                <h2 className="text-base font-bold text-[#212824]">
                  {locale === 'es'
                    ? 'Agregar o actualizar captura oficial sin modificar el código fuente'
                    : 'Add or update official software screenshot without modifying source code'}
                </h2>
                <form onSubmit={handleCreateMedia} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label htmlFor="media-title" className="block font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Título de la imagen *' : 'Image title *'}
                    </label>
                    <input
                      id="media-title"
                      type="text"
                      value={newTitleEs}
                      onChange={(e) => setNewTitleEs(e.target.value)}
                      placeholder="Ej. Vista 3D Planta Hotelera Nivel 4"
                      className="w-full rounded-lg border border-[#E1E7DF] px-3 py-2 text-[#212824]"
                    />
                  </div>
                  <div>
                    <label htmlFor="media-cat" className="block font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Categoría oficial (13 disponibles)' : 'Official category (13 available)'}
                    </label>
                    <select
                      id="media-cat"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as MediaAsset['category'])}
                      className="w-full rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3 py-2 text-[#212824]"
                    >
                      {mediaCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="media-url" className="block font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'URL del objeto (R2 / S3 / Public)' : 'Object URL (R2 / S3 / Public)'}
                    </label>
                    <input
                      id="media-url"
                      type="text"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      className="w-full rounded-lg border border-[#E1E7DF] px-3 py-2 font-mono text-[#212824]"
                    />
                  </div>
                  <div>
                    <label htmlFor="media-ver" className="block font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Versión del software asociada' : 'Associated software version'}
                    </label>
                    <input
                      id="media-ver"
                      type="text"
                      value={newVersion}
                      onChange={(e) => setNewVersion(e.target.value)}
                      className="w-full rounded-lg border border-[#E1E7DF] px-3 py-2 font-mono text-[#212824]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="media-desc" className="block font-semibold text-[#212824] mb-1">
                      {locale === 'es' ? 'Descripción y texto alternativo' : 'Description and alt text'}
                    </label>
                    <input
                      id="media-desc"
                      type="text"
                      value={newDescEs}
                      onChange={(e) => setNewDescEs(e.target.value)}
                      placeholder="Descripción técnica de la captura..."
                      className="w-full rounded-lg border border-[#E1E7DF] px-3 py-2 text-[#212824]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#212824] text-[#CBF780] font-semibold hover:bg-[#34483B]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{locale === 'es' ? 'Registrar en Media Library' : 'Register in Media Library'}</span>
                    </button>
                  </div>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mediaAssets.map((asset) => (
                  <div
                    key={asset.id}
                    className="rounded-xl border border-[#E1E7DF] bg-white p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="aspect-video rounded-lg overflow-hidden bg-[#212824]">
                        <img
                          src={asset.imageUrl}
                          alt={asset.altEs}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#34483B]">
                        <span>{asset.category}</span>
                        <span>
                          #{asset.displayOrder} · {asset.softwareVersion} · {asset.updatedAt}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#212824]">{asset.titleEs}</h3>
                      <p className="text-xs text-[#59645D]">{asset.descriptionEs}</p>
                    </div>
                    <div className="pt-2 border-t border-[#E1E7DF] flex items-center justify-between text-xs">
                      <span className="font-mono text-[#59645D]">
                        {asset.published ? 'Estado: Publicado' : 'Estado: Borrador'}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateMediaAsset(asset.id, { published: !asset.published })}
                        className="font-semibold text-[#212824] hover:text-[#34483B] underline"
                      >
                        {asset.published ? 'Pasar a borrador' : 'Publicar captura'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-6">
              <div>
                <h2 className="text-base font-bold text-[#212824]">
                  {locale === 'es'
                    ? 'Administración de planes y precios (Almacenamiento exacto en centavos USD)'
                    : 'Plans & Pricing Management (Exact USD Cents Storage)'}
                </h2>
                <p className="text-xs text-[#59645D] mt-1">
                  {locale === 'es'
                    ? 'Cualquier ajuste se refleja inmediatamente en la página principal, página de precios y formulario de solicitud comercial.'
                    : 'Any change immediately synchronizes with the Home page, Pricing table, and License Request modal.'}
                </p>
              </div>

              <div className="divide-y divide-[#E1E7DF]">
                {plans.map((p) => (
                  <div key={p.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-[#34483B]">
                        {p.code} · {p.status.toUpperCase()}
                      </div>
                      <div className="text-sm font-bold text-[#212824]">{p.nameEs}</div>
                      <div className="text-xs font-mono text-[#59645D]">
                        Precio actual: {formatUsdFromCents(p.totalPriceCents)} ({p.totalPriceCents} cents)
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.01"
                        aria-label={`Nuevo precio USD para ${p.code}`}
                        placeholder={(p.totalPriceCents / 100).toFixed(2)}
                        value={editingPriceDollars[p.id] ?? ''}
                        onChange={(e) =>
                          setEditingPriceDollars((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                        className="w-28 rounded-lg border border-[#E1E7DF] px-3 py-1.5 text-xs font-mono text-[#212824]"
                      />
                      <button
                        type="button"
                        onClick={() => handleSavePlanPrice(p.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B]"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Actualizar USD</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Solicitudes comerciales de licencias (Leads)' : 'Commercial License Requests (Leads)'}
              </h2>
              <div className="divide-y divide-[#E1E7DF]">
                {leads.map((lead) => (
                  <div key={lead.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="font-mono text-[#34483B]">
                        {lead.id.toUpperCase()} · {lead.createdAt.slice(0, 10)} · {lead.country}
                      </div>
                      <div className="text-sm font-bold text-[#212824]">
                        {lead.fullName} — {lead.company}
                      </div>
                      <div className="text-[#59645D]">
                        {lead.email} · <span className="font-semibold text-[#212824]">{lead.planName} ({lead.planPriceUsd})</span>
                      </div>
                      {lead.message && <p className="text-[#59645D] italic">“{lead.message}”</p>}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Estado de solicitud ${lead.id}`}
                        value={lead.status}
                        onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadRequest['status'])}
                        className="rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3 py-1.5 text-xs font-semibold text-[#212824]"
                      >
                        <option value="new">Nueva (New)</option>
                        <option value="in_review">En revisión</option>
                        <option value="contacted">Contactado</option>
                        <option value="approved">Aprobada / Licencia emitida</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'licenses' && (
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Servicio Central de Licencias' : 'Central Licensing Service'}
              </h2>
              <div className="divide-y divide-[#E1E7DF] text-xs font-mono tabular-nums">
                {licenses.map((lic) => (
                  <div key={lic.id} className="py-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#212824]">{lic.licenseKey}</span>
                      <span className="text-[#34483B] uppercase">{lic.status}</span>
                    </div>
                    <div className="font-sans text-[#59645D]">
                      {lic.company} ({lic.customerEmail}) — {lic.planName}
                    </div>
                    <div className="text-[#59645D]">
                      Activaciones: {lic.activeDevices}/{lic.maxDevices} · Gracia offline: {lic.offlineGraceDays}d
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Gestión de tickets de soporte técnico' : 'Technical Support Ticket Management'}
              </h2>
              <div className="divide-y divide-[#E1E7DF] text-xs">
                {tickets.map((tkt) => (
                  <div key={tkt.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="font-mono text-[#34483B]">
                        {tkt.ticketCode} · {tkt.category.toUpperCase()} · Prioridad: {tkt.priority.toUpperCase()}
                      </div>
                      <div className="text-sm font-bold text-[#212824]">{tkt.subject}</div>
                      <div className="text-[#59645D]">{tkt.description}</div>
                      <div className="text-[#59645D]">
                        Cliente: {tkt.customerName} ({tkt.customerEmail}) · Versión: {tkt.softwareVersion}
                      </div>
                    </div>

                    <select
                      aria-label={`Estado de ticket ${tkt.ticketCode}`}
                      value={tkt.status}
                      onChange={(e) => updateTicketStatus(tkt.id, e.target.value as SupportTicket['status'])}
                      className="rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] px-3 py-1.5 text-xs font-semibold text-[#212824] shrink-0"
                    >
                      <option value="open">Abierto</option>
                      <option value="in_review">En revisión</option>
                      <option value="pending_customer">Pendiente del cliente</option>
                      <option value="resolved">Resuelto</option>
                      <option value="closed">Cerrado</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#212824]">
                {locale === 'es' ? 'Registro de auditoría de operaciones (Audit Logs)' : 'Administrative Operations Audit Logs'}
              </h2>
              <div className="divide-y divide-[#E1E7DF] text-xs font-mono">
                {auditLogs.map((log) => (
                  <div key={log.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[#34483B]">[{log.module}]</span>{' '}
                      <span className="font-sans font-semibold text-[#212824]">{log.action}</span>
                    </div>
                    <div className="text-[#59645D] shrink-0">
                      {log.actor} ({log.role}) · {log.timestamp.slice(0, 19).replace('T', ' ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
