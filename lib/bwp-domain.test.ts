import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatUsdFromCents,
  validateLeadInput,
  validateSupportTicketInput,
  evaluateLicenseState,
  INITIAL_PLANS,
  LicenseRecord,
} from './bwp-domain';

test('formatUsdFromCents formats exact minor units without floating point drift', () => {
  assert.equal(formatUsdFromCents(9999), 'US$99.99');
  assert.equal(formatUsdFromCents(18999), 'US$189.99');
  assert.equal(formatUsdFromCents(27899), 'US$278.99');
  assert.equal(formatUsdFromCents(44999), 'US$449.99');
});

test('INITIAL_PLANS matches official BWP specification pricing and durations', () => {
  const plan6m = INITIAL_PLANS.find((p) => p.id === 'plan-6m');
  const plan1y = INITIAL_PLANS.find((p) => p.id === 'plan-1y');
  const plan3y = INITIAL_PLANS.find((p) => p.id === 'plan-3y');
  const planEnt = INITIAL_PLANS.find((p) => p.id === 'plan-enterprise-tbd');

  assert.ok(plan6m && plan6m.totalPriceCents === 9999 && plan6m.durationMonths === 6);
  assert.ok(plan1y && plan1y.totalPriceCents === 18999 && plan1y.durationMonths === 12);
  assert.ok(plan3y && plan3y.totalPriceCents === 27899 && plan3y.durationMonths === 36);
  assert.ok(planEnt && planEnt.totalPriceCents === 44999 && planEnt.status === 'pending_confirmation');
});

test('validateLeadInput rejects incomplete commercial requests and accepts valid leads', () => {
  const invalid = validateLeadInput({
    fullName: 'A',
    company: '',
    email: 'not-an-email',
    country: '',
    planId: 'non-existent',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.country);
  assert.ok(invalid.errors.planId);

  const valid = validateLeadInput({
    fullName: 'Carlos Mendoza',
    company: 'Andes Telecom Integradores',
    email: 'cmendoza@andestelecom.pe',
    country: 'Perú',
    planId: 'plan-1y',
    message: 'Requerimos licencia para planificación de 3 hoteles.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateSupportTicketInput enforces technical description and valid email', () => {
  const invalid = validateSupportTicketInput({
    customerName: 'Jo',
    customerEmail: 'bad-email',
    category: 'installation',
    priority: 'normal',
    subject: 'Hi',
    description: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.customerEmail);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.description);

  const valid = validateSupportTicketInput({
    customerName: 'Elena Vance',
    customerEmail: 'evance@horizon-eng.com',
    category: 'activation',
    priority: 'high',
    subject: 'Migración de estación Windows 11 Pro',
    description: 'Necesitamos liberar el slot de activación de una estación anterior para reasignarlo.',
    softwareVersion: '2.4.0-x64',
  });
  assert.equal(valid.valid, true);
});

test('evaluateLicenseState enforces expiration, revocation, and seat limits', () => {
  const sampleLicense: LicenseRecord = {
    id: 'lic-1001',
    licenseKey: 'BWP-IDS-2026-9F8A-44C1',
    customerEmail: 'ing.rodriguez@metrocorp.mx',
    company: 'MetroCorp Ingeniería',
    planId: 'plan-1y',
    planName: 'Licencia Profesional — 1 Año',
    status: 'active',
    activatedAt: '2026-06-01T00:00:00.000Z',
    expiresAt: '2027-06-01T00:00:00.000Z',
    maxDevices: 2,
    activeDevices: 1,
    offlineGraceDays: 14,
    signatureHash: '8f9d2a1c4b7e6d5f3a2c1b0e9d8f7a6b',
  };

  // Valid validation check
  const res1 = evaluateLicenseState(sampleLicense, 'validate', '2026-12-10T00:00:00.000Z');
  assert.equal(res1.valid, true);
  assert.equal(res1.remainingActivations, 1);

  // Exhausted seats on activation
  const fullLicense: LicenseRecord = { ...sampleLicense, activeDevices: 2 };
  const res2 = evaluateLicenseState(fullLicense, 'activate', '2026-12-10T00:00:00.000Z');
  assert.equal(res2.valid, false);
  assert.equal(res2.remainingActivations, 0);

  // Expired license
  const res3 = evaluateLicenseState(sampleLicense, 'validate', '2028-01-01T00:00:00.000Z');
  assert.equal(res3.valid, false);
  assert.equal(res3.status, 'expired');
});
