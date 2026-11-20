import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Our Team – Cutting Tools Application & Sales Experts',
  description:
    'Meet the P.P.S Industrial Products team in Gurugram – cutting tool application engineers and sales support helping CNC machine shops choose the right inserts, end mills and tool holders. Call +91 93505 09134.',
  path: '/team',
  keywords: ['P.P.S Industrial Products team', 'cutting tools experts Gurugram', 'tooling application support'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'Our Team', path: '/team' }])) }}
      />
      {children}
    </>
  );
}
