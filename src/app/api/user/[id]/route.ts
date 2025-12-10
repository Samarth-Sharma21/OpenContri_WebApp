import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getSession } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Fetch user profile
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (userError || !user) {
      // Try by username
      const { data: userByUsername, error: usernameError } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('username', id)
        .single();

      if (usernameError || !userByUsername) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      return fetchUserProfile(userByUsername.id, request);
    }

    return fetchUserProfile(user.id, request);
  } catch (error) {
    console.error('Error in GET /api/user/[id]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function fetchUserProfile(userId: string, request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const includePosts = searchParams.get('posts') !== 'false';
  const includeBookmarks = searchParams.get('bookmarks') !== 'false';

  // Get current session to check if viewing own profile
  const session = await getSession();
  const isOwnProfile = session?.user?.id === userId;

  // Fetch user without access_token (sensitive)
  const { data: user, error: userError } = await supabaseAdmin
    .from('users')
    .select(
      `
      id,
      github_id,
      username,
      name,
      email,
      avatar_url,
      bio,
      location,
      website,
      twitter_username,
      public_repos,
      followers,
      following,
      created_at,
      updated_at
    `
    )
    .eq('id', userId)
    .single();

  if (userError || !user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const result: {
    user: typeof user;
    posts?: unknown[];
    bookmarks?: unknown[];
  } = { user };

  // Fetch user's posts
  if (includePosts) {
    let postsQuery = supabaseAdmin
      .from('posts')
      .select(
        `
        *,
        media(*),
        task:tasks(*)
      `
      )
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    // Only filter by visibility for other users' profiles
    if (!isOwnProfile) {
      postsQuery = postsQuery.eq('visibility', 'public');
    }

    const { data: posts } = await postsQuery;

    result.posts = posts || [];
  }

  // Fetch user's bookmarks (only for own profile)
  if (includeBookmarks && isOwnProfile) {
    const { data: bookmarks } = await supabaseAdmin
      .from('bookmarks')
      .select(
        `
        *,
        post:posts(
          *,
          user:users(id, username, name, avatar_url),
          media(*)
        )
      `
      )
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    result.bookmarks = bookmarks || [];
  }

  return NextResponse.json(result);
}
