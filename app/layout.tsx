import type { Metadata } from 'next';
import { Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { BwpProvider } from '@/lib/bwp-context';
import { PortalShell } from '@/components/portal-shell';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
});

export const metadata: Metadata = {
  title: 'BWP InfraDesign Studio — Infrastructure Design & Engineering Software',
  description:
    'Diseña la infraestructura tecnológica antes de instalarla. Planifica redes, videovigilancia, Wi-Fi, cableado estructurado y control de acceso en 2D y 3D sobre planos arquitectónicos. Created by Bryan Carcamo — BWP Software.',
  keywords: [
    'Infrastructure Design Software',
    'Network Infrastructure Design',
    'IT Infrastructure Planning',
    'Network Design Software',
    'Structured Cabling Design',
    'Hotel Network Design Software',
    'CCTV Planning Software',
    'Wi-Fi Planning Software',
    'Technology Infrastructure Engineering',
    '3D Infrastructure Design',
    'Software de infraestructura tecnológica',
    'Software de diseño de redes',
  ],
  openGraph: {
    title: 'BWP InfraDesign Studio — Engineering the Connected World',
    description:
      'Del plano arquitectónico a la planificación tecnológica en 2D y 3D. Desarrollado por BWP Software (Created by Bryan Carcamo).',
    type: 'website',
    siteName: 'BWP InfraDesign Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BWP InfraDesign Studio — Infrastructure Design & Engineering Software',
    description:
      'Planifica redes, Wi-Fi, CCTV, cableado y control de acceso en 2D y 3D antes de ejecutar la instalación física.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'BWP InfraDesign Studio',
        operatingSystem: 'Windows 10, Windows 11 (64-bit)',
        applicationCategory: 'DesignApplication, EngineeringApplication',
        creator: {
          '@type': 'Person',
          name: 'Bryan Carcamo',
        },
        publisher: {
          '@type': 'Organization',
          name: 'BWP Software',
        },
        description:
          'Professional desktop software transforming architectural floor plans into 2D and 3D technology infrastructure engineering projects.',
        offers: [
          {
            '@type': 'Offer',
            name: '6-Month Professional License',
            price: '99.99',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: '1-Year Professional License',
            price: '189.99',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: '3-Year Corporate License',
            price: '278.99',
            priceCurrency: 'USD',
          },
        ],
      },
      {
        '@type': 'Organization',
        name: 'BWP Software',
        founder: 'Bryan Carcamo',
        slogan: 'Engineering the Connected World.',
      },
    ],
  };

  return (
    <html lang="es" className={`${manrope.variable} ${ibmPlexMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-[#212824]" suppressHydrationWarning>
        <BwpProvider>
          <PortalShell>{children}</PortalShell>
        </BwpProvider>
      </body>
    </html>
  );
}

