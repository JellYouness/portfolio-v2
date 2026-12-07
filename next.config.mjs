/** @type {import('next').NextConfig} */
const nextConfig = {
    // Lets parallel dev servers (see .claude/launch.json) keep separate build folders.
    distDir: process.env.NEXT_DIST_DIR || '.next',
    // Screenshot uploads from /admin go through server actions (default limit 1 MB; Vercel caps requests at 4.5 MB).
    experimental: { serverActions: { bodySizeLimit: '4mb' } },
    // The CV PDF names past employers, so search engines must not index it; /admin and /api are private.
    headers: async () => [
        { source: '/:file*.pdf', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] },
        { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
        { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }
    ]
};

export default nextConfig;
