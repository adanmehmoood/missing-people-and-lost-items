import type { NextConfig } from 'next';
const config: NextConfig = { distDir: process.env.NEXT_PUBLIC_DEMO_MODE==='true'?'.next-preview':'.next', poweredByHeader: false, async headers() { return [{ source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'DENY' }] }]; } };
export default config;
