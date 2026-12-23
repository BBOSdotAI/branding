import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const text = { key: 'Content-Type', value: 'text/plain; charset=utf-8' }

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  images: { unoptimized: true },
  // No cacheComponents: with it an unknown slug answers 200 instead of 404.
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, // the template previews are iframes
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
    {
      // File names carry no hash: revalidate, so a deploy shows at once.
      source: '/(kit|r)/:path*',
      headers: [{ key: 'Cache-Control', value: 'no-cache' }, { key: 'X-Robots-Tag', value: 'noindex' }],
    },
    // Lets a browser or an AI read these files instead of downloading them.
    { source: '/kit/:path*.:ext(md|mjs|ts)', headers: [text] },
  ],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default createNextIntlPlugin()(nextConfig)
