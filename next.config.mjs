/** @type {import('next').NextConfig} */
const nextConfig = {
    // Lets parallel dev servers (see .claude/launch.json) keep separate build folders.
    distDir: process.env.NEXT_DIST_DIR || '.next',
    // Pictures are already sized for the web, so skip Vercel's image optimizer: it answers 402 for pictures
    // it hasn't cached once the plan's monthly quota (shared by every project on the account) is used up.
    images: { unoptimized: true },
    // Project screenshots are stored as WebP; the database and old links still say .png.
    rewrites: async () => [{ source: '/images/projects/:name.png', destination: '/images/projects/:name.webp' }],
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
