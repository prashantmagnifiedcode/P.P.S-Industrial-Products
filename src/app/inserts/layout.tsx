import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Carbide Inserts Supplier – TNMG, CNMG, WNMG, APMT, Threading & Grooving Inserts',
  description:
    'Buy genuine carbide cutting inserts in Gurugram: TNMG 160408, CNMG 120408, WNMG 080408, DNMG, VNMG, APMT 1135, 16ER threading and MGMN grooving inserts with ISO P/M/K/N/S/H grades, cutting speeds and feeds. Bulk B2B pricing, same-day dispatch across India.',
  path: '/inserts',
  keywords: ['carbide inserts supplier', 'TNMG 160408', 'CNMG 120408', 'WNMG 080408', 'DNMG 150608', 'VNMG 160408', 'APMT 1135', '16ER threading insert', 'MGMN grooving insert', 'turning inserts Gurugram', 'CNC inserts price India'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'Cutting Inserts', path: '/inserts' }])) }}
      />
      {children}
    </>
  );
}
