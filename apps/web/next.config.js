/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.shikimori.me',
      },
      {
        protocol: 'https',
        hostname: '*.kodik.info',
      },
    ],
  },
}

module.exports = nextConfig