/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['nanmma.org'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'nanmma.org',
      },
    ],
  },
};

export default nextConfig;
