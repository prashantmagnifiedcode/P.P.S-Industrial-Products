import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, toJsonLd } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'CNC Cutting Tools & Tool Holders – Turning, Milling, Drilling, BT40/BT50',
  description:
    'Complete CNC tooling range from one Gurugram stockist: turning and boring inserts, APMT face mills, solid carbide end mills, U-drills, roughing cutters, BT40/BT50 holders, ER collets, side-lock holders and pull studs. Get an instant quote.',
  path: '/tooling',
  keywords: ['CNC cutting tools', 'CNC tooling supplier Gurugram', 'face mill cutter', 'solid carbide end mill', 'indexable U drill', 'BT40 tool holder', 'boring bar', 'grooving tool', 'tool holder Manesar'],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd([{ name: 'CNC Tooling', path: '/tooling' }])) }}
      />
      {children}
    </>
  );
}
