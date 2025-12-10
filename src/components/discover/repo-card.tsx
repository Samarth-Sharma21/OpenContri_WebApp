'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ArrowUpRight, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RepoCardProps {
  name: string;
  owner: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  languageColor?: string;
  updatedAt: string;
  url: string;
  index?: number;
}

// Language color mapping with gradients
const languageGradients: Record<string, { color: string; gradient: string }> = {
  TypeScript: {
    color: '#3178c6',
    gradient: 'from-blue-500/20 via-blue-600/10 to-cyan-500/5',
  },
  JavaScript: {
    color: '#f7df1e',
    gradient: 'from-yellow-500/20 via-amber-500/10 to-orange-500/5',
  },
  Python: {
    color: '#3776ab',
    gradient: 'from-blue-500/20 via-green-500/10 to-yellow-500/5',
  },
  Rust: {
    color: '#dea584',
    gradient: 'from-orange-500/20 via-red-500/10 to-amber-500/5',
  },
  Go: {
    color: '#00add8',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-teal-500/5',
  },
  Java: {
    color: '#b07219',
    gradient: 'from-orange-500/20 via-red-600/10 to-amber-600/5',
  },
  'C++': {
    color: '#f34b7d',
    gradient: 'from-pink-500/20 via-purple-500/10 to-rose-500/5',
  },
  C: {
    color: '#555555',
    gradient: 'from-gray-500/20 via-slate-500/10 to-zinc-500/5',
  },
  Ruby: {
    color: '#701516',
    gradient: 'from-red-500/20 via-rose-600/10 to-pink-500/5',
  },
  PHP: {
    color: '#4F5D95',
    gradient: 'from-indigo-500/20 via-purple-500/10 to-violet-500/5',
  },
  Swift: {
    color: '#fa7343',
    gradient: 'from-orange-500/20 via-red-500/10 to-rose-500/5',
  },
  Kotlin: {
    color: '#A97BFF',
    gradient: 'from-purple-500/20 via-violet-500/10 to-indigo-500/5',
  },
  Vue: {
    color: '#41b883',
    gradient: 'from-emerald-500/20 via-green-500/10 to-teal-500/5',
  },
};

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

