# OpenContri Backend Setup Guide

This document explains how to set up and configure the backend for OpenContri.

## Architecture Overview

OpenContri uses:

- **NextAuth.js** - For GitHub OAuth authentication
- **Supabase** - For database (PostgreSQL) and file storage
- **Next.js API Routes** - For REST API endpoints

## Required Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here # Generate with: openssl rand -base64 32

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

## Setup Steps

### 1. Create a GitHub OAuth App

1. Go to GitHub Settings → Developer settings → OAuth Apps → New OAuth App
2. Fill in:
   - **Application name**: OpenContri (or your preferred name)
   - **Homepage URL**: `http://localhost:3000` (or your production URL)
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
3. Click "Register application"
4. Copy the **Client ID**
5. Generate a new **Client Secret** and copy it

### 2. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready
3. Go to Settings → API to get your keys:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`

### 3. Apply Database Migrations

The database schema has been defined in the following migrations (already applied via MCP):

1. **create_users_table** - User profiles synced with GitHub
2. **create_posts_table** - Posts for showcases, open-tasks, and devlogs
3. **create_media_table** - Media attachments for posts
4. **create_tasks_table** - Task details for open-task posts
5. **create_bookmarks_table** - User bookmarks
6. **add_helper_functions** - Helper functions for stats

### 4. Enable Row Level Security (RLS)

RLS policies are automatically set up to:

- Allow public read access to posts with `visibility = 'public'`
- Require authentication for creating posts
- Allow users to only edit/delete their own content
- Protect private data

## API Routes

### Authentication

- `GET/POST /api/auth/[...nextauth]` - NextAuth.js handlers

### Posts

- `GET /api/posts` - List public posts (with pagination and filters)
- `POST /api/posts` - Create a new post (authenticated)

### Open Tasks

- `GET /api/posts/open-tasks` - List open tasks with filtering

### User

- `GET /api/user/me` - Get current authenticated user
- `GET /api/user/[id]` - Get user by ID

### Upload

- `POST /api/upload` - Upload media files (authenticated)

## Database Schema

### Users Table

```sql
- id (UUID, primary key)
- github_id (text, unique)
- username (text, unique)
- name (text)
- email (text)
- avatar_url (text)
- bio (text)
- location (text)
- website (text)
- twitter_username (text)
- github_url (text)
- public_repos (integer)
- followers (integer)
- following (integer)
- access_token (text, encrypted)
- created_at, updated_at (timestamps)
```

### Posts Table

```sql
- id (UUID, primary key)
- user_id (UUID, foreign key to users)
- post_type (enum: 'showcase', 'open-task', 'devlog')
- title (text)
- description (text)
- repo_url (text)
- repo_metadata (jsonb)
- tags (text array)
- visibility (enum: 'public', 'private', 'team')
- likes_count, comments_count (integers)
- created_at, updated_at (timestamps)
```

### Tasks Table (for open-task posts)

```sql
- id (UUID, primary key)
- post_id (UUID, foreign key to posts)
- difficulty (enum: 'beginner', 'intermediate', 'advanced', 'expert')
- task_type (enum: 'bug', 'feature', 'documentation', 'design', 'testing', 'other')
- involvement_hours (integer)
- issue_url (text)
- status (enum: 'open', 'claimed', 'completed', 'closed')
- claimed_by, completed_by (UUID, foreign keys to users)
- claimed_at, completed_at (timestamps)
```

## Authentication Flow

1. User clicks "Sign in with GitHub"
2. Redirected to GitHub for OAuth consent
3. GitHub redirects back with authorization code
4. NextAuth exchanges code for access token
5. User data is fetched from GitHub API
6. User is created/updated in Supabase
7. JWT session is created with user info

## Profile Sync

When a user signs in:

- Username, name, avatar, bio, location are synced from GitHub
- Follower/following counts are updated
- Public repo count is stored
- Access token is stored (encrypted) for API access

## Running the Application

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Testing the Auth Flow

1. Navigate to `/auth/signin`
2. Click "Sign in with GitHub"
3. Authorize the application
4. You'll be redirected to your profile page
5. Your GitHub data will be displayed

## Troubleshooting

### "NEXTAUTH_SECRET" error

Generate a secret: `openssl rand -base64 32`

### "Invalid redirect_uri" from GitHub

Ensure the callback URL in your GitHub OAuth app matches exactly:
`http://localhost:3000/api/auth/callback/github`

### Database errors

Check that your Supabase service role key is correct and has full access.

### Profile not loading

- Check browser console for errors
- Verify API routes are working: `/api/user/me`
- Ensure database tables exist with correct schema
