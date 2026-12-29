/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'host', value: 'spag.oma.services' }],
          destination: '/spag/index.html',
        },
        {
          source: '/store_assets/:path*',
          has: [{ type: 'host', value: 'spag.oma.services' }],
          destination: '/spag/store_assets/:path*',
        },
      ],
      afterFiles: [
        { source: '/spag', destination: '/spag/index.html' },
        { source: '/privacy', destination: '/privacy.html' },
        { source: '/delete-account', destination: '/delete-account.html' },
      ],
    };
  },
};

export default nextConfig;
