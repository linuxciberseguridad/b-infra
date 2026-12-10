'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useBwp } from '@/lib/bwp-context';
import { BwpLogo } from './bwp-logo';
import { LicenseRequestModal } from './license-request-modal';
import { Menu, X } from 'lucide-react';

export function PortalShell({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, openLicenseModal } = useBwp();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      href: '/features',
      labelEs: 'Funcionalidades',
      labelEn: 'Features',
    },
    {
      href: '/industries',
      labelEs: 'Sectores',
      labelEn: 'Industries',
    },
    {
      href: '/showcase',
      labelEs: 'Showcase',
      labelEn: 'Showcase',
    },
    {
      href: '/pricing',
      labelEs: 'Precios',
      labelEn: 'Pricing',
    },
    {
      href: '/docs',
      labelEs: 'Recursos',
      labelEn: 'Resources',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#212824]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-6 lg:gap-8 px-4 sm:px-6 py-3">
          {/* Zone 1: Single Brand Wordmark */}
          <Link href="/" className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#212824]">
            <BwpLogo variant="dark" />
          </Link>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#59645D]">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#212824] ${
                    active ? 'text-[#212824] font-semibold underline decoration-[#CBF780] decoration-2 underline-offset-8' : ''
                  }`}
                >
                  {locale === 'es' ? item.labelEs : item.labelEn}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (plus mobile menu icon on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openLicenseModal('plan-1y')}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'es' ? 'Obtener licencia' : 'Get License'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={locale === 'es' ? 'Abrir menú de navegación' : 'Toggle navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#E1E7DF] text-[#212824]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E1E7DF] bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5 text-sm font-medium text-[#212824]">
              <Link href="/product" onClick={() => setMobileMenuOpen(false)}>
                {locale === 'es' ? 'Producto' : 'Product'}
              </Link>
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                  {locale === 'es' ? item.labelEs : item.labelEn}
                </Link>
              ))}
              <Link href="/downloads" onClick={() => setMobileMenuOpen(false)}>
                {locale === 'es' ? 'Centro de descargas' : 'Download Center'}
              </Link>
              <Link href="/support" onClick={() => setMobileMenuOpen(false)}>
                {locale === 'es' ? 'Soporte técnico' : 'Technical Support'}
              </Link>
              <Link href="/account" onClick={() => setMobileMenuOpen(false)}>
                {locale === 'es' ? 'Mi cuenta (Portal cliente)' : 'My Account (Customer Portal)'}
              </Link>
              <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                {locale === 'es' ? 'Panel Admin BWP' : 'BWP Admin Panel'}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Secondary Engineering Utility Bar */}
      <div className="bg-[#F8FAF7] border-b border-[#E1E7DF] text-xs text-[#59645D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/product" className="hover:text-[#212824] whitespace-nowrap shrink-0">
              {locale === 'es' ? 'Descripción del Producto' : 'Product Overview'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/downloads" className="hover:text-[#212824] whitespace-nowrap shrink-0">
              {locale === 'es' ? 'Descargas (v2.4.0 x64)' : 'Downloads (v2.4.0 x64)'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/release-notes" className="hover:text-[#212824] whitespace-nowrap shrink-0">
              {locale === 'es' ? 'Actualizaciones' : 'Release Notes'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/support" className="hover:text-[#212824] whitespace-nowrap shrink-0">
              {locale === 'es' ? 'Soporte' : 'Support'}
            </Link>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <Link
              href="/account"
              className={`hover:text-[#212824] whitespace-nowrap shrink-0 ${
                pathname === '/account' ? 'font-semibold text-[#212824]' : ''
              }`}
            >
              {locale === 'es' ? 'Mi cuenta' : 'Customer Portal'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/admin"
              className={`hover:text-[#212824] whitespace-nowrap shrink-0 ${
                pathname === '/admin' ? 'font-semibold text-[#212824]' : ''
              }`}
            >
              {locale === 'es' ? 'Administración BWP' : 'BWP Admin'}
            </Link>
            <span aria-hidden="true">·</span>
            <div
              role="group"
              aria-label={locale === 'es' ? 'Selector de idioma' : 'Language selector'}
              className="inline-flex items-center rounded-md border border-[#E1E7DF] bg-white p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale('es')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'es' ? 'bg-[#212824] text-[#CBF780]' : 'text-[#59645D] hover:text-[#212824]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'en' ? 'bg-[#212824] text-[#CBF780]' : 'text-[#59645D] hover:text-[#212824]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Section 12. Official Footer */}
      <footer className="bg-[#212824] text-white border-t border-[#34483B]">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#34483B]">
            <div className="lg:col-span-2 space-y-4">
              <BwpLogo variant="light" />
              <p className="text-sm text-[#E1E7DF]/80 max-w-sm leading-relaxed">
                {locale === 'es'
                  ? 'Plataforma profesional de escritorio para Windows que transforma planos arquitectónicos en proyectos de infraestructura tecnológica 2D y 3D.'
                  : 'Professional Windows desktop engineering studio transforming architectural floor plans into 2D and 3D technology infrastructure projects.'}
              </p>
              <p className="text-xs font-mono text-[#CBF780]">
                Engineering the Connected World.
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="font-semibold text-white">
                {locale === 'es' ? 'Producto y Módulos' : 'Product & Modules'}
              </p>
              <ul className="space-y-2 text-[#E1E7DF]/80 text-xs">
                <li>
                  <Link href="/product" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Descripción general' : 'Product Overview'}
                  </Link>
                </li>
                <li>
                  <Link href="/features/2d-design" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Diseño 2D y Arquitectura' : '2D Architectural Design'}
                  </Link>
                </li>
                <li>
                  <Link href="/features/3d-visualization" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Visualización 3D' : '3D Visualization'}
                  </Link>
                </li>
                <li>
                  <Link href="/features/network-design" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Redes y Cableado Estructurado' : 'Networks & Structured Cabling'}
                  </Link>
                </li>
                <li>
                  <Link href="/features/wifi-planning" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Wi-Fi y Mapas RF' : 'Wi-Fi & RF Heatmaps'}
                  </Link>
                </li>
                <li>
                  <Link href="/features/video-surveillance" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Videovigilancia IP' : 'IP Video Surveillance'}
                  </Link>
                </li>
                <li>
                  <Link href="/features/access-control" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Control de Acceso' : 'Access Control'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="font-semibold text-white">
                {locale === 'es' ? 'Recursos y Comercial' : 'Resources & Commercial'}
              </p>
              <ul className="space-y-2 text-[#E1E7DF]/80 text-xs">
                <li>
                  <Link href="/industries" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Sectores e Industrias' : 'Industries & Sectors'}
                  </Link>
                </li>
                <li>
                  <Link href="/showcase" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Showcase de Proyectos' : 'Project Showcase'}
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Licencias y Precios (USD)' : 'Licenses & Pricing (USD)'}
                  </Link>
                </li>
                <li>
                  <Link href="/downloads" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Centro de Descargas' : 'Download Center'}
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Documentación Técnica' : 'Technical Documentation'}
                  </Link>
                </li>
                <li>
                  <Link href="/release-notes" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Notas de Lanzamiento' : 'Release Notes'}
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Centro de Soporte' : 'Support Center'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="font-semibold text-white">
                {locale === 'es' ? 'Corporativo y Legal' : 'Corporate & Legal'}
              </p>
              <ul className="space-y-2 text-[#E1E7DF]/80 text-xs">
                <li>
                  <Link href="/about" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Acerca de BWP Software' : 'About BWP Software'}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Contacto Comercial' : 'Commercial Contact'}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Términos de Servicio' : 'Terms of Service'}
                  </Link>
                </li>
                <li>
                  <Link href="/eula" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Acuerdo de Licencia (EULA)' : 'End-User License Agreement (EULA)'}
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Portal del Cliente' : 'Customer Portal'}
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#CBF780] transition-colors">
                    {locale === 'es' ? 'Panel Administrativo BWP' : 'BWP Admin Console'}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E1E7DF]/75">
            <div>
              <span className="font-semibold text-white">BWP InfraDesign Studio</span> — Created by Bryan Carcamo. A product by{' '}
              <span className="text-[#CBF780] font-medium">BWP Software</span>.
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span>Windows 64-bit Professional Desktop Edition</span>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} BWP Software. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>

      <LicenseRequestModal />
    </div>
  );
}
