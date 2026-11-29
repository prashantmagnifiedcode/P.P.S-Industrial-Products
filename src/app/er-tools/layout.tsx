import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'ER Collets, Collet Chucks & Clamping Nuts – ER11 to ER40 (DIN 6499)',
  description:
    'High-precision ER spring collets ER11, ER16, ER20, ER25, ER32, ER40, collet sets, collet chucks and clamping nuts (DIN 6499B) supplied from Gurugram. Low run-out, pan-India delivery and bulk B2B pricing.',
  path: '/er-tools',
  keywords: ['ER32 collet', 'ER25 collet', 'ER40 collet set', 'ER collet chuck', 'ER clamping nut', 'DIN 6499 collet', 'collet supplier Gurugram'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'ER Collets & Tools', path: '/er-tools' }])) }}
      />
      {children}
    </>
  );
}
