import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact Us – Cutting Tools Supplier in Sector 6, Gurugram',
  description:
    'Visit or contact P.P.S Industrial Products: 7, Shop 3, behind Sector 5, Part- 6, Gurgaon Village, Sector 6, Gurugram, Haryana 122001. Mon–Sat 8:30 AM – 7:30 PM. Call/WhatsApp +91 93505 09134 for carbide inserts and cutting tools quotes.',
  path: '/contact',
  keywords: ['cutting tools shop Gurugram', 'carbide inserts dealer contact', 'tools shop Sector 6 Gurugram', 'P.P.S Industrial Products address', 'cutting tools near me'],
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
