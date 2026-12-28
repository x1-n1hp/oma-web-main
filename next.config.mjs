/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/privacy', destination: '/privacy.html' },
      { source: '/delete-account', destination: '/delete-account.html' },
    ];
  },
};

export default nextConfig;
