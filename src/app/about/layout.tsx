import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About Us – Cutting Tools Distributor in Gurugram Since 2010',
  description:
    'Since 2010, P.P.S Industrial Products has supplied cutting tools, carbide inserts and CNC tooling to manufacturers in Gurugram, Manesar, IMT, Delhi NCR and across India. Meet our team and see why machine shops trust us.',
  path: '/about',
  keywords: ['P.P.S Industrial Products', 'cutting tools distributor Gurugram', 'tooling company Gurgaon', 'industrial tools supplier Delhi NCR'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'About Us', path: '/about' }])) }}
      />
      {children}
    </>
  );
}
