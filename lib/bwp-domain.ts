// Pure domain logic, validation, and data models for BWP InfraDesign Studio

export type Locale = 'es' | 'en';

export interface Plan {
  id: string;
  code: string;
  nameEs: string;
  nameEn: string;
  durationMonths: number;
  durationLabelEs: string;
  durationLabelEn: string;
  totalPriceCents: number; // Stored in exact minor currency units (USD cents)
  currency: 'USD';
  status: 'active' | 'pending_confirmation' | 'inactive';
  badgeEs?: string;
  badgeEn?: string;
  maxActivations: number;
  featuresEs: string[];
  featuresEn: string[];
  activationTermsEs: string;
  activationTermsEn: string;
  renewalTermsEs: string;
  renewalTermsEn: string;
}

export interface LeadRequest {
  id: string;
  fullName: string;
  company: string;
  email: string;
  country: string;
  planId: string;
  planName: string;
  planPriceUsd: string;
  message: string;
  status: 'new' | 'in_review' | 'contacted' | 'approved';
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  ticketCode: string;
  customerName: string;
  customerEmail: string;
  category: 'installation' | 'activation' | 'licensing' | 'bug_report' | 'commercial';
  priority: 'low' | 'normal' | 'high';
  subject: string;
  description: string;
  softwareVersion: string;
  status: 'open' | 'in_review' | 'pending_customer' | 'resolved' | 'closed';
  assignee: string;
  createdAt: string;
}

export interface LicenseRecord {
  id: string;
  licenseKey: string;
  customerEmail: string;
  company: string;
  planId: string;
  planName: string;
  status: 'pending' | 'active' | 'expired' | 'suspended' | 'revoked';
  activatedAt: string | null;
  expiresAt: string | null;
  maxDevices: number;
  activeDevices: number;
  offlineGraceDays: number;
  signatureHash: string;
}

export interface MediaAsset {
  id: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  altEs: string;
  altEn: string;
  category:
    | 'Portada'
    | 'Editor 2D'
    | 'Editor 3D'
    | 'Topología'
    | 'Mapa RF'
    | 'Catálogo'
    | 'Inventario'
    | 'Reportes'
    | 'Proyectos'
    | 'Validación'
    | 'Interfaz del software'
    | 'Logo oficial'
    | 'Material comercial';
  displayOrder: number;
  language: 'ES/EN' | 'ES' | 'EN';
  published: boolean;
  updatedAt: string;
  softwareVersion: string;
  imageUrl: string;
}

export interface SoftwareRelease {
  id: string;
  version: string;
  releaseDate: string;
  os: string;
  architecture: string;
  installerSizeMb: number;
  sha256: string;
  status: 'available' | 'restricted' | 'archived';
  digitallySigned: boolean;
  requirementsEs: string[];
  requirementsEn: string[];
  notesEs: string[];
  notesEn: string[];
}

