/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  experimental: {
    esmExternals: 'loose'
  },
  swcMinify: false,
  transpilePackages: ['firebase'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      }
    ]
  },
  eslint: {
    dirs: ['.']
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname);
    return config;
  }
};

module.exports = nextConfig;
