/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['scontent-dfw6-1.xx.fbcdn.net', 'scontent-dfw5-1.xx.fbcdn.net', 'scontent-dfw5-2.xx.fbcdn.net'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'scontent-*.xx.fbcdn.net',
      },
    ],
  },
};

module.exports = nextConfig;