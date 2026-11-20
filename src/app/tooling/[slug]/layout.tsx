import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLING_CATEGORIES } from '@/data/toolingData';
import { pageMetadata } from '@/lib/seo';
import { absoluteUrl, breadcrumbJsonLd, SITE, toJsonLd } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

// Pre-render every tooling category at build time (fast TTFB, fully crawlable HTML)
// and return a real 404 for unknown slugs instead of a soft-404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TOOLING_CATEGORIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cat = TOOLING_CATEGORIES[slug];
  if (!cat) return {};
  const standards = cat.popularStandards.slice(0, 4).join(', ');
  return pageMetadata({
    title: { absolute: `${cat.titlePrefix} ${cat.titleHighlight} Supplier in Gurugram | P.P.S Industrial Products` },
    description: `${cat.subtitle} In stock at Sector 5 Gurugram – ${standards}. Genuine brands, bulk B2B pricing, pan-India dispatch. Call ${SITE.phoneDisplay}.`,
    path: `/tooling/${slug}`,
    image: cat.heroImage,
    keywords: [
      `${cat.titleHighlight} Gurugram`,
      `${cat.titlePrefix} ${cat.titleHighlight}`,
      cat.categoryLabel,
      ...cat.popularStandards,
      ...cat.items.map((i) => i.code),
    ],
  });
}

export default async function Layout({ children, params }: Params & { children: React.ReactNode }) {
  const { slug } = await params;
  const cat = TOOLING_CATEGORIES[slug];
  if (!cat) notFound();

  const path = `/tooling/${slug}`;
  const name = `${cat.titlePrefix} ${cat.titleHighlight}`;
  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'CNC Tooling', path: '/tooling' },
      { name, path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name,
      description: cat.subtitle,
      url: absoluteUrl(path),
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: cat.items.length,
        itemListElement: cat.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: `${item.code} – ${item.name}`,
            sku: item.code,
            mpn: item.code,
            category: cat.categoryLabel,
            description: `${item.application}. Grade: ${item.gradeOrType}.`,
            image: absoluteUrl(item.image),
            brand: { '@type': 'Brand', name: item.brand },
            additionalProperty: item.specs.map((s) => ({
              '@type': 'PropertyValue',
              name: s.label,
              value: s.value,
            })),
          },
        })),
      },
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }} />
      {children}
    </>
  );
}
