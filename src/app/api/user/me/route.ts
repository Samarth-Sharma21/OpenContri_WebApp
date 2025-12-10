import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

// GET /api/user/me - Get current authenticated user's profile
export async function GET() {
  try {
    const session = await getSession();

    // Check for either user.id or githubId
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Try to find user by ID first, then fall back to github_id
    let user = null;
    let error = null;

    if (session.user.id) {
      const result = await supabaseAdmin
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
        .eq('id', session.user.id)
        .single();
      user = result.data;
      error = result.error;
    }

    // Fallback: try to find by github_id if id lookup failed
    if (!user && session.user.githubId) {
      const result = await supabaseAdmin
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
        .eq('github_id', session.user.githubId)
        .single();
      user = result.data;
      error = result.error;
    }

    if (error || !user) {
      console.error('User not found:', {
        id: session.user.id,
        githubId: session.user.githubId,
        error,
      });
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Fetch user's posts
    const { data: posts } = await supabaseAdmin
      .from('posts')
      .select(
        `
        *,
        media(*),
        task:tasks(*)
      `
      )
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    // Fetch user's bookmarks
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
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    // Get stats
    const stats = {
      totalPosts: posts?.length || 0,
      showcases: posts?.filter((p) => p.post_type === 'showcase').length || 0,
      openTasks: posts?.filter((p) => p.post_type === 'open-task').length || 0,
      devlogs: posts?.filter((p) => p.post_type === 'devlog').length || 0,
      bookmarks: bookmarks?.length || 0,
    };

    return NextResponse.json({
      user,
      posts: posts || [],
      bookmarks: bookmarks || [],
      stats,
    });
  } catch (error) {
    console.error('Error in GET /api/user/me:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
