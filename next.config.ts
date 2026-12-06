import type { NextConfig } from 'next';

// https://nextjs.org/docs/pages/api-reference/next-config-js
const nextConfig: NextConfig = {
    output: 'standalone',
    async redirects() {
        return [{ source: '/en/:path*', destination: '/:path*', permanent: true }];
    },
    async rewrites() {
        return ['', '/golf-tours', '/golf-holidays', '/why-choose-us', '/faq'].map((path) => ({
            source: path || '/',
            destination: `/en${path}`
        }));
    }
};

export default nextConfig;
