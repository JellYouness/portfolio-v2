import { NextResponse, type NextRequest } from 'next/server';
import { adminToken, COOKIE } from '@/lib/auth';

export async function middleware(req: NextRequest) {
    if (req.nextUrl.pathname === '/admin/login') return;
    const token = await adminToken();
    if (!token || req.cookies.get(COOKIE)?.value !== token) return NextResponse.redirect(new URL('/admin/login', req.url));
}

export const config = { matcher: ['/admin/:path*'] };