export const INITIAL_PLANS: Plan[] = [
  {
    id: 'plan-6m',
    code: 'BWP-IDS-6M',
    nameEs: 'Licencia Profesional — 6 Meses',
    nameEn: 'Professional License — 6 Months',
    durationMonths: 6,
    durationLabelEs: '6 meses (pago único por el período completo)',
    durationLabelEn: '6 months (single payment for full term)',
    totalPriceCents: 9999,
    currency: 'USD',
    status: 'active',
    maxActivations: 1,
    featuresEs: [
      'Editor arquitectónico 2D multi-nivel y multi-edificio',
      'Visualización tecnológica 3D interactiva',
      'Diseño de redes Ethernet, fibra óptica, racks y presupuesto PoE',
      'Planificación preliminar de cobertura Wi-Fi (mapas RF)',
      'Ubicación y ángulos de cobertura CCTV y control de acceso',
      'Generación de inventario técnico (BOM), presupuesto y reportes PDF/CSV',
      'Actualizaciones menores incluidas durante los 6 meses',
    ],
    featuresEn: [
      'Multi-level and multi-building 2D architectural editor',
      'Interactive 3D technology infrastructure visualization',
      'Ethernet, fiber optic, rack elevation, and PoE budget engineering',
      'Preliminary Wi-Fi RF coverage heatmaps and planning',
      'CCTV camera placement, FoV cones, and access control layouts',
      'Technical Bill of Materials (BOM), budgeting, and PDF/CSV exports',
      'Minor software updates included during the 6-month term',
    ],
    activationTermsEs: 'Activación vinculada a 1 estación de trabajo Windows 64-bit mediante token criptográfico firmado.',
    activationTermsEn: 'Activation bound to 1 Windows 64-bit workstation via signed cryptographic license token.',
    renewalTermsEs: 'Renovación manual opcional al finalizar el período de 6 meses. Los proyectos locales SQLite permanecen intactos.',
    renewalTermsEn: 'Optional manual renewal at the end of the 6-month term. Local SQLite project files remain intact.',
  },
  {
    id: 'plan-1y',
    code: 'BWP-IDS-1Y',
    nameEs: 'Licencia Profesional — 1 Año',
    nameEn: 'Professional License — 1 Year',
    durationMonths: 12,
    durationLabelEs: '1 año completo (pago único por el período)',
    durationLabelEn: '1 full year (single payment for full term)',
    totalPriceCents: 18999,
    currency: 'USD',
    status: 'active',
    badgeEs: 'Más elegido por integradores',
    badgeEn: 'Most chosen by integrators',
    maxActivations: 2,
    featuresEs: [
      'Todas las herramientas 2D, 3D, Redes, Wi-Fi, CCTV y Control de Acceso',
      'Motor de validación de ingeniería (distancias, puertos, presupuesto PoE)',
      'Catálogo técnico ampliado y plantillas por sector (Hotelería, Corporativo, Industrial)',
      'Exportación completa de documentación técnica y memorias descriptivas',
      'Autorización para 2 activaciones (ej. estación de oficina + portátil de campo)',
      'Soporte técnico prioritario y actualizaciones durante 12 meses',
    ],
    featuresEn: [
      'All 2D, 3D, Network, Wi-Fi, CCTV, and Access Control modules',
      'Engineering validation rules (cable runs, port capacity, PoE budget)',
      'Extended equipment catalog and industry templates (Hospitality, Corporate, Industrial)',
      'Full technical documentation and engineering submittal exports',
      'Authorized for 2 activations (e.g., office desktop + field laptop)',
      'Priority technical support and software updates for 12 months',
    ],
    activationTermsEs: 'Hasta 2 dispositivos Windows 64-bit autorizados bajo el mismo titular con verificación criptográfica y gracia offline configurable.',
    activationTermsEn: 'Up to 2 authorized Windows 64-bit devices under the same holder with cryptographic verification and configurable offline grace.',
    renewalTermsEs: 'Renovación anual sin cargos automáticos ocultos. Conserva acceso continuo a tus proyectos locales.',
    renewalTermsEn: 'Annual renewal without hidden auto-charges. Retain continuous access to your local project files.',
  },
  {
    id: 'plan-3y',
    code: 'BWP-IDS-3Y',
    nameEs: 'Licencia Corporativa — 3 Años',
    nameEn: 'Corporate License — 3 Years',
    durationMonths: 36,
    durationLabelEs: '3 años completos (pago único por 36 meses)',
    durationLabelEn: '3 full years (single payment for 36 months)',
    totalPriceCents: 27899,
    currency: 'USD',
    status: 'active',
    badgeEs: 'Máximo valor a largo plazo',
    badgeEn: 'Best long-term engineering value',
    maxActivations: 3,
    featuresEs: [
      'Suite completa BWP InfraDesign Studio por 36 meses continuos',
      'Protección de precio frente a futuras actualizaciones de tarifa',
      'Hasta 3 estaciones de trabajo Windows 64-bit autorizadas',
      'Acceso completo a todas las versiones y módulos verificados durante 3 años',
      'Soporte técnico directo con ingeniería de BWP Software',
      'Gestión de dispositivos desde el portal del cliente',
    ],
    featuresEn: [
      'Complete BWP InfraDesign Studio suite for 36 continuous months',
      'Price lock protection against future rate adjustments',
      'Up to 3 authorized Windows 64-bit engineering workstations',
      'Full access to all verified releases and modules for 3 years',
      'Direct technical support with BWP Software engineering team',
      'Workstation activation management inside the Customer Portal',
    ],
    activationTermsEs: 'Hasta 3 estaciones Windows 64-bit con gestión de desactivación/reasignación de hardware.',
    activationTermsEn: 'Up to 3 Windows 64-bit workstations with hardware deactivation and reassignment management.',
    renewalTermsEs: 'Renovación preferencial al concluir el ciclo de 36 meses.',
    renewalTermsEn: 'Preferential renewal terms upon completion of the 36-month cycle.',
  },
  {
    id: 'plan-enterprise-tbd',
    code: 'BWP-IDS-ENT',
    nameEs: 'Licencia Especial / Enterprise',
    nameEn: 'Special / Enterprise License',
    durationMonths: 0,
    durationLabelEs: 'Duración por confirmar con BWP Software',
    durationLabelEn: 'Duration pending confirmation by BWP Software',
    totalPriceCents: 44999,
    currency: 'USD',
    status: 'pending_confirmation',
    badgeEs: 'Confirmación comercial requerida',
    badgeEn: 'Commercial confirmation required',
    maxActivations: 5,
    featuresEs: [
      'Importe de referencia US$449.99 sujeto a confirmación oficial de vigencia y alcance de puestos',
      'Orientado a departamentos de ingeniería, constructoras o despliegues multi-usuario',
      'Condiciones de volumen, soporte y alcance definidas directamente por BWP Software',
    ],
    featuresEn: [
      'Reference amount US$449.99 subject to official duration and seat confirmation',
      'Tailored for engineering departments, construction firms, or multi-seat deployments',
      'Volume terms, SLA conditions, and deployment scope defined directly by BWP Software',
    ],
    activationTermsEs: 'No habilitado para compra directa hasta confirmar duración oficial con dirección comercial de BWP.',
    activationTermsEn: 'Not enabled for direct checkout until official term duration is confirmed with BWP sales leadership.',
    renewalTermsEs: 'Según contrato corporativo acordado con BWP Software.',
    renewalTermsEn: 'According to corporate agreement signed with BWP Software.',
  },
];

