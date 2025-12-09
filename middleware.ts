import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Only protect /dashboard
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        // allow /dashboard/login
        if (request.nextUrl.pathname === '/dashboard/login') {
            return NextResponse.next();
        }

        const token = request.cookies.get('admin_token');
        if (!token) {
            return NextResponse.redirect(new URL('/dashboard/login', request.url));
        }
    }
    return NextResponse.next();
}

export const config = {
    matcher: '/dashboard/:path*',
};
