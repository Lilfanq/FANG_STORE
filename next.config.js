/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/FANG_STORE',
  assetPrefix: '/FANG_STORE',
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
