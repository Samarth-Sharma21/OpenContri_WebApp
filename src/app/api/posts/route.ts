import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';
import {
  PostType,
  VisibilityType,
  DifficultyLevel,
  TaskCategory,
} from '@/lib/supabase/types';

interface CreatePostBody {
  post_type: PostType;
  title: string;
  description?: string;
  repo_url?: string;
  repo_metadata?: Record<string, unknown>;
  tags?: string[];
  visibility?: VisibilityType;
  // Task-specific fields (only for open-task type)
  task?: {
    difficulty: DifficultyLevel;
    task_type: TaskCategory;
    involvement_hours?: number;
    issue_url?: string;
  };
  // Media URLs (after upload)
  media?: Array<{
    url: string;
    type: 'image' | 'video';
    filename?: string;
    size_bytes?: number;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: CreatePostBody = await request.json();

    // Validate required fields
    if (!body.post_type || !body.title) {
      return NextResponse.json(
        { error: 'Missing required fields: post_type, title' },
        { status: 400 }
      );
    }

    // Validate open-task has task details
    if (body.post_type === 'open-task' && !body.task) {
      return NextResponse.json(
        { error: 'Open task posts require task details' },
        { status: 400 }
      );
    }

    // Create the post
    const postData = {
      user_id: session.user.id,
      post_type: body.post_type as 'showcase' | 'open-task' | 'devlog',
      title: body.title as string,
      description: body.description as string | null,
      repo_url: body.repo_url as string | null,
      repo_metadata: body.repo_metadata
        ? JSON.parse(JSON.stringify(body.repo_metadata))
        : null,
      tags: body.tags || [],
      visibility: (body.visibility || 'public') as
        | 'public'
        | 'private'
        | 'team',
    };

    const { data: post, error: postError } = await supabaseAdmin
      .from('posts')
      .insert(postData)
      .select()
      .single();

    if (postError || !post) {
      console.error('Error creating post:', postError);
      return NextResponse.json(
        { error: 'Failed to create post' },
        { status: 500 }
      );
    }

    // Create task if it's an open-task
    if (body.post_type === 'open-task' && body.task) {
      const { error: taskError } = await supabaseAdmin.from('tasks').insert({
        post_id: post.id,
        difficulty: body.task.difficulty as
          | 'beginner'
          | 'intermediate'
          | 'advanced'
          | 'expert',
        task_type: body.task.task_type as
          | 'bug'
          | 'feature'
          | 'documentation'
          | 'design'
          | 'testing'
          | 'other',
        involvement_hours: body.task.involvement_hours,
        issue_url: body.task.issue_url,
      });

      if (taskError) {
        console.error('Error creating task:', taskError);
        // Don't fail the whole request, just log
      }
    }

    // Create media records if provided
    if (body.media && body.media.length > 0) {
      const mediaRecords = body.media.map((m) => ({
        post_id: post.id,
        url: m.url,
        type: m.type,
        filename: m.filename,
        size_bytes: m.size_bytes,
      }));

      const { error: mediaError } = await supabaseAdmin
        .from('media')
        .insert(mediaRecords);

      if (mediaError) {
        console.error('Error creating media:', mediaError);
      }
    }

    return NextResponse.json({
      success: true,
      post_id: post.id,
    });
  } catch (error) {
    console.error('Error in POST /api/posts:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');
    const postType = searchParams.get('post_type');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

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
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (userId) {
      query = query.eq('user_id', userId);
    }

    if (postType && ['showcase', 'open-task', 'devlog'].includes(postType)) {
      query = query.eq(
        'post_type',
        postType as 'showcase' | 'open-task' | 'devlog'
      );
    }

    const { data: posts, error } = await query;

    if (error) {
      console.error('Error fetching posts:', error);
      return NextResponse.json(
        { error: 'Failed to fetch posts' },
        { status: 500 }
      );
    }

    return NextResponse.json({ posts });
  } catch (error) {
    console.error('Error in GET /api/posts:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
