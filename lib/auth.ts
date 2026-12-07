// Edge-safe (used by middleware): Web Crypto only.
export const COOKIE = 'admin_session';

/** Session token derived from ADMIN_PASSWORD; changing the password signs every session out. Null when no password is set. */
export const adminToken = async () => {
    const pw = process.env.ADMIN_PASSWORD;
    if (!pw) return null;
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`portfolio-admin:${pw}`));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
};
