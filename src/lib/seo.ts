import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

/** Builds consistent per-page metadata: unique title, description, canonical, OG & Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  image = SITE.ogImage,
  keywords,
}: {
  title: string | { absolute: string };
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const plain = typeof title === 'string' ? title : title.absolute;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE.name,
      url: path,
      title: plain,
      description,
      images: [{ url: image, alt: plain }],
    },
    twitter: { card: 'summary_large_image', title: plain, description, images: [image] },
  };
}
