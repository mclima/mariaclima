/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  allowedDevOrigins: ['127.0.0.1'],
  transpilePackages: ['gsap'],
  turbopack: {
    root: process.cwd(),
  },
}

module.exports = nextConfig
