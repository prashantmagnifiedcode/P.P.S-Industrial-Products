import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Industrial Expos & Trade Shows – IMTEX, Machauto, Amtex',
  description:
    'See P.P.S Industrial Products at manufacturing expos and trade shows including IMTEX, Machauto, Amtex and Indus Tech – live cutting tool demos, new insert launches and dealer offers.',
  path: '/expo',
  keywords: ['IMTEX cutting tools', 'Machauto expo', 'Amtex exhibition', 'cutting tools exhibition India'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'Expos', path: '/expo' }])) }}
      />
      {children}
    </>
  );
}
