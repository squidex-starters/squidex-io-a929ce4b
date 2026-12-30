import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    // Previews run in a subfolder.
    basePath: process.env.BASE_PATH || '',
    // Do not search for a lock file in the parent folders.
    turbopack: { root: __dirname },
};

export default nextConfig;
