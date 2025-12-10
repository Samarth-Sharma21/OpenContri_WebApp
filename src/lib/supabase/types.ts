export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      bookmarks: {
        Row: {
          created_at: string | null;
          id: string;
          post_id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          post_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          post_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'bookmarks_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'bookmarks_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'users';
            referencedColumns: ['id'];
          }
        ];
      };
      media: {
        Row: {
          created_at: string | null;
          filename: string | null;
          id: string;
          post_id: string;
          size_bytes: number | null;
          type: Database['public']['Enums']['media_type'];
          url: string;
        };
        Insert: {
          created_at?: string | null;
          filename?: string | null;
          id?: string;
          post_id: string;
          size_bytes?: number | null;
          type: Database['public']['Enums']['media_type'];
          url: string;
        };
        Update: {
          created_at?: string | null;
          filename?: string | null;
          id?: string;
          post_id?: string;
          size_bytes?: number | null;
          type?: Database['public']['Enums']['media_type'];
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'media_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          }
        ];
      };
      posts: {
        Row: {
          comments_count: number | null;
          created_at: string | null;
          description: string | null;
          id: string;
          likes_count: number | null;
          post_type: Database['public']['Enums']['post_type'];
          repo_metadata: Json | null;
          repo_url: string | null;
          tags: string[] | null;
          title: string;
          updated_at: string | null;
          user_id: string;
          visibility: Database['public']['Enums']['visibility_type'] | null;
        };
        Insert: {
          comments_count?: number | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          likes_count?: number | null;
          post_type: Database['public']['Enums']['post_type'];
          repo_metadata?: Json | null;
          repo_url?: string | null;
          tags?: string[] | null;
          title: string;
          updated_at?: string | null;
          user_id: string;
          visibility?: Database['public']['Enums']['visibility_type'] | null;
        };
        Update: {
          comments_count?: number | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          likes_count?: number | null;
          post_type?: Database['public']['Enums']['post_type'];
          repo_metadata?: Json | null;
          repo_url?: string | null;
          tags?: string[] | null;
          title?: string;
          updated_at?: string | null;
          user_id?: string;
          visibility?: Database['public']['Enums']['visibility_type'] | null;
        };
        Relationships: [
          {
            foreignKeyName: 'posts_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'users';
            referencedColumns: ['id'];
          }
        ];
      };
      tasks: {
        Row: {
          claimed_at: string | null;
          claimed_by: string | null;
          completed_at: string | null;
          created_at: string | null;
          difficulty: Database['public']['Enums']['difficulty_level'];
          id: string;
          involvement_hours: number | null;
          is_claimed: boolean | null;
          is_completed: boolean | null;
          issue_url: string | null;
          post_id: string;
          task_type: Database['public']['Enums']['task_category'];
          updated_at: string | null;
        };
        Insert: {
          claimed_at?: string | null;
          claimed_by?: string | null;
          completed_at?: string | null;
          created_at?: string | null;
          difficulty: Database['public']['Enums']['difficulty_level'];
          id?: string;
          involvement_hours?: number | null;
          is_claimed?: boolean | null;
          is_completed?: boolean | null;
          issue_url?: string | null;
          post_id: string;
          task_type: Database['public']['Enums']['task_category'];
          updated_at?: string | null;
        };
        Update: {
          claimed_at?: string | null;
          claimed_by?: string | null;
          completed_at?: string | null;
          created_at?: string | null;
          difficulty?: Database['public']['Enums']['difficulty_level'];
          id?: string;
          involvement_hours?: number | null;
          is_claimed?: boolean | null;
          is_completed?: boolean | null;
          issue_url?: string | null;
          post_id?: string;
          task_type?: Database['public']['Enums']['task_category'];
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'tasks_claimed_by_fkey';
            columns: ['claimed_by'];
            isOneToOne: false;
            referencedRelation: 'users';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'tasks_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: true;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          }
        ];
      };
      users: {
        Row: {
          access_token: string | null;
          avatar_url: string | null;
          bio: string | null;
          created_at: string | null;
          email: string | null;
          followers: number | null;
          following: number | null;
          github_id: string;
          id: string;
          location: string | null;
          name: string | null;
          public_repos: number | null;
          twitter_username: string | null;
          updated_at: string | null;
          username: string;
          website: string | null;
        };
        Insert: {
          access_token?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string | null;
          email?: string | null;
          followers?: number | null;
          following?: number | null;
          github_id: string;
          id?: string;
          location?: string | null;
          name?: string | null;
          public_repos?: number | null;
          twitter_username?: string | null;
          updated_at?: string | null;
          username: string;
          website?: string | null;
        };
        Update: {
          access_token?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string | null;
          email?: string | null;
          followers?: number | null;
          following?: number | null;
          github_id?: string;
          id?: string;
          location?: string | null;
          name?: string | null;
          public_repos?: number | null;
          twitter_username?: string | null;
          updated_at?: string | null;
          username?: string;
          website?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      difficulty_level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
      media_type: 'image' | 'video';
      post_type: 'showcase' | 'open-task' | 'devlog';
      task_category:
        | 'bug'
        | 'feature'
        | 'documentation'
        | 'design'
        | 'testing'
        | 'refactor'
        | 'other';
      visibility_type: 'public' | 'private' | 'team';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

// Helper types
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
export type TablesInsert<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];
export type TablesUpdate<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
export type Enums<T extends keyof Database['public']['Enums']> =
  Database['public']['Enums'][T];

// Convenience types
export type User = Tables<'users'>;
export type Post = Tables<'posts'>;
export type Task = Tables<'tasks'>;
export type Media = Tables<'media'>;
export type Bookmark = Tables<'bookmarks'>;

export type PostType = Enums<'post_type'>;
export type VisibilityType = Enums<'visibility_type'>;
export type DifficultyLevel = Enums<'difficulty_level'>;
export type TaskCategory = Enums<'task_category'>;
export type MediaType = Enums<'media_type'>;

// Extended types with relations
export type PostWithUser = Post & {
  user: User;
};

export type PostWithDetails = Post & {
  user: User;
  media: Media[];
  task?: Task;
};

export type UserProfile = User & {
  posts: Post[];
  bookmarks: (Bookmark & { post: Post })[];
};
