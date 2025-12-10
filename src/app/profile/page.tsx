'use client';

import React, { useState, useEffect } from 'react';
import { HoverDock } from '@/components/ui/hover-dock';
import { motion } from 'framer-motion';
import { useSession, signIn } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  Compass,
  PenSquare,
  Bell,
  User,
  Github,
  MapPin,
  Link2,
  Calendar,
  Settings,
  Star,
  GitFork,
  BookOpen,
  Code2,
  ListTodo,
  Loader2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Types
interface UserProfile {
  id: string;
  github_id: number;
  username: string;
  display_name: string | null;
  email: string | null;
  avatar_url: string | null;
  bio: string | null;
  location: string | null;
  website: string | null;
  github_url: string;
  followers_count: number;
  following_count: number;
  public_repos_count: number;
  created_at: string;
}

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
}

// Dock navigation items
const dockItems = [
  {
    title: 'Home',
    icon: <Home className='h-full w-full text-muted-foreground' />,
    href: '/',
  },
  {
    title: 'Discover',
    icon: <Compass className='h-full w-full text-muted-foreground' />,
    href: '/discover',
  },
  {
    title: 'Open Tasks',
    icon: <ListTodo className='h-full w-full text-muted-foreground' />,
    href: '/tasks',
  },
  {
    title: 'Create Post',
    icon: <PenSquare className='h-full w-full text-muted-foreground' />,
    href: '/compose',
  },
  {
    title: 'Notifications',
    icon: <Bell className='h-full w-full text-muted-foreground' />,
    href: '/notifications',
  },
  {
    title: 'Profile',
    icon: <User className='h-full w-full text-primary' />,
    href: '/profile',
  },
];

const languageColors: Record<string, string> = {
  TypeScript: 'bg-blue-400',
  JavaScript: 'bg-yellow-400',
  Python: 'bg-green-400',
  Rust: 'bg-orange-400',
  Go: 'bg-cyan-400',
  Java: 'bg-red-400',
  'C++': 'bg-pink-400',
  C: 'bg-gray-400',
  Ruby: 'bg-red-500',
  PHP: 'bg-purple-400',
  Swift: 'bg-orange-500',
  Kotlin: 'bg-violet-400',
  Dart: 'bg-teal-400',
  Shell: 'bg-emerald-400',
  HTML: 'bg-orange-300',
  CSS: 'bg-blue-300',
};

