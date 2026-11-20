import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact Us – Cutting Tools Depot near Sector 5, Gurugram',
  description:
    'Visit or contact P.P.S Industrial Products: Office No.4, Behind Petrol Pump, Near Sec-5, Sheetla Mata Road, Gurugram 122001. Mon–Sat 8:30 AM – 7:30 PM. Call/WhatsApp +91 93505 09134 for carbide inserts and cutting tools quotes.',
  path: '/contact',
  keywords: ['cutting tools shop Gurugram', 'carbide inserts dealer contact', 'tools shop Sector 5 Gurugram', 'P.P.S Industrial Products address', 'cutting tools near me'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'Depot & Contact', path: '/contact' }])) }}
      />
      {children}
    </>
  );
}
