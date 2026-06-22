import type { NextConfig } from "next";
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const isDev = process.env.NODE_ENV === 'development';

// Content Security Policy configuration
const scriptDomains = process.env.CSP_ALLOWED_SCRIPT_DOMAINS ? ` ${process.env.CSP_ALLOWED_SCRIPT_DOMAINS}` : '';
const frameDomains = process.env.CSP_ALLOWED_FRAME_DOMAINS ? ` ${process.env.CSP_ALLOWED_FRAME_DOMAINS}` : '';
const connectDomains = process.env.CSP_ALLOWED_CONNECT_DOMAINS ? ` ${process.env.CSP_ALLOWED_CONNECT_DOMAINS}` : '';
const styleDomains = process.env.CSP_ALLOWED_STYLE_DOMAINS ? ` ${process.env.CSP_ALLOWED_STYLE_DOMAINS}` : '';
const fontDomains = process.env.CSP_ALLOWED_FONT_DOMAINS ? ` ${process.env.CSP_ALLOWED_FONT_DOMAINS}` : '';

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${scriptDomains} https://*.youtube.com https://youtube.com https://s.ytimg.com https://widget.tagembed.com https://*.tagembed.com;
  style-src 'self' 'unsafe-inline'${styleDomains} https://widget.tagembed.com https://*.tagembed.com;
  img-src 'self' blob: data: https: http:;
  font-src 'self' data:${fontDomains};
  connect-src 'self'${connectDomains} https://*.youtube.com https://youtube.com https://*.ytimg.com https://s.ytimg.com https://widget.tagembed.com https://*.tagembed.com https://*.taggbox.com;
  media-src 'self' https://*.youtube.com https://youtube.com;
  frame-src 'self'${frameDomains} https://*.youtube.com https://youtube.com https://*.youtube-nocookie.com https://youtube-nocookie.com https://widget.tagembed.com https://*.tagembed.com https://*.taggbox.com https://*.tagbox.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'self';
  upgrade-insecure-requests;
`;

const nextConfig: NextConfig = {
  // Tell Next.js/Turbopack not to bundle these server-only Node.js packages
  serverExternalPackages: ['cloudinary', 'firebase-admin', 'sharp', 'canvas'],
  
  // Optimize for Netlify deployment - use standalone output
  output: 'standalone',
  
  // Disable ESLint during build to prevent deployment failures
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Reduce bundle size
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', '@hookform/resolvers'],
  },
  
  // Disable static optimization to reduce build size
  staticPageGenerationTimeout: 120,
  
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.un.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\s{2,}/g, ' ').trim()
          }
        ]
      }
    ];
  },
  async redirects() {
    return [
      {
        source: '/services/digital-awareness',
        destination: '/services/hridaysmart',
        permanent: true,
      },
      {
        source: '/services/medical-school-movement',
        destination: '/services/hridaysmart',
        permanent: true,
      },
      {
        source: '/services/youth-fellowship',
        destination: '/services/hridaylab',
        permanent: true,
      },
      {
        source: '/services/research-grants',
        destination: '/services/hridaylab',
        permanent: true,
      },
      {
        source: '/services/cpr-training',
        destination: '/services/hridayrestart',
        permanent: true,
      },
      {
        source: '/services/heart-safe-environments',
        destination: '/services/hridayrestart',
        permanent: true,
      },
      {
        source: '/services/mental-health',
        destination: '/services/hridaybalance',
        permanent: true,
      },
      {
        source: '/services/integrative-care',
        destination: '/services/hridaybalance',
        permanent: true,
      },
      {
        source: '/services/community-support',
        destination: '/services/hridaybalance',
        permanent: true,
      },

      {
        source: '/services/institutional-partnerships',
        destination: '/services/hridaybalance',
        permanent: true,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
