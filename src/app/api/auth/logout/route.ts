import { NextRequest, NextResponse } from 'next/server';

// Logout - Clear session and redirect to home
export async function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/', request.url));

  // Clear all auth cookies
  response.cookies.delete('session');
  response.cookies.delete('user');
  response.cookies.delete('oauth_state');

  return response;
}

export async function POST() {
  const response = NextResponse.json({ success: true });

  // Clear all auth cookies
  response.cookies.delete('session');
  response.cookies.delete('user');
  response.cookies.delete('oauth_state');

  return response;
}
