import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get('difficulty'); // beginner, intermediate, advanced, expert
    const taskType = searchParams.get('task_type'); // bug, feature, documentation, etc.
    const sort = searchParams.get('sort') || 'recent';
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');
    const q = searchParams.get('q');
    const lang = searchParams.get('lang');

    let query = supabaseAdmin
      .from('posts')
      .select(
        `
        *,
        user:users(id, username, name, avatar_url),
        media(*),
        task:tasks(*)
      `
      )
      .eq('visibility', 'public')
      .eq('post_type', 'open-task');

    // Search query
    if (q) {
      query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
    }

    // Language filter
    if (lang) {
      const languages = lang.split(',');
      query = query.or(
        languages.map((l) => `repo_metadata->language.eq.${l}`).join(',')
      );
    }

    // Get posts first, then filter by task attributes
    const { data: posts, error } = await query
      .order('created_at', { ascending: sort !== 'recent' })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('Error fetching open tasks:', error);
      return NextResponse.json(
        { error: 'Failed to fetch open tasks' },
        { status: 500 }
      );
    }

    // Filter by task difficulty and type in memory
    // (Supabase doesn't support filtering on joined tables directly in this way)
    let filteredPosts = posts || [];

    if (difficulty) {
      filteredPosts = filteredPosts.filter(
        (post) => post.task?.difficulty === difficulty
      );
    }

    if (taskType) {
      filteredPosts = filteredPosts.filter(
        (post) => post.task?.task_type === taskType
      );
    }

    // Sort by involvement hours or other task-specific criteria
    if (sort === 'hours-low') {
      filteredPosts.sort(
        (a, b) =>
          (a.task?.involvement_hours || 0) - (b.task?.involvement_hours || 0)
      );
    } else if (sort === 'hours-high') {
      filteredPosts.sort(
        (a, b) =>
          (b.task?.involvement_hours || 0) - (a.task?.involvement_hours || 0)
      );
    }

    return NextResponse.json({
      posts: filteredPosts,
      filters: {
        difficulty,
        taskType,
        lang,
      },
    });
  } catch (error) {
    console.error('Error in GET /api/posts/open-tasks:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
