import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Tree-shake icon imports so only the icons actually used are bundled.
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.ppsindustrialproducts.com',
      },
      {
        protocol: 'https',
        hostname: 'ppsindustrialproducts.com',
      },
      {
        protocol: 'https',
        hostname: 'deburringtools.com',
      },
      {
        protocol: 'https',
        hostname: 'www.deburringtools.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
      },
      {
        protocol: 'https',
        hostname: 'companieslogo.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.vargus.com',
      },
      {
        protocol: 'https',
        hostname: 'choustool.com.tw',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
      },
      {
        protocol: 'https',
        hostname: 'd316yk9f1zluhf.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'www.dpkgroup.in',
      },
    ],
  },
  async headers() {
    return [
      {
        // Long-lived browser caching for static images / logos in /public
        source: '/:all*(jpg|jpeg|png|webp|avif|svg|ico)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default nextConfig;
