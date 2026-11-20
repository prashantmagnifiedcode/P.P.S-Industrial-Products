import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { RfqProvider } from '@/context/RfqContext';
import QuickInquiryModal from '@/components/QuickInquiryModal';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { SITE, SITE_URL, organizationJsonLd, toJsonLd } from '@/lib/site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#007CC2',
};

const DEFAULT_TITLE = 'Cutting Tools Supplier in Gurugram | Carbide Inserts, End Mills & CNC Tooling';
const DEFAULT_DESCRIPTION =
  'P.P.S Industrial Products, Gurugram – authorized dealer of cutting tools: carbide turning inserts (TNMG, CNMG, WNMG, DNMG, VNMG), APMT milling, threading & grooving inserts, solid carbide end mills, drills, BT40/BT50 holders, ER collets, PFERD & Lexustec. Genuine stock, same-day dispatch across India. Call +91 93505 09134.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${DEFAULT_TITLE} – P.P.S Industrial Products`,
    template: '%s | P.P.S Industrial Products Gurugram',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    'cutting tools supplier Gurugram',
    'cutting tools dealer Gurgaon',
    'carbide inserts supplier Gurugram',
    'carbide inserts dealer India',
    'CNC cutting tools Gurgaon',
    'turning inserts',
    'TNMG 160408',
    'CNMG 120408',
    'WNMG 080408',
    'APMT 1135 inserts',
    'threading inserts 16ER',
    'grooving inserts MGMN',
    'solid carbide end mills',
    'BT40 tool holder',
    'ER32 collet',
    'PFERD dealer Gurugram',
    'Lexustec inserts',
    'Hittco tools dealer',
    'deburring tools',
    'tooling shop Manesar',
    'P.P.S Industrial Products',
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'Industrial Cutting Tools',
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: SITE.ogImage, width: 1376, height: 768, alt: 'P.P.S Industrial Products – cutting tools and carbide inserts, Gurugram' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  // Set these env vars with the codes from Google Search Console / Bing Webmaster Tools to verify ownership.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Gurugram',
    'geo.position': `${SITE.geo.latitude};${SITE.geo.longitude}`,
    ICBM: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/ppslogo.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(organizationJsonLd()) }}
        />
        <RfqProvider>
          {children}
          <QuickInquiryModal />
          <FloatingWhatsApp />
        </RfqProvider>
      </body>
    </html>
  );
}
