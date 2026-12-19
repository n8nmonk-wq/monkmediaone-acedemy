import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: process.env.BASEPATH ?? '',
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  // The images in /public are pre-sized webp/jpg under 200 KB, so skip Vercel image optimisation (free-tier quota).
  images: { unoptimized: true }
}

export default nextConfig
