'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Locale,
  Plan,
  LeadRequest,
  SupportTicket,
  LicenseRecord,
  MediaAsset,
  SoftwareRelease,
  INITIAL_PLANS,
  formatUsdFromCents,
} from './bwp-domain';
import {
  INITIAL_LEADS,
  INITIAL_TICKETS,
  INITIAL_LICENSES,
  INITIAL_MEDIA_ASSETS,
  SOFTWARE_RELEASES,
} from './bwp-catalog';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  module: string;
}

interface BwpContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  plans: Plan[];
  updatePlanPrice: (planId: string, newPriceCents: number, newStatus?: Plan['status']) => void;
  leads: LeadRequest[];
  addLead: (lead: Omit<LeadRequest, 'id' | 'status' | 'createdAt' | 'planName' | 'planPriceUsd'>) => LeadRequest;
  updateLeadStatus: (leadId: string, status: LeadRequest['status']) => void;
  tickets: SupportTicket[];
  addTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketCode' | 'status' | 'assignee' | 'createdAt'>) => SupportTicket;
  updateTicketStatus: (ticketId: string, status: SupportTicket['status']) => void;
  licenses: LicenseRecord[];
  mediaAssets: MediaAsset[];
  addMediaAsset: (asset: Omit<MediaAsset, 'id' | 'updatedAt'>) => void;
  updateMediaAsset: (id: string, patch: Partial<MediaAsset>) => void;
  releases: SoftwareRelease[];
  auditLogs: AuditLogEntry[];
  requestLicenseModalPlanId: string | null;
  openLicenseModal: (planId?: string) => void;
  closeLicenseModal: () => void;
}

const BwpContext = createContext<BwpContextValue | null>(null);

const STORAGE_KEY = 'bwp_infradesign_portal_state_v1';

