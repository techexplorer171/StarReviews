import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Bypass auth check when disabled in .env.local
    if (process.env.NEXT_PUBLIC_DISABLE_AUTH === 'true') {
        return NextResponse.next();
    }

    const token = request.cookies.get('sb-access-token') || request.cookies.get('sb-refresh-token');
    const isDashboardRoute = request.nextUrl.pathname.startsWith('/dashboard');

    if (isDashboardRoute && !token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};