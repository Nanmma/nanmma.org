import { NextResponse } from 'next/server';
import { auth } from '@/config/firebase';

export async function middleware(request) {
    const protectedRoutes = ['/dashboard', '/profile', '/members'];
    const path = request.nextUrl.pathname;

    if (protectedRoutes.includes(path)) {
        try {
            const user = auth.currentUser;
            if (!user || !user.emailVerified) {
                return NextResponse.redirect(new URL('/auth/login', request.url));
            }
        } catch (error) {
            return NextResponse.redirect(new URL('/auth/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/profile/:path*', '/members/:path*']
};