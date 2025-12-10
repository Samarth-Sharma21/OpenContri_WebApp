'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, GitFork, ExternalLink } from 'lucide-react';

interface TrendingRepo {
  name: string;
  owner: string;
  description: string;
  stars: string;
  forks: string;
  language: string;
  languageColor: string;
}

const trendingRepos: TrendingRepo[] = [
  {
    name: 'react',
    owner: 'facebook',
    description: 'The library for web and native user interfaces',
    stars: '228k',
    forks: '46.5k',
    language: 'JavaScript',
    languageColor: '#f1e05a',
  },
  {
    name: 'next.js',
    owner: 'vercel',
    description: 'The React Framework for the Web',
    stars: '127k',
    forks: '27k',
    language: 'TypeScript',
    languageColor: '#3178c6',
  },
  {
    name: 'tailwindcss',
    owner: 'tailwindlabs',
    description: 'A utility-first CSS framework for rapid UI development',
    stars: '83k',
    forks: '4.2k',
    language: 'CSS',
    languageColor: '#563d7c',
  },
  {
    name: 'vue',
    owner: 'vuejs',
    description: 'The progressive JavaScript framework',
    stars: '208k',
    forks: '33.8k',
    language: 'TypeScript',
    languageColor: '#3178c6',
  },
  {
    name: 'typescript',
    owner: 'microsoft',
    description: 'TypeScript is a superset of JavaScript',
    stars: '101k',
    forks: '12.5k',
    language: 'TypeScript',
    languageColor: '#3178c6',
  },
  {
    name: 'rust',
    owner: 'rust-lang',
    description: 'Empowering everyone to build reliable software',
    stars: '98k',
    forks: '12.7k',
    language: 'Rust',
    languageColor: '#dea584',
  },
  {
    name: 'deno',
    owner: 'denoland',
    description: 'A modern runtime for JavaScript and TypeScript',
    stars: '97k',
    forks: '5.3k',
    language: 'Rust',
    languageColor: '#dea584',
  },
  {
    name: 'svelte',
    owner: 'sveltejs',
    description: 'Cybernetically enhanced web apps',
    stars: '79k',
    forks: '4.2k',
    language: 'JavaScript',
    languageColor: '#f1e05a',
  },
];

function RepoCard({ repo }: { repo: TrendingRepo }) {
  return (
    <motion.a
      href={`https://github.com/${repo.owner}/${repo.name}`}
      target='_blank'
      rel='noopener noreferrer'
      whileHover={{ y: -4, scale: 1.02 }}
      className='flex-shrink-0 w-72 md:w-80 group'>
      <div className='h-full glass-card rounded-xl p-5 transition-all duration-300 group-hover:border-primary/30'>
        {/* Header */}
        <div className='flex items-center justify-between mb-3'>
          <div className='flex items-center gap-2 min-w-0'>
            <div className='w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center flex-shrink-0'>
              <span className='text-sm font-bold text-foreground'>
                {repo.owner[0].toUpperCase()}
              </span>
            </div>
            <div className='min-w-0'>
              <p className='text-xs text-muted-foreground truncate'>
                {repo.owner}
              </p>
              <p className='text-sm font-semibold text-foreground truncate'>
                {repo.name}
              </p>
            </div>
          </div>
          <ExternalLink className='w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0' />
        </div>

        {/* Description */}
        <p className='text-sm text-muted-foreground line-clamp-2 mb-4 h-10'>
          {repo.description}
        </p>

        {/* Footer */}
        <div className='flex items-center justify-between'>
          {/* Language */}
          <div className='flex items-center gap-1.5'>
            <span
              className='w-3 h-3 rounded-full'
              style={{ backgroundColor: repo.languageColor }}
            />
            <span className='text-xs text-muted-foreground'>
              {repo.language}
            </span>
          </div>

          {/* Stats */}
          <div className='flex items-center gap-3'>
            <div className='flex items-center gap-1'>
              <Star className='w-3.5 h-3.5 text-amber-500' />
              <span className='text-xs text-muted-foreground'>
                {repo.stars}
              </span>
            </div>
            <div className='flex items-center gap-1'>
              <GitFork className='w-3.5 h-3.5 text-muted-foreground' />
              <span className='text-xs text-muted-foreground'>
                {repo.forks}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export function TrendingCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Duplicate repos for infinite scroll effect
  const duplicatedRepos = [...trendingRepos, ...trendingRepos];

  return (
    <section
      ref={containerRef}
      className='relative py-16 md:py-20 overflow-hidden'>
      {/* Background */}
      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 md:px-8 mb-12'>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='text-center'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className='inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4'>
            Trending
          </motion.span>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Discover what&apos;s trending
          </h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Explore the most popular repositories shared by our community
          </p>
        </motion.div>
      </div>

      {/* Carousel Row 1 - Left to Right */}
      <div className='relative mb-6'>
        <div className='flex gap-4 animate-scroll-left hover:[animation-play-state:paused]'>
          {duplicatedRepos.map((repo, index) => (
            <RepoCard key={`row1-${index}`} repo={repo} />
          ))}
        </div>
        {/* Fade edges */}
        <div className='absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none z-10' />
        <div className='absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none z-10' />
      </div>

      {/* Carousel Row 2 - Right to Left */}
      <div className='relative'>
        <div className='flex gap-4 animate-scroll-right hover:[animation-play-state:paused]'>
          {[...duplicatedRepos].reverse().map((repo, index) => (
            <RepoCard key={`row2-${index}`} repo={repo} />
          ))}
        </div>
        {/* Fade edges */}
        <div className='absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none z-10' />
        <div className='absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none z-10' />
      </div>
    </section>
  );
}
