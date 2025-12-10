import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sort = searchParams.get('sort') || 'recent'; // recent, trending, stars
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');
    const q = searchParams.get('q'); // search query
    const lang = searchParams.get('lang'); // language filter
    const tags = searchParams.get('tags'); // tags filter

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
      .eq('visibility', 'public');

    // Search query
    if (q) {
      query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
    }

    // Language filter (from repo_metadata)
    if (lang) {
      const languages = lang.split(',');
      // Filter posts where repo_metadata->language is in the list
      query = query.or(
        languages.map((l) => `repo_metadata->language.eq.${l}`).join(',')
      );
    }

    // Tags filter
    if (tags) {
      const tagList = tags.split(',');
      query = query.overlaps('tags', tagList);
    }

    // Sorting
    switch (sort) {
      case 'trending':
        // Trending: combination of likes and recency
        query = query
          .order('likes_count', { ascending: false })
          .order('created_at', { ascending: false });
        break;
      case 'stars':
        // Most stars (from repo_metadata)
        query = query.order('likes_count', { ascending: false });
        break;
      case 'recent':
      default:
        query = query.order('created_at', { ascending: false });
        break;
    }

    // Pagination
    query = query.range(offset, offset + limit - 1);

    const { data: posts, error, count } = await query;

    if (error) {
      console.error('Error fetching discover posts:', error);
      return NextResponse.json(
        { error: 'Failed to fetch posts' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      posts,
      pagination: {
        offset,
        limit,
        total: count,
      },
    });
  } catch (error) {
    console.error('Error in GET /api/posts/discover:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
