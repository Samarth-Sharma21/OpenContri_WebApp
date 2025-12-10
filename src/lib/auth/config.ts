import { NextAuthOptions } from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import { supabaseAdmin } from '@/lib/supabase';

// Extend the built-in session types
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string;
      githubId?: string;
    };
    accessToken?: string;
  }

  interface User {
    id: string;
    username?: string;
    githubId?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    username?: string;
    githubId?: string;
    accessToken?: string;
  }
}

// GitHub user profile type
interface GitHubProfile {
  id: number;
  login: string;
  name: string | null;
  email: string | null;
  avatar_url: string;
  bio: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'read:user user:email repo',
        },
      },
    }),
  ],
  callbacks: {
    async signIn() {
      // Allow all sign ins - user sync happens in jwt callback
      return true;
    },

    async jwt({ token, account, profile }) {
      // Initial sign in - upsert user and get ID atomically
      if (account && profile) {
        const githubProfile = profile as GitHubProfile;
        token.accessToken = account.access_token;
        token.githubId = String(githubProfile.id);
        token.username = githubProfile.login;
        token.name = githubProfile.name;
        token.picture = githubProfile.avatar_url;
        token.email = githubProfile.email;

        try {
          // Upsert user data and get ID in one operation
          const userData = {
            github_id: String(githubProfile.id),
            username: githubProfile.login,
            name: githubProfile.name,
            email: githubProfile.email,
            avatar_url: githubProfile.avatar_url,
            bio: githubProfile.bio,
            location: githubProfile.location,
            website: githubProfile.blog,
            twitter_username: githubProfile.twitter_username,
            public_repos: githubProfile.public_repos,
            followers: githubProfile.followers,
            following: githubProfile.following,
            access_token: account.access_token,
            updated_at: new Date().toISOString(),
          };

          const { data: dbUser, error } = await supabaseAdmin
            .from('users')
            .upsert(userData, {
              onConflict: 'github_id',
              ignoreDuplicates: false,
            })
            .select('id')
            .single();

          if (dbUser) {
            token.id = dbUser.id;
            console.log('✅ User synced to Supabase:', githubProfile.login);
          } else if (error) {
            console.error('❌ Failed to upsert user:', error);
          }
        } catch (error) {
          console.error('❌ Error in jwt callback:', error);
        }
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        // Only set values if they exist
        if (token.id) {
          session.user.id = token.id as string;
        }
        if (token.username) {
          session.user.username = token.username;
        }
        if (token.githubId) {
          session.user.githubId = token.githubId;
        }
        if (token.accessToken) {
          session.accessToken = token.accessToken;
        }
        // Ensure name and image are set from token
        if (token.name) {
          session.user.name = token.name as string;
        }
        if (token.picture) {
          session.user.image = token.picture as string;
        }
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
