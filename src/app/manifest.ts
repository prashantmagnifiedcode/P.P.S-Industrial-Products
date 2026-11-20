import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} – Cutting Tools Gurugram`,
    short_name: SITE.shortName,
    description: 'Carbide inserts, end mills, CNC tool holders and cutting tools supplier in Gurugram.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#007CC2',
    icons: [
      { src: '/ppslogo.png', sizes: '192x192', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
