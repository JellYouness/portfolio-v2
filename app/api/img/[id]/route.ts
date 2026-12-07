import { sql } from '@/lib/db';

// Images uploaded from the dashboard live in Postgres; ids never change content, so cache forever.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
    const id = Number((await params).id);
    if (!Number.isInteger(id)) return new Response('Not found', { status: 404 });
    const [row] = await sql`select mime, encode(data, 'base64') as b64 from images where id = ${id}`;
    if (!row) return new Response('Not found', { status: 404 });
    return new Response(Buffer.from(row.b64, 'base64'), {
        headers: { 'Content-Type': row.mime, 'Cache-Control': 'public, max-age=31536000, immutable' }
    });
}
