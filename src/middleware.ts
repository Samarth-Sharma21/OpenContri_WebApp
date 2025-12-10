import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Paths that require authentication
const protectedPaths = ['/dashboard', '/create', '/compose', '/settings'];

// API paths that require authentication
const protectedApiPaths = [
  '/api/posts', // POST only
  '/api/upload',
  '/api/user/me',
  '/api/bookmarks',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if this is a protected path
  const isProtectedPath = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  // Check if this is a protected API path (for non-GET requests)
  const isProtectedApiPath = protectedApiPaths.some((path) =>
    pathname.startsWith(path)
  );

  // For API routes, only protect POST/PUT/DELETE requests
  const isProtectedApiRequest =
    isProtectedApiPath &&
    ['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method);

  if (isProtectedPath || isProtectedApiRequest) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token) {
      // For API routes, return 401
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }

      // For page routes, redirect to sign in
      const signInUrl = new URL('/auth/signin', request.url);
      signInUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(signInUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api/auth).*)',
  ],
};
