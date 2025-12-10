'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Github,
  Home,
  Compass,
  PenSquare,
  Bell,
  User,
  Loader2,
  AlertCircle,
  RefreshCw,
  ListTodo,
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { HoverDock } from '@/components/ui/hover-dock';
import {
  RepoCard,
  RepoCardSkeleton,
  RepoCardProps,
} from '@/components/discover/repo-card';

// Mock data generator for repos
function generateMockRepos(
  count: number,
  offset: number = 0
): Omit<RepoCardProps, 'index'>[] {
  const repos = [
    {
      name: 'next.js',
      owner: 'vercel',
      description:
        "The React Framework for the Web. Used by some of the world's largest companies, Next.js enables you to create full-stack web applications.",
      stars: 128000,
      forks: 27000,
      language: 'TypeScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      url: 'https://github.com/vercel/next.js',
    },
    {
      name: 'react',
      owner: 'facebook',
      description: 'The library for web and native user interfaces.',
      stars: 225000,
      forks: 46000,
      language: 'JavaScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      url: 'https://github.com/facebook/react',
    },
    {
      name: 'rust',
      owner: 'rust-lang',
      description:
        'Empowering everyone to build reliable and efficient software.',
      stars: 96000,
      forks: 12400,
      language: 'Rust',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      url: 'https://github.com/rust-lang/rust',
    },
    {
      name: 'tensorflow',
      owner: 'tensorflow',
      description: 'An Open Source Machine Learning Framework for Everyone.',
      stars: 185000,
      forks: 74000,
      language: 'Python',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      url: 'https://github.com/tensorflow/tensorflow',
    },
    {
      name: 'vscode',
      owner: 'microsoft',
      description: 'Visual Studio Code - Open Source ("Code - OSS")',
      stars: 162000,
      forks: 28500,
      language: 'TypeScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      url: 'https://github.com/microsoft/vscode',
    },
    {
      name: 'deno',
      owner: 'denoland',
      description: 'A modern runtime for JavaScript and TypeScript.',
      stars: 94000,
      forks: 5200,
      language: 'Rust',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      url: 'https://github.com/denoland/deno',
    },
    {
      name: 'tailwindcss',
      owner: 'tailwindlabs',
      description: 'A utility-first CSS framework for rapid UI development.',
      stars: 82000,
      forks: 4100,
      language: 'TypeScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      url: 'https://github.com/tailwindlabs/tailwindcss',
    },
    {
      name: 'svelte',
      owner: 'sveltejs',
      description: 'Cybernetically enhanced web apps.',
      stars: 78000,
      forks: 4100,
      language: 'TypeScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 16).toISOString(),
      url: 'https://github.com/sveltejs/svelte',
    },
    {
      name: 'prisma',
      owner: 'prisma',
      description:
        'Next-generation ORM for Node.js & TypeScript | PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB and CockroachDB.',
      stars: 39000,
      forks: 1500,
      language: 'TypeScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
      url: 'https://github.com/prisma/prisma',
    },
    {
      name: 'framer-motion',
      owner: 'framer',
      description:
        'Open source, production-ready animation and gesture library for React.',
      stars: 23000,
      forks: 780,
      language: 'TypeScript',
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      url: 'https://github.com/framer/motion',
    },
  ];

  // Generate more repos by cycling through and adding variations
  const result: Omit<RepoCardProps, 'index'>[] = [];
  for (let i = 0; i < count; i++) {
    const base = repos[(offset + i) % repos.length];
    result.push({
      ...base,
      // Add some variation to make each batch slightly different
      stars: base.stars + Math.floor(Math.random() * 1000) - 500,
      forks: base.forks + Math.floor(Math.random() * 100) - 50,
    });
  }
  return result;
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
    icon: <Compass className='h-full w-full text-primary' />,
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
    icon: <User className='h-full w-full text-muted-foreground' />,
    href: '/profile',
  },
];