export function BwpProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('es');
  const [plans, setPlans] = useState<Plan[]>(INITIAL_PLANS);
  const [leads, setLeads] = useState<LeadRequest[]>(INITIAL_LEADS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [licenses] = useState<LicenseRecord[]>(INITIAL_LICENSES);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(INITIAL_MEDIA_ASSETS);
  const [releases] = useState<SoftwareRelease[]>(SOFTWARE_RELEASES);
  const [requestLicenseModalPlanId, setRequestLicenseModalPlanId] = useState<string | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([
    {
      id: 'aud-1',
      timestamp: '2026-12-10T09:00:00.000Z',
      actor: 'Bryan Carcamo',
      role: 'Super Administrator',
      action: 'Verificación de catálogo de precios oficiales (US$99.99 / US$189.99 / US$278.99)',
      module: 'Pricing',
    },
    {
      id: 'aud-2',
      timestamp: '2026-12-10T09:15:00.000Z',
      actor: 'BWP Release Bot',
      role: 'License Manager',
      action: 'Publicación de hash SHA-256 para instalador Windows x64 v2.4.0',
      module: 'Releases',
    },
  ]);

  useEffect(() => {
    const hydrateFromStorage = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.locale === 'es' || parsed.locale === 'en') setLocaleState(parsed.locale);
          if (Array.isArray(parsed.plans) && parsed.plans.length > 0) setPlans(parsed.plans);
          if (Array.isArray(parsed.leads)) setLeads(parsed.leads);
          if (Array.isArray(parsed.tickets)) setTickets(parsed.tickets);
          if (Array.isArray(parsed.mediaAssets) && parsed.mediaAssets.length > 0) {
            setMediaAssets(parsed.mediaAssets);
          }
          if (Array.isArray(parsed.auditLogs)) setAuditLogs(parsed.auditLogs);
        }
      } catch {
        // Ignore storage parse error
      }
    };
    const timer = window.setTimeout(hydrateFromStorage, 0);
    window.addEventListener('storage', hydrateFromStorage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('storage', hydrateFromStorage);
    };
  }, []);

  const persist = (next: {
    locale?: Locale;
    plans?: Plan[];
    leads?: LeadRequest[];
    tickets?: SupportTicket[];
    mediaAssets?: MediaAsset[];
    auditLogs?: AuditLogEntry[];
  }) => {
    try {
      const payload = {
        locale: next.locale ?? locale,
        plans: next.plans ?? plans,
        leads: next.leads ?? leads,
        tickets: next.tickets ?? tickets,
        mediaAssets: next.mediaAssets ?? mediaAssets,
        auditLogs: next.auditLogs ?? auditLogs,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  };

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    persist({ locale: loc });
  };

  const appendAudit = (action: string, module: string, role = 'Super Administrator') => {
    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'Bryan Carcamo (BWP Admin)',
      role,
      action,
      module,
    };
    const nextLogs = [entry, ...auditLogs];
    setAuditLogs(nextLogs);
    return nextLogs;
  };

  const updatePlanPrice = (planId: string, newPriceCents: number, newStatus?: Plan['status']) => {
    const nextPlans = plans.map((p) =>
      p.id === planId
        ? {
            ...p,
            totalPriceCents: newPriceCents,
            status: newStatus ?? p.status,
          }
        : p
    );
    setPlans(nextPlans);
    const nextLogs = appendAudit(
      `Actualización de plan ${planId} a ${formatUsdFromCents(newPriceCents)}`,
      'Pricing'
    );
    persist({ plans: nextPlans, auditLogs: nextLogs });
  };

  const addLead = (
    input: Omit<LeadRequest, 'id' | 'status' | 'createdAt' | 'planName' | 'planPriceUsd'>
  ): LeadRequest => {
    const selectedPlan = plans.find((p) => p.id === input.planId) ?? plans[0];
    const newLead: LeadRequest = {
      ...input,
      id: `lead-${Date.now()}`,
      planName: locale === 'es' ? selectedPlan.nameEs : selectedPlan.nameEn,
      planPriceUsd: formatUsdFromCents(selectedPlan.totalPriceCents),
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    const nextLeads = [newLead, ...leads];
    setLeads(nextLeads);
    const nextLogs = appendAudit(
      `Nueva solicitud de licencia registrada: ${input.company} (${newLead.planPriceUsd})`,
      'Leads',
      'Sales Manager'
    );
    persist({ leads: nextLeads, auditLogs: nextLogs });
    return newLead;
  };

  const updateLeadStatus = (leadId: string, status: LeadRequest['status']) => {
    const nextLeads = leads.map((l) => (l.id === leadId ? { ...l, status } : l));
    setLeads(nextLeads);
    const nextLogs = appendAudit(`Estado de solicitud ${leadId} cambiado a ${status}`, 'Leads', 'Sales Manager');
    persist({ leads: nextLeads, auditLogs: nextLogs });
  };

  const addTicket = (
    input: Omit<SupportTicket, 'id' | 'ticketCode' | 'status' | 'assignee' | 'createdAt'>
  ): SupportTicket => {
    const codeNum = 100 + tickets.length + 1;
    const newTicket: SupportTicket = {
      ...input,
      id: `tkt-${Date.now()}`,
      ticketCode: `BWP-SUP-2026-${codeNum}`,
      status: 'open',
      assignee: 'BWP Technical Support',
      createdAt: new Date().toISOString(),
    };
    const nextTickets = [newTicket, ...tickets];
    setTickets(nextTickets);
    const nextLogs = appendAudit(
      `Ticket de soporte creado: ${newTicket.ticketCode} (${input.category})`,
      'Support',
      'Technical Support'
    );
    persist({ tickets: nextTickets, auditLogs: nextLogs });
    return newTicket;
  };

  const updateTicketStatus = (ticketId: string, status: SupportTicket['status']) => {
    const nextTickets = tickets.map((t) => (t.id === ticketId ? { ...t, status } : t));
    setTickets(nextTickets);
    const nextLogs = appendAudit(
      `Estado de ticket ${ticketId} actualizado a ${status}`,
      'Support',
      'Technical Support'
    );
    persist({ tickets: nextTickets, auditLogs: nextLogs });
  };

  const addMediaAsset = (asset: Omit<MediaAsset, 'id' | 'updatedAt'>) => {
    const newAsset: MediaAsset = {
      ...asset,
      id: `media-${Date.now()}`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const nextMedia = [newAsset, ...mediaAssets];
    setMediaAssets(nextMedia);
    const nextLogs = appendAudit(`Nueva captura agregada: ${asset.titleEs} (${asset.category})`, 'Media Library', 'Content Manager');
    persist({ mediaAssets: nextMedia, auditLogs: nextLogs });
  };

  const updateMediaAsset = (id: string, patch: Partial<MediaAsset>) => {
    const nextMedia = mediaAssets.map((m) =>
      m.id === id ? { ...m, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } : m
    );
    setMediaAssets(nextMedia);
    const nextLogs = appendAudit(`Recurso multimedia actualizado: ${id}`, 'Media Library', 'Content Manager');
    persist({ mediaAssets: nextMedia, auditLogs: nextLogs });
  };

  const openLicenseModal = (planId?: string) => {
    setRequestLicenseModalPlanId(planId ?? 'plan-1y');
  };

  const closeLicenseModal = () => {
    setRequestLicenseModalPlanId(null);
  };

  return (
    <BwpContext.Provider
      value={{
        locale,
        setLocale,
        plans,
        updatePlanPrice,
        leads,
        addLead,
        updateLeadStatus,
        tickets,
        addTicket,
        updateTicketStatus,
        licenses,
        mediaAssets,
        addMediaAsset,
        updateMediaAsset,
        releases,
        auditLogs,
        requestLicenseModalPlanId,
        openLicenseModal,
        closeLicenseModal,
      }}
    >
      {children}
    </BwpContext.Provider>
  );
}

export function useBwp() {
  const ctx = useContext(BwpContext);
  if (!ctx) {
    throw new Error('useBwp must be used within BwpProvider');
  }
  return ctx;
}
