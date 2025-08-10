/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    domains: [
      'placehold.co',
      'picsum.photos',
      'www.leafstudios.in',
      'mahetri.in',
      'rukminim2.flixcart.com',
      'assets.asics.com',
      'www.ugreenindia.com',
      'cdn.shopify.com',
    ],
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co', pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos', pathname: '/**' },
      { protocol: 'https', hostname: 'www.leafstudios.in', pathname: '/**' },
      { protocol: 'https', hostname: 'mahetri.in', pathname: '/**' },
      { protocol: 'https', hostname: 'rukminim2.flixcart.com', pathname: '/**' },
      { protocol: 'https', hostname: 'assets.asics.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.ugreenindia.com', pathname: '/**' },
      { protocol: 'https', hostname: 'cdn.shopify.com', pathname: '/**' },
    ],
  },
}

module.exports = nextConfig;