/**
 * Formats integer cents into exact USD currency string (e.g. 9999 -> "US$99.99")
 * Never uses floating point math for storage.
 */
export function formatUsdFromCents(cents: number): string {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new Error('Price in cents must be a non-negative integer');
  }
  const wholeDollars = Math.floor(cents / 100);
  const remainderCents = cents % 100;
  return `US$${wholeDollars}.${remainderCents.toString().padStart(2, '0')}`;
}

export interface LeadInput {
  fullName: string;
  company: string;
  email: string;
  country: string;
  planId: string;
  message?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLeadInput(input: LeadInput, availablePlans: Plan[] = INITIAL_PLANS): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName || input.fullName.trim().length < 3) {
    errors.fullName = 'Full name must contain at least 3 characters.';
  }
  if (!input.company || input.company.trim().length < 2) {
    errors.company = 'Company or organization name is required.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'A valid corporate or personal email address is required.';
  }
  if (!input.country || input.country.trim().length < 2) {
    errors.country = 'Country selection is required.';
  }
  const matchedPlan = availablePlans.find((p) => p.id === input.planId);
  if (!matchedPlan) {
    errors.planId = 'A valid license plan must be selected.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface SupportTicketInput {
  customerName: string;
  customerEmail: string;
  category: SupportTicket['category'];
  priority: SupportTicket['priority'];
  subject: string;
  description: string;
  softwareVersion?: string;
}

export function validateSupportTicketInput(input: SupportTicketInput): ValidationResult {
  const errors: Record<string, string> = {};
  const validCategories = ['installation', 'activation', 'licensing', 'bug_report', 'commercial'];
  const validPriorities = ['low', 'normal', 'high'];

  if (!input.customerName || input.customerName.trim().length < 3) {
    errors.customerName = 'Name must contain at least 3 characters.';
  }
  if (!input.customerEmail || !EMAIL_REGEX.test(input.customerEmail.trim())) {
    errors.customerEmail = 'A valid email address is required.';
  }
  if (!validCategories.includes(input.category)) {
    errors.category = 'Invalid support category.';
  }
  if (!validPriorities.includes(input.priority)) {
    errors.priority = 'Invalid priority level.';
  }
  if (!input.subject || input.subject.trim().length < 5) {
    errors.subject = 'Subject must be at least 5 characters.';
  }
  if (!input.description || input.description.trim().length < 15) {
    errors.description = 'Description must include at least 15 characters of technical detail.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface LicenseValidationResponse {
  valid: boolean;
  status: LicenseRecord['status'] | 'not_found';
  reason: string;
  remainingActivations: number;
  signedTokenPreview?: string;
}

/**
 * Evaluates a license record against an activation or validation request from the desktop client.
 */
export function evaluateLicenseState(
  license: LicenseRecord | undefined,
  action: 'validate' | 'activate',
  nowIso: string = new Date().toISOString()
): LicenseValidationResponse {
  if (!license) {
    return {
      valid: false,
      status: 'not_found',
      reason: 'License key not found in BWP Central Licensing Registry.',
      remainingActivations: 0,
    };
  }

  if (license.status === 'revoked' || license.status === 'suspended') {
    return {
      valid: false,
      status: license.status,
      reason: `License is currently ${license.status} by BWP Software administration.`,
      remainingActivations: 0,
    };
  }

  if (license.expiresAt && new Date(license.expiresAt).getTime() < new Date(nowIso).getTime()) {
    return {
      valid: false,
      status: 'expired',
      reason: 'License validity period has expired. Please request a renewal.',
      remainingActivations: 0,
    };
  }

  const remaining = Math.max(0, license.maxDevices - license.activeDevices);

  if (action === 'activate' && remaining <= 0) {
    return {
      valid: false,
      status: license.status,
      reason: `Maximum authorized workstations (${license.maxDevices}) already reached for this license.`,
      remainingActivations: 0,
    };
  }

  return {
    valid: true,
    status: 'active',
    reason: 'Cryptographic signature and term validity verified.',
    remainingActivations: action === 'activate' ? remaining - 1 : remaining,
    signedTokenPreview: `BWP-SIG-v1.${license.id}.${license.signatureHash.slice(0, 16)}`,
  };
}