export function RepoCard({
  name,
  owner,
  description,
  stars,
  forks,
  language,
  languageColor,
  url,
  index = 0,
}: RepoCardProps) {
  const [hovered, setHovered] = useState(false);
  const langData = language ? languageGradients[language] : null;
  const color = languageColor || langData?.color || '#6366f1';
  const gradient =
    langData?.gradient || 'from-primary/20 via-purple-500/10 to-indigo-500/5';

  return (
    <motion.a
      href={url}
      target='_blank'
      rel='noopener noreferrer nofollow'
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className='relative block group h-full'>
      {/* Animated gradient border on hover */}
      <motion.div
        className='absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500'
        style={{
          background: `linear-gradient(135deg, ${color}40, transparent 50%, ${color}20)`,
        }}
      />

      {/* Card container */}
      <div
        className={cn(
          'relative h-full rounded-2xl overflow-hidden',
          'bg-white dark:bg-[#0c0c12]',
          'border border-gray-200/70 dark:border-white/[0.08]',
          'transition-all duration-500 ease-out',
          'group-hover:border-transparent group-hover:shadow-2xl',
          'group-hover:shadow-primary/20 dark:group-hover:shadow-primary/10'
        )}>
        {/* Background gradient that animates on hover */}
        <div
          className={cn(
            'absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700',
            'bg-gradient-to-br',
            gradient
          )}
        />

        {/* Ambient glow */}
        <motion.div
          className='absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl'
          style={{ backgroundColor: color }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: hovered ? 0.15 : 0,
            scale: hovered ? 1 : 0.5,
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Content */}
        <div className='relative z-10 h-full flex flex-col p-6'>
          {/* Header with language badge and icon */}
          <div className='flex items-start justify-between mb-4'>
            <div className='flex items-center gap-3'>
              {/* Code icon with language color */}
              <div
                className='w-10 h-10 rounded-xl flex items-center justify-center'
                style={{
                  backgroundColor: `${color}15`,
                  border: `1px solid ${color}30`,
                }}>
                <Code2 className='w-5 h-5' style={{ color }} />
              </div>

              {/* Language tag */}
              {language && (
                <span
                  className='px-2.5 py-1 rounded-lg text-[11px] uppercase tracking-wider font-semibold'
                  style={{
                    backgroundColor: `${color}15`,
                    color: color,
                  }}>
                  {language}
                </span>
              )}
            </div>

            {/* Arrow indicator */}
            <div
              className='w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 bg-gray-100 dark:bg-white/5'
              style={{
                backgroundColor: hovered ? `${color}20` : undefined,
              }}>
              <motion.div
                initial={{ opacity: 0.5, rotate: -45 }}
                animate={{
                  opacity: hovered ? 1 : 0.5,
                  rotate: hovered ? 0 : -45,
                }}
                transition={{ duration: 0.3 }}>
                <ArrowUpRight
                  className='w-4 h-4'
                  style={{ color: hovered ? color : undefined }}
                />
              </motion.div>
            </div>
          </div>

          {/* Repo name */}
          <h3 className='text-lg font-bold text-foreground mb-1 leading-tight group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300'>
            {name}
          </h3>

          {/* Owner */}
          <p className='text-sm text-muted-foreground mb-4 font-mono'>
            <span className='opacity-60'>by</span> {owner}
          </p>

          {/* Description */}
          {description && (
            <p className='text-sm text-muted-foreground/90 line-clamp-3 leading-relaxed flex-1 mb-5'>
              {description}
            </p>
          )}

          {/* Stats footer */}
          <div className='flex items-center gap-5 pt-4 border-t border-gray-200/50 dark:border-white/[0.06]'>
            <div className='flex items-center gap-2'>
              <div className='w-7 h-7 rounded-lg bg-yellow-500/10 flex items-center justify-center'>
                <Star className='w-3.5 h-3.5 text-yellow-500' />
              </div>
              <span className='text-sm font-semibold text-foreground'>
                {formatNumber(stars)}
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center'>
                <GitFork className='w-3.5 h-3.5 text-blue-500' />
              </div>
              <span className='text-sm font-semibold text-foreground'>
                {formatNumber(forks)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

// Skeleton loader for repo cards
export function RepoCardSkeleton() {
  return (
    <div className='rounded-2xl bg-white dark:bg-[#0c0c12] border border-gray-200/70 dark:border-white/[0.08] p-6 animate-pulse'>
      {/* Header skeleton */}
      <div className='flex items-start justify-between mb-4'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-gray-100 dark:bg-secondary' />
          <div className='h-6 w-20 bg-gray-100 dark:bg-secondary rounded-lg' />
        </div>
        <div className='w-8 h-8 rounded-lg bg-gray-100 dark:bg-secondary' />
      </div>

      {/* Name skeleton */}
      <div className='h-6 bg-gray-100 dark:bg-secondary rounded w-40 mb-2' />

      {/* Owner skeleton */}
      <div className='h-4 bg-gray-100 dark:bg-secondary rounded w-24 mb-4' />

      {/* Description skeleton */}
      <div className='space-y-2 mb-5 flex-1'>
        <div className='h-4 bg-gray-100 dark:bg-secondary rounded w-full' />
        <div className='h-4 bg-gray-100 dark:bg-secondary rounded w-5/6' />
        <div className='h-4 bg-gray-100 dark:bg-secondary rounded w-4/6' />
      </div>

      {/* Footer skeleton */}
      <div className='pt-4 border-t border-gray-200/50 dark:border-white/[0.06]'>
        <div className='flex items-center gap-5'>
          <div className='flex items-center gap-2'>
            <div className='w-7 h-7 rounded-lg bg-gray-100 dark:bg-secondary' />
            <div className='h-4 w-12 bg-gray-100 dark:bg-secondary rounded' />
          </div>
          <div className='flex items-center gap-2'>
            <div className='w-7 h-7 rounded-lg bg-gray-100 dark:bg-secondary' />
            <div className='h-4 w-12 bg-gray-100 dark:bg-secondary rounded' />
          </div>
        </div>
      </div>
    </div>
  );
}