export default function DiscoverPage() {
  const { data: session, status } = useSession();
  const isSignedIn = !!session?.user;

  const [repos, setRepos] = useState<Omit<RepoCardProps, 'index'>[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [showSignInGate, setShowSignInGate] = useState(false);

  const REPOS_PER_PAGE = 10;
  const SIGN_IN_GATE_THRESHOLD = 25;

  // Initial load
  useEffect(() => {
    const loadInitialRepos = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 800));
        const initialRepos = generateMockRepos(REPOS_PER_PAGE, 0);
        setRepos(initialRepos);
      } catch {
        setError('Failed to load repositories. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialRepos();
  }, []);

  // Infinite scroll handler
  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;

    // Check sign-in gate
    if (!isSignedIn && repos.length >= SIGN_IN_GATE_THRESHOLD) {
      setShowSignInGate(true);
      setHasMore(false);
      return;
    }

    setIsLoadingMore(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      const newRepos = generateMockRepos(REPOS_PER_PAGE, repos.length);
      setRepos((prev) => [...prev, ...newRepos]);

      // Simulate end of data after 50 repos for demo
      if (repos.length + REPOS_PER_PAGE >= 50) {
        setHasMore(false);
      }
    } catch {
      setError('Failed to load more repositories.');
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, repos.length, isSignedIn]);

  // Intersection observer for infinite scroll
  useEffect(() => {
    const sentinel = document.getElementById('scroll-sentinel');
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore, isLoading]);

  return (
    <div className='min-h-screen bg-background relative pb-20 pt-6'>
      {/* Main Content */}
      <main className='max-w-7xl mx-auto px-6 pb-32'>
        {/* Hero Section (for non-signed-in users) */}
        {!isSignedIn && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className='py-12 text-center border-b border-white/5'>
            <h1 className='text-3xl md:text-4xl font-bold text-foreground mb-3'>
              Explore the developer universe
            </h1>
            <p className='text-muted-foreground text-lg max-w-xl mx-auto'>
              Browse public GitHub repositories, learn from others, and see what
              people are building.
            </p>
          </motion.section>
        )}

        {/* Feed Header */}
        <div className='py-6 flex items-center justify-between'>
          <h2 className='text-sm font-medium text-muted-foreground uppercase tracking-wider'>
            Trending Repositories
          </h2>
        </div>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className='mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3'>
            <AlertCircle className='w-5 h-5 text-red-400' />
            <span className='text-sm text-red-400 flex-1'>{error}</span>
            <button
              onClick={() => window.location.reload()}
              className='flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-colors'>
              <RefreshCw className='w-4 h-4' />
              Retry
            </button>
          </motion.div>
        )}

        {/* Repo Feed */}
        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
          {isLoading
            ? // Loading skeletons
              Array.from({ length: 8 }).map((_, i) => (
                <RepoCardSkeleton key={i} />
              ))
            : // Repo cards
              repos.map((repo, index) => (
                <RepoCard
                  key={`${repo.owner}-${repo.name}-${index}`}
                  {...repo}
                  index={index}
                />
              ))}
        </div>

        {/* Loading More Indicator */}
        {isLoadingMore && (
          <div className='py-8 flex items-center justify-center gap-2 text-muted-foreground'>
            <Loader2 className='w-5 h-5 animate-spin' />
            <span className='text-sm'>Loading more…</span>
          </div>
        )}

        {/* Sign-in Gate */}
        <AnimatePresence>
          {showSignInGate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className='mt-8 p-8 bg-[#0A0A0F] border border-white/10 rounded-2xl text-center'>
              <div className='w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center'>
                <Github className='w-8 h-8 text-primary' />
              </div>
              <h3 className='text-xl font-bold text-foreground mb-2'>
                Sign in with GitHub to explore deeper
              </h3>
              <p className='text-muted-foreground mb-6 max-w-sm mx-auto'>
                Get personalized recommendations, save your favorite repos, and
                discover what developers like you are building.
              </p>
              <div className='flex items-center justify-center gap-3'>
                <Link
                  href='/auth/signin'
                  className='px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center gap-2'>
                  <Github className='w-5 h-5' />
                  Sign In
                </Link>
                <button
                  onClick={() => {
                    setShowSignInGate(false);
                    setHasMore(true);
                  }}
                  className='px-6 py-3 rounded-xl bg-secondary text-foreground font-medium hover:bg-secondary/80 transition-colors border border-border'>
                  Continue browsing
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* End of Feed */}
        {!hasMore && !showSignInGate && (
          <div className='py-8 text-center text-muted-foreground text-sm'>
            That&apos;s everything for now
          </div>
        )}

        {/* Scroll Sentinel for Infinite Scroll */}
        <div id='scroll-sentinel' className='h-4' />
      </main>

      {/* Hover Dock */}
      <HoverDock items={dockItems} />
    </div>
  );
}
