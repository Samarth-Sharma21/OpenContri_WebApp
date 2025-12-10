import { NextRequest, NextResponse } from 'next/server';

interface GitHubTokenResponse {
  access_token: string;
  token_type: string;
  scope: string;
  error?: string;
  error_description?: string;
}

interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  name: string | null;
  email: string | null;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

// GitHub OAuth Callback - Handles the OAuth response
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  // Check for OAuth errors
  if (error) {
    const errorDescription =
      searchParams.get('error_description') || 'Unknown error';
    console.error('GitHub OAuth Error:', error, errorDescription);
    return NextResponse.redirect(
      new URL(
        `/auth/signin?error=${encodeURIComponent(errorDescription)}`,
        request.url
      )
    );
  }

  // Verify code exists
  if (!code) {
    return NextResponse.redirect(
      new URL('/auth/signin?error=No authorization code received', request.url)
    );
  }

  // Verify state (CSRF protection)
  const storedState = request.cookies.get('oauth_state')?.value;
  if (!storedState || storedState !== state) {
    return NextResponse.redirect(
      new URL('/auth/signin?error=Invalid state parameter', request.url)
    );
  }

  try {
    // Exchange code for access token
    const tokenResponse = await fetch(
      'https://github.com/login/oauth/access_token',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/github/callback`,
        }),
      }
    );

    const tokenData: GitHubTokenResponse = await tokenResponse.json();

    if (tokenData.error) {
      console.error(
        'Token exchange error:',
        tokenData.error,
        tokenData.error_description
      );
      return NextResponse.redirect(
        new URL(
          `/auth/signin?error=${encodeURIComponent(
            tokenData.error_description || 'Failed to get access token'
          )}`,
          request.url
        )
      );
    }

    const accessToken = tokenData.access_token;

    // Fetch user profile from GitHub
    const userResponse = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!userResponse.ok) {
      throw new Error('Failed to fetch user profile');
    }

    const userData: GitHubUser = await userResponse.json();

    // Fetch user email if not public
    let userEmail = userData.email;
    if (!userEmail) {
      const emailResponse = await fetch('https://api.github.com/user/emails', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/vnd.github.v3+json',
        },
      });

      if (emailResponse.ok) {
        const emails = await emailResponse.json();
        const primaryEmail = emails.find(
          (e: { primary: boolean; verified: boolean; email: string }) =>
            e.primary && e.verified
        );
        userEmail = primaryEmail?.email || emails[0]?.email;
      }
    }

    // Create session data
    const sessionData = {
      user: {
        id: userData.id.toString(),
        username: userData.login,
        name: userData.name || userData.login,
        email: userEmail,
        avatar: userData.avatar_url,
        bio: userData.bio,
        location: userData.location,
        publicRepos: userData.public_repos,
        followers: userData.followers,
        following: userData.following,
        githubUrl: userData.html_url,
        createdAt: userData.created_at,
      },
      accessToken,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    // Create response - redirect to discover page
    const response = NextResponse.redirect(new URL('/discover', request.url));

    // Clear OAuth state cookie
    response.cookies.delete('oauth_state');

    // Set session cookie with user data
    // In production, use a proper session store (Redis, database) and only store session ID
    response.cookies.set('session', JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    // Set a non-httpOnly cookie for client-side auth state
    response.cookies.set(
      'user',
      JSON.stringify({
        id: userData.id.toString(),
        username: userData.login,
        name: userData.name || userData.login,
        avatar: userData.avatar_url,
      }),
      {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: '/',
      }
    );

    return response;
  } catch (err) {
    console.error('OAuth callback error:', err);
    return NextResponse.redirect(
      new URL('/auth/signin?error=Authentication failed', request.url)
    );
  }
}