export default function ProfilePage() {
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'repos' | 'posts' | 'stars'>(
    'repos'
  );

  // Fetch user profile and repos
  useEffect(() => {
    async function fetchData() {
      if (status === 'loading') return;
      if (!session?.user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch profile from our API
        const profileRes = await fetch('/api/user/me');
        if (!profileRes.ok) throw new Error('Failed to fetch profile');
        const profileData = await profileRes.json();
        setProfile(profileData.user);

        // Fetch repos from GitHub API
        const reposRes = await fetch(
          `https://api.github.com/users/${profileData.user.username}/repos?sort=updated&per_page=6`,
          {
            headers: {
              Accept: 'application/vnd.github.v3+json',
            },
          }
        );
        if (reposRes.ok) {
          const reposData = await reposRes.json();
          setRepos(reposData);
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [session, status]);

  // Calculate top languages from repos
  const topLanguages = repos
    .filter((r) => r.language)
    .reduce((acc, repo) => {
      if (repo.language && !acc.includes(repo.language)) {
        acc.push(repo.language);
      }
      return acc;
    }, [] as string[])
    .slice(0, 5);

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  };

  // Loading state
  if (status === 'loading' || loading) {
    return (
      <div className='min-h-screen bg-background flex items-center justify-center'>
        <div className='text-center'>
          <Loader2 className='w-10 h-10 text-primary animate-spin mx-auto mb-4' />
          <p className='text-muted-foreground'>Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Not authenticated state
  if (!session?.user) {
    return (
      <div className='min-h-screen bg-background flex items-center justify-center'>
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='max-w-md w-full mx-6 p-8 rounded-2xl bg-white dark:bg-gradient-to-b dark:from-secondary/30 dark:to-background border border-gray-200/70 dark:border-border text-center'>
          <div className='w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 border border-gray-200/50 dark:border-white/10 flex items-center justify-center mx-auto mb-6'>
            <Github className='w-10 h-10 text-foreground' />
          </div>
          <h2 className='text-2xl font-bold text-foreground mb-3'>
            Sign in to view your profile
          </h2>
          <p className='text-muted-foreground mb-6'>
            Connect your GitHub account to see your repositories, stats, and
            sync your developer profile.
          </p>
          <button
            onClick={() => signIn('github')}
            className='inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]'>
            <Github className='w-5 h-5' />
            Sign in with GitHub
          </button>
        </motion.div>
        <HoverDock items={dockItems} />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className='min-h-screen bg-background flex items-center justify-center'>
        <div className='max-w-md w-full mx-6 p-8 rounded-2xl bg-white dark:bg-secondary/30 border border-gray-200/70 dark:border-red-500/20 text-center'>
          <AlertCircle className='w-10 h-10 text-red-400 mx-auto mb-4' />
          <h2 className='text-xl font-semibold text-foreground mb-2'>
            Error loading profile
          </h2>
          <p className='text-muted-foreground mb-4'>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className='px-4 py-2 bg-secondary/50 text-foreground rounded-lg hover:bg-secondary/70 transition-colors'>
            Try again
          </button>
        </div>
        <HoverDock items={dockItems} />
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-background relative pt-6'>
      {/* Page Title and Actions */}
      <div className='max-w-6xl mx-auto px-6 mb-6 flex items-center justify-between'>
        <h1 className='text-lg font-semibold text-foreground'>Profile</h1>
        <div className='flex items-center gap-2'>
          <a
            href={profile?.github_url || '#'}
            target='_blank'
            rel='noopener noreferrer'
            className='p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors'>
            <Github className='w-5 h-5' />
          </a>
          <button className='p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors'>
            <Settings className='w-5 h-5' />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className='max-w-6xl mx-auto px-6 py-8 pb-32'>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='mb-8'>
          <div className='flex flex-col md:flex-row gap-6 items-start'>
            {/* Avatar */}
            {profile?.avatar_url ? (
              <div className='relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 shrink-0'>
                <Image
                  src={profile.avatar_url}
                  alt={profile.display_name || profile.username}
                  fill
                  className='object-cover'
                />
              </div>
            ) : (
              <div className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 border-2 border-white/10 flex items-center justify-center shrink-0'>
                <User className='w-12 h-12 md:w-16 md:h-16 text-muted-foreground' />
              </div>
            )}

            {/* Info */}
            <div className='flex-1'>
              <div className='flex flex-wrap items-center gap-3 mb-2'>
                <h2 className='text-2xl font-bold text-foreground'>
                  {profile?.display_name || profile?.username || 'Unknown User'}
                </h2>
                <a
                  href={profile?.github_url || '#'}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-white/10 rounded-lg hover:bg-secondary/50 transition-colors'>
                  <ExternalLink className='w-3.5 h-3.5' />
                  View on GitHub
                </a>
              </div>
              <p className='text-muted-foreground mb-3'>@{profile?.username}</p>
              {profile?.bio && (
                <p className='text-foreground mb-4 max-w-xl'>{profile.bio}</p>
              )}

              {/* Meta */}
              <div className='flex flex-wrap items-center gap-4 text-sm text-muted-foreground'>
                {profile?.location && (
                  <span className='flex items-center gap-1.5'>
                    <MapPin className='w-4 h-4' />
                    {profile.location}
                  </span>
                )}
                {profile?.website && (
                  <a
                    href={
                      profile.website.startsWith('http')
                        ? profile.website
                        : `https://${profile.website}`
                    }
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-1.5 hover:text-primary transition-colors'>
                    <Link2 className='w-4 h-4' />
                    {profile.website.replace(/^https?:\/\//, '')}
                  </a>
                )}
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className='flex items-center gap-1.5 hover:text-primary transition-colors'>
                    <span className='w-4 h-4 text-center'>@</span>
                    {profile.email}
                  </a>
                )}
                {profile?.created_at && (
                  <span className='flex items-center gap-1.5'>
                    <Calendar className='w-4 h-4' />
                    Joined {formatDate(profile.created_at)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-8'>
            {[
              {
                label: 'Repositories',
                value: profile?.public_repos_count || 0,
                icon: BookOpen,
              },
              {
                label: 'Total Stars',
                value: repos.reduce((acc, r) => acc + r.stargazers_count, 0),
                icon: Star,
              },
              {
                label: 'Followers',
                value: profile?.followers_count || 0,
                icon: User,
              },
              {
                label: 'Following',
                value: profile?.following_count || 0,
                icon: User,
              },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className='p-4 rounded-xl bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 text-center'>
                <stat.icon className='w-5 h-5 text-muted-foreground mx-auto mb-2' />
                <p className='text-2xl font-bold text-foreground'>
                  {stat.value.toLocaleString()}
                </p>
                <p className='text-xs text-muted-foreground'>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className='flex items-center gap-4 mb-6 border-b border-gray-200/50 dark:border-white/5 overflow-x-auto'>
          {[
            { id: 'repos', label: 'Repositories', icon: BookOpen },
            { id: 'posts', label: 'Posts', icon: Code2 },
            { id: 'stars', label: 'Starred', icon: Star },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-[1px] transition-colors whitespace-nowrap',
                activeTab === tab.id
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}>
              <tab.icon className='w-4 h-4' />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Repositories */}
        {activeTab === 'repos' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className='mb-8'>
            <h3 className='text-sm font-medium text-muted-foreground mb-4'>
              Recent repositories
            </h3>
            {repos.length > 0 ? (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {repos.map((repo, index) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target='_blank'
                    rel='noopener noreferrer'
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className='group p-4 rounded-xl bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 hover:border-primary/30 transition-all'>
                    <div className='flex items-start justify-between mb-2'>
                      <div className='flex items-center gap-2'>
                        <BookOpen className='w-4 h-4 text-muted-foreground' />
                        <span className='font-medium text-foreground group-hover:text-primary transition-colors'>
                          {repo.name}
                        </span>
                      </div>
                      <ExternalLink className='w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity' />
                    </div>
                    {repo.description && (
                      <p className='text-sm text-muted-foreground mb-3 line-clamp-2'>
                        {repo.description}
                      </p>
                    )}
                    <div className='flex items-center gap-4 text-xs text-muted-foreground'>
                      {repo.language && (
                        <span className='flex items-center gap-1.5'>
                          <span
                            className={cn(
                              'w-2.5 h-2.5 rounded-full',
                              languageColors[repo.language] || 'bg-gray-400'
                            )}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className='flex items-center gap-1'>
                        <Star className='w-3.5 h-3.5' />
                        {repo.stargazers_count}
                      </span>
                      <span className='flex items-center gap-1'>
                        <GitFork className='w-3.5 h-3.5' />
                        {repo.forks_count}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className='p-8 rounded-xl bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 text-center'>
                <BookOpen className='w-10 h-10 text-muted-foreground mx-auto mb-3' />
                <p className='text-muted-foreground'>No repositories found</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Posts Tab */}
        {activeTab === 'posts' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className='p-8 rounded-xl bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 text-center'>
            <Code2 className='w-10 h-10 text-muted-foreground mx-auto mb-3' />
            <p className='text-foreground font-medium mb-1'>No posts yet</p>
            <p className='text-muted-foreground text-sm mb-4'>
              Share your projects, devlogs, or open tasks with the community
            </p>
            <Link
              href='/compose'
              className='inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity'>
              <PenSquare className='w-4 h-4' />
              Create your first post
            </Link>
          </motion.div>
        )}

        {/* Starred Tab */}
        {activeTab === 'stars' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className='p-8 rounded-xl bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 text-center'>
            <Star className='w-10 h-10 text-muted-foreground mx-auto mb-3' />
            <p className='text-foreground font-medium mb-1'>No starred items</p>
            <p className='text-muted-foreground text-sm'>
              Star posts you want to save for later
            </p>
          </motion.div>
        )}

        {/* Top Languages */}
        {topLanguages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className='mt-8'>
            <h3 className='text-sm font-medium text-muted-foreground mb-4'>
              Top languages
            </h3>
            <div className='flex flex-wrap gap-2'>
              {topLanguages.map((lang) => (
                <span
                  key={lang}
                  className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/30 text-sm'>
                  <span
                    className={cn(
                      'w-2 h-2 rounded-full',
                      languageColors[lang] || 'bg-gray-400'
                    )}
                  />
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Connected Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className='mt-12 p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 text-center'>
          <div className='inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 mb-4'>
            <Github className='w-6 h-6 text-green-400' />
          </div>
          <h3 className='text-lg font-semibold text-foreground mb-2'>
            Connected to GitHub
          </h3>
          <p className='text-muted-foreground text-sm'>
            Your profile is synced with your GitHub account. Any updates to your
            GitHub profile will be reflected here.
          </p>
        </motion.div>
      </main>

      {/* Hover Dock */}
      <HoverDock items={dockItems} />
    </div>
  );
}
