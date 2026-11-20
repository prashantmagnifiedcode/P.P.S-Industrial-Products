import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Become a Cutting Tools Dealer – Wholesale & Distributor Account',
  description:
    'Apply for a dealership or wholesale account with P.P.S Industrial Products, Gurugram. Get distributor pricing on carbide inserts, end mills, tool holders, PFERD abrasives, Lexustec, Hittco and CP Grat-Ex tools, plus regional stockist support.',
  path: '/dealership',
  keywords: ['cutting tools dealership', 'cutting tools distributor India', 'carbide inserts wholesale', 'tooling dealer Gurugram', 'Lexustec dealer', 'PFERD distributor', 'Hittco tools dealer'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'Dealership', path: '/dealership' }])) }}
      />
      {children}
    </>
  );
}
