'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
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
  Star,
  ExternalLink,
  MessageSquare,
  ChevronUp,
  Bookmark,
  Filter,
  X,
  CheckCircle2,
  Bug,
  Sparkles,
  Palette,
  FileText,
  Server,
  Shield,
  Clock,
  Zap,
  ListTodo,
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { cn } from '@/lib/utils';
import { HoverDock } from '@/components/ui/hover-dock';

// Task type definitions
interface Task {
  id: string;
  title: string;
  description: string;
  repo: {
    name: string;
    owner: string;
    avatar: string;
    stars: number;
    language: string;
    languageColor: string;
  };
  labels: string[];
  taskType: 'bug' | 'feature' | 'ui' | 'docs' | 'backend' | 'security';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  commitment: 'small' | 'medium' | 'long';
  isGoodFirstIssue: boolean;
  issueCount: number;
  upvotes: number;
  comments: number;
  isBookmarked: boolean;
  issueUrl: string;
  createdAt: string;
}

// Filter options
const taskTypes = [
  { id: 'bug', label: 'Bug', icon: Bug },
  { id: 'feature', label: 'Feature', icon: Sparkles },
  { id: 'ui', label: 'UI', icon: Palette },
  { id: 'docs', label: 'Docs', icon: FileText },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'security', label: 'Security', icon: Shield },
];

const difficulties = [
  {
    id: 'beginner',
    label: 'Beginner',
    color: 'text-green-400 bg-green-400/10',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    color: 'text-yellow-400 bg-yellow-400/10',
  },
  { id: 'advanced', label: 'Advanced', color: 'text-red-400 bg-red-400/10' },
];

const commitments = [
  { id: 'small', label: 'Small Fix', icon: Zap },
  { id: 'medium', label: 'Medium', icon: Clock },
  { id: 'long', label: 'Long Term', icon: ListTodo },
];

const languages = [
  'TypeScript',
  'JavaScript',
  'Python',
  'Rust',
  'Go',
  'Java',
  'C++',
  'Ruby',
];

const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3776ab',
  Rust: '#dea584',
  Go: '#00add8',
  Java: '#b07219',
  'C++': '#f34b7d',
  Ruby: '#701516',
};

// Export languageColors for use in language filter chips
export { languageColors };

// Mock task generator
function generateMockTasks(count: number, offset: number = 0): Task[] {
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Fix memory leak in useEffect cleanup',
      description:
        'The component is not properly cleaning up subscriptions when unmounted, causing memory leaks in production.',
      repo: {
        name: 'next.js',
        owner: 'vercel',
        avatar: '',
        stars: 128000,
        language: 'TypeScript',
        languageColor: '#3178c6',
      },
      labels: ['bug', 'memory', 'good first issue'],
      taskType: 'bug',
      difficulty: 'intermediate',
      commitment: 'small',
      isGoodFirstIssue: true,
      issueCount: 3,
      upvotes: 42,
      comments: 12,
      isBookmarked: false,
      issueUrl: 'https://github.com/vercel/next.js/issues/1234',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: '2',
      title: 'Add dark mode support to dashboard',
      description:
        'Implement a toggle for dark/light theme across the entire dashboard with system preference detection.',
      repo: {
        name: 'react',
        owner: 'facebook',
        avatar: '',
        stars: 225000,
        language: 'JavaScript',
        languageColor: '#f7df1e',
      },
      labels: ['feature', 'ui', 'enhancement'],
      taskType: 'ui',
      difficulty: 'beginner',
      commitment: 'medium',
      isGoodFirstIssue: true,
      issueCount: 1,
      upvotes: 89,
      comments: 24,
      isBookmarked: true,
      issueUrl: 'https://github.com/facebook/react/issues/5678',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: '3',
      title: 'Improve API documentation for auth module',
      description:
        'The current documentation lacks examples and edge cases for the authentication module. Need comprehensive docs.',
      repo: {
        name: 'prisma',
        owner: 'prisma',
        avatar: '',
        stars: 39000,
        language: 'TypeScript',
        languageColor: '#3178c6',
      },
      labels: ['docs', 'help wanted'],
      taskType: 'docs',
      difficulty: 'beginner',
      commitment: 'small',
      isGoodFirstIssue: true,
      issueCount: 2,
      upvotes: 15,
      comments: 5,
      isBookmarked: false,
      issueUrl: 'https://github.com/prisma/prisma/issues/9012',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: '4',
      title: 'Implement rate limiting for API endpoints',
      description:
        'Add configurable rate limiting to prevent abuse. Should support Redis and in-memory stores.',
      repo: {
        name: 'fastify',
        owner: 'fastify',
        avatar: '',
        stars: 31000,
        language: 'JavaScript',
        languageColor: '#f7df1e',
      },
      labels: ['security', 'backend', 'feature'],
      taskType: 'security',
      difficulty: 'advanced',
      commitment: 'medium',
      isGoodFirstIssue: false,
      issueCount: 5,
      upvotes: 67,
      comments: 18,
      isBookmarked: false,
      issueUrl: 'https://github.com/fastify/fastify/issues/3456',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    },
    {
      id: '5',
      title: 'Optimize database queries for user dashboard',
      description:
        'Current N+1 query issue causing slow load times. Need to implement proper eager loading.',
      repo: {
        name: 'rails',
        owner: 'rails',
        avatar: '',
        stars: 55000,
        language: 'Ruby',
        languageColor: '#701516',
      },
      labels: ['backend', 'performance'],
      taskType: 'backend',
      difficulty: 'intermediate',
      commitment: 'medium',
      isGoodFirstIssue: false,
      issueCount: 2,
      upvotes: 34,
      comments: 9,
      isBookmarked: false,
      issueUrl: 'https://github.com/rails/rails/issues/7890',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    },
    {
      id: '6',
      title: 'Add WebSocket support for real-time updates',
      description:
        'Implement WebSocket connections to push real-time updates to connected clients.',
      repo: {
        name: 'deno',
        owner: 'denoland',
        avatar: '',
        stars: 94000,
        language: 'Rust',
        languageColor: '#dea584',
      },
      labels: ['feature', 'backend'],
      taskType: 'feature',
      difficulty: 'advanced',
      commitment: 'long',
      isGoodFirstIssue: false,
      issueCount: 8,
      upvotes: 156,
      comments: 42,
      isBookmarked: true,
      issueUrl: 'https://github.com/denoland/deno/issues/1234',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    },
  ];

  const result: Task[] = [];
  for (let i = 0; i < count; i++) {
    const base = mockTasks[(offset + i) % mockTasks.length];
    result.push({
      ...base,
      id: `${offset + i}-${base.id}`,
      upvotes: base.upvotes + Math.floor(Math.random() * 20) - 10,
      comments: base.comments + Math.floor(Math.random() * 5),
    });
  }
  return result;
}

// Dock items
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
    icon: <ListTodo className='h-full w-full text-primary' />,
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

// Task Card Component
function TaskCard({ task, index }: { task: Task; index: number }) {
  const [isBookmarked, setIsBookmarked] = useState(task.isBookmarked);
  const [upvotes, setUpvotes] = useState(task.upvotes);
  const [hasUpvoted, setHasUpvoted] = useState(false);

  const taskTypeConfig = taskTypes.find((t) => t.id === task.taskType);
  const difficultyConfig = difficulties.find((d) => d.id === task.difficulty);
  const TaskIcon = taskTypeConfig?.icon || Bug;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className='group relative rounded-2xl bg-white dark:bg-[#0c0c12] border border-gray-200/70 dark:border-white/[0.06] overflow-hidden hover:border-gray-300/80 dark:hover:border-white/[0.12] transition-all duration-300'>
      {/* Hover gradient */}
      <div className='absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-purple-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

      <div className='relative p-4 sm:p-5'>
        {/* Repo Header */}
        <div className='flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4'>
          <div
            className='w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center text-xs sm:text-sm font-bold shrink-0'
            style={{
              backgroundColor: `${task.repo.languageColor}20`,
              color: task.repo.languageColor,
            }}>
            {task.repo.owner[0].toUpperCase()}
          </div>
          <div className='flex-1 min-w-0'>
            <div className='flex items-center gap-1.5 sm:gap-2 flex-wrap'>
              <span className='text-xs sm:text-sm font-medium text-foreground truncate max-w-[140px] sm:max-w-none'>
                {task.repo.owner}/{task.repo.name}
              </span>
              {task.isGoodFirstIssue && (
                <span className='shrink-0 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-wider rounded-full bg-green-500/10 text-green-400 border border-green-500/20'>
                  Good First
                </span>
              )}
            </div>
            <div className='flex items-center gap-2 sm:gap-3 mt-0.5 text-[10px] sm:text-xs text-muted-foreground'>
              <span className='flex items-center gap-1'>
                <Star className='w-3 h-3' />
                {(task.repo.stars / 1000).toFixed(0)}k
              </span>
              <span className='flex items-center gap-1'>
                <span
                  className='w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full'
                  style={{ backgroundColor: task.repo.languageColor }}
                />
                {task.repo.language}
              </span>
            </div>
          </div>
        </div>

        {/* Task Content */}
        <div className='mb-3 sm:mb-4'>
          <div className='flex items-start gap-2 sm:gap-3 mb-2'>
            <div
              className='w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5'
              style={{ backgroundColor: `${task.repo.languageColor}15` }}>
              <TaskIcon
                className='w-3.5 h-3.5 sm:w-4 sm:h-4'
                style={{ color: task.repo.languageColor }}
              />
            </div>
            <div className='flex-1 min-w-0'>
              <h3 className='font-semibold text-foreground leading-snug group-hover:text-primary transition-colors text-sm sm:text-base line-clamp-2'>
                {task.title}
              </h3>
              <p className='text-xs sm:text-sm text-muted-foreground/80 mt-1 line-clamp-2 leading-relaxed'>
                {task.description}
              </p>
            </div>
          </div>
        </div>

        {/* Labels & Meta */}
        <div className='flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4'>
          <span
            className={cn(
              'px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-md sm:rounded-lg',
              difficultyConfig?.color
            )}>
            {difficultyConfig?.label}
          </span>
          {task.labels.slice(0, 2).map((label, i) => (
            <span
              key={i}
              className='px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md sm:rounded-lg bg-secondary/50 text-muted-foreground'>
              {label}
            </span>
          ))}
          {task.issueCount > 1 && (
            <span className='text-[10px] sm:text-xs text-muted-foreground'>
              +{task.issueCount - 1} more
            </span>
          )}
        </div>

        {/* Footer - Mobile Optimized */}
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 sm:pt-4 border-t border-gray-200/50 dark:border-white/[0.04]'>
          {/* Social Actions */}
          <div className='flex items-center justify-between sm:justify-start gap-4 sm:gap-4'>
            <button
              onClick={() => {
                setHasUpvoted(!hasUpvoted);
                setUpvotes(hasUpvoted ? upvotes - 1 : upvotes + 1);
              }}
              className={cn(
                'flex items-center gap-1 text-sm transition-colors',
                hasUpvoted
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}>
              <ChevronUp
                className={cn('w-4 h-4', hasUpvoted && 'fill-current')}
              />
              <span className='font-medium text-xs sm:text-sm'>{upvotes}</span>
            </button>
            <span className='flex items-center gap-1 text-xs sm:text-sm text-muted-foreground'>
              <MessageSquare className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
              <span>{task.comments}</span>
            </span>
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={cn(
                'p-1 transition-colors',
                isBookmarked
                  ? 'text-yellow-500'
                  : 'text-muted-foreground hover:text-foreground'
              )}>
              <Bookmark
                className={cn(
                  'w-3.5 h-3.5 sm:w-4 sm:h-4',
                  isBookmarked && 'fill-current'
                )}
              />
            </button>
          </div>

          {/* Action Buttons - Full width on mobile */}
          <div className='flex items-center gap-2 w-full sm:w-auto'>
            <a
              href={task.issueUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='flex-1 sm:flex-none px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors text-center'>
              View Issue
            </a>
            <button className='flex-1 sm:flex-none px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center gap-1.5'>
              <span>Contribute</span>
              <ExternalLink className='w-3 h-3' />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Task Card Skeleton
function TaskCardSkeleton() {
  return (
    <div className='rounded-2xl bg-white dark:bg-[#0c0c12] border border-gray-200/70 dark:border-white/[0.06] p-4 sm:p-5 animate-pulse'>
      <div className='flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4'>
        <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gray-100 dark:bg-secondary' />
        <div className='flex-1'>
          <div className='h-3 sm:h-4 bg-gray-100 dark:bg-secondary rounded w-32 sm:w-40 mb-2' />
          <div className='h-2.5 sm:h-3 bg-gray-100 dark:bg-secondary rounded w-20 sm:w-24' />
        </div>
      </div>
      <div className='flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4'>
        <div className='w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gray-100 dark:bg-secondary' />
        <div className='flex-1'>
          <div className='h-4 sm:h-5 bg-gray-100 dark:bg-secondary rounded w-3/4 mb-2' />
          <div className='h-3 sm:h-4 bg-gray-100 dark:bg-secondary rounded w-full' />
        </div>
      </div>
      <div className='flex gap-1.5 sm:gap-2 mb-3 sm:mb-4'>
        <div className='h-5 sm:h-6 bg-gray-100 dark:bg-secondary rounded w-16 sm:w-20' />
        <div className='h-5 sm:h-6 bg-gray-100 dark:bg-secondary rounded w-12 sm:w-16' />
        <div className='h-5 sm:h-6 bg-gray-100 dark:bg-secondary rounded w-10 sm:w-14' />
      </div>
      <div className='pt-3 sm:pt-4 border-t border-gray-200/50 dark:border-white/[0.04]'>
        <div className='flex flex-col sm:flex-row gap-3 sm:justify-between'>
          <div className='flex gap-4'>
            <div className='h-5 bg-gray-100 dark:bg-secondary rounded w-10 sm:w-12' />
            <div className='h-5 bg-gray-100 dark:bg-secondary rounded w-8 sm:w-10' />
          </div>
          <div className='flex gap-2'>
            <div className='h-8 sm:h-7 bg-gray-100 dark:bg-secondary rounded flex-1 sm:flex-none sm:w-20' />
            <div className='h-8 sm:h-7 bg-gray-100 dark:bg-secondary rounded flex-1 sm:flex-none sm:w-24' />
          </div>
        </div>
      </div>
    </div>
  );
}

// Filter Chip Component
function FilterChip({
  label,
  isActive,
  onClick,
  icon: Icon,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all',
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
      )}>
      {Icon && <Icon className='w-3.5 h-3.5' />}
      {label}
    </button>
  );
}

// Mobile Filter Sheet
function MobileFilterSheet({
  isOpen,
  onClose,
  filters,
  setFilters,
}: {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    taskTypes: string[];
    difficulties: string[];
    languages: string[];
    commitments: string[];
    goodFirstIssue: boolean;
  };
  setFilters: React.Dispatch<React.SetStateAction<typeof filters>>;
}) {
  const toggleFilter = (category: keyof typeof filters, value: string) => {
    if (category === 'goodFirstIssue') {
      setFilters((prev) => ({ ...prev, goodFirstIssue: !prev.goodFirstIssue }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [category]: prev[category].includes(value)
          ? prev[category].filter((v) => v !== value)
          : [...prev[category], value],
      }));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className='fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden'
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className='fixed bottom-0 left-0 right-0 bg-[#0A0A0F] border-t border-white/10 rounded-t-3xl z-50 md:hidden max-h-[80vh] overflow-y-auto'>
            {/* Handle */}
            <div className='flex justify-center pt-3 pb-2'>
              <div className='w-10 h-1 rounded-full bg-white/20' />
            </div>

            {/* Header */}
            <div className='flex items-center justify-between px-5 pb-4 border-b border-white/5'>
              <h3 className='text-lg font-semibold text-foreground'>Filters</h3>
              <button
                onClick={onClose}
                className='p-2 rounded-lg hover:bg-secondary/50'>
                <X className='w-5 h-5 text-muted-foreground' />
              </button>
            </div>

            {/* Filter Content */}
            <div className='p-5 space-y-6'>
              {/* Task Type */}
              <div>
                <h4 className='text-sm font-medium text-muted-foreground mb-3'>
                  Task Type
                </h4>
                <div className='flex flex-wrap gap-2'>
                  {taskTypes.map((type) => (
                    <FilterChip
                      key={type.id}
                      label={type.label}
                      icon={type.icon}
                      isActive={filters.taskTypes.includes(type.id)}
                      onClick={() => toggleFilter('taskTypes', type.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <h4 className='text-sm font-medium text-muted-foreground mb-3'>
                  Difficulty
                </h4>
                <div className='flex flex-wrap gap-2'>
                  {difficulties.map((diff) => (
                    <FilterChip
                      key={diff.id}
                      label={diff.label}
                      isActive={filters.difficulties.includes(diff.id)}
                      onClick={() => toggleFilter('difficulties', diff.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <h4 className='text-sm font-medium text-muted-foreground mb-3'>
                  Language
                </h4>
                <div className='flex flex-wrap gap-2'>
                  {languages.map((lang) => (
                    <FilterChip
                      key={lang}
                      label={lang}
                      isActive={filters.languages.includes(lang)}
                      onClick={() => toggleFilter('languages', lang)}
                    />
                  ))}
                </div>
              </div>

              {/* Commitment */}
              <div>
                <h4 className='text-sm font-medium text-muted-foreground mb-3'>
                  Commitment
                </h4>
                <div className='flex flex-wrap gap-2'>
                  {commitments.map((com) => (
                    <FilterChip
                      key={com.id}
                      label={com.label}
                      icon={com.icon}
                      isActive={filters.commitments.includes(com.id)}
                      onClick={() => toggleFilter('commitments', com.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Good First Issue Toggle */}
              <div className='flex items-center justify-between py-3 border-t border-white/5'>
                <span className='text-sm font-medium text-foreground'>
                  Good First Issue Only
                </span>
                <button
                  onClick={() => toggleFilter('goodFirstIssue', '')}
                  className={cn(
                    'w-11 h-6 rounded-full transition-colors relative',
                    filters.goodFirstIssue ? 'bg-primary' : 'bg-secondary'
                  )}>
                  <div
                    className={cn(
                      'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
                      filters.goodFirstIssue ? 'translate-x-6' : 'translate-x-1'
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Apply Button */}
            <div className='p-5 pt-0'>
              <button
                onClick={onClose}
                className='w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium'>
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Main Page Component
export default function OpenTasksPage() {
  const { data: session, status } = useSession();
  const isSignedIn = !!session?.user;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [showSignInGate, setShowSignInGate] = useState(false);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const [filters, setFilters] = useState({
    taskTypes: [] as string[],
    difficulties: [] as string[],
    languages: [] as string[],
    commitments: [] as string[],
    goodFirstIssue: false,
  });

  const TASKS_PER_PAGE = 10;
  const SIGN_IN_GATE_THRESHOLD = 25;

  // Initial load
  useEffect(() => {
    const loadInitialTasks = async () => {
      setIsLoading(true);
      setError(null);
      try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        const initialTasks = generateMockTasks(TASKS_PER_PAGE, 0);
        setTasks(initialTasks);
      } catch {
        setError('Failed to load tasks. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialTasks();
  }, []);

  // Infinite scroll
  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;

    if (!isSignedIn && tasks.length >= SIGN_IN_GATE_THRESHOLD) {
      setShowSignInGate(true);
      setHasMore(false);
      return;
    }

    setIsLoadingMore(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      const newTasks = generateMockTasks(TASKS_PER_PAGE, tasks.length);
      setTasks((prev) => [...prev, ...newTasks]);

      if (tasks.length + TASKS_PER_PAGE >= 50) {
        setHasMore(false);
      }
    } catch {
      setError('Failed to load more tasks.');
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, tasks.length, isSignedIn]);

  // Intersection observer
  useEffect(() => {
    const sentinel = document.getElementById('tasks-scroll-sentinel');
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

  const activeFilterCount =
    filters.taskTypes.length +
    filters.difficulties.length +
    filters.languages.length +
    filters.commitments.length +
    (filters.goodFirstIssue ? 1 : 0);

  const toggleDesktopFilter = (
    category: keyof typeof filters,
    value: string
  ) => {
    if (category === 'goodFirstIssue') {
      setFilters((prev) => ({ ...prev, goodFirstIssue: !prev.goodFirstIssue }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [category]: prev[category].includes(value)
          ? prev[category].filter((v) => v !== value)
          : [...prev[category], value],
      }));
    }
  };

  return (
    <div className='min-h-screen bg-background relative pb-20'>
      {/* Mobile Filter Sheet */}
      <MobileFilterSheet
        isOpen={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        filters={filters}
        setFilters={setFilters}
      />

      {/* Main Content */}
      <main className='max-w-7xl mx-auto px-4 md:px-6 pb-32 pt-6'>
        {/* Mobile Filter Button */}
        <div className='md:hidden flex justify-end mb-4'>
          <button
            onClick={() => setFilterSheetOpen(true)}
            className='relative p-2 rounded-xl bg-secondary/30 border border-white/5'>
            <Filter className='w-5 h-5 text-muted-foreground' />
            {activeFilterCount > 0 && (
              <span className='absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center'>
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='py-8 md:py-12 border-b border-white/5'>
          <h1 className='text-2xl md:text-4xl font-bold text-foreground mb-2'>
            Open Tasks
          </h1>
          <p className='text-muted-foreground text-base md:text-lg max-w-2xl'>
            Find projects looking for contributors, fixes, and collaboration.
          </p>
        </motion.section>

        {/* Desktop Filter Bar */}
        <div className='hidden md:block py-6 border-b border-white/5'>
          <div className='flex flex-wrap items-center gap-3'>
            {/* Task Types */}
            <div className='flex items-center gap-2'>
              <span className='text-xs text-muted-foreground uppercase tracking-wider mr-1'>
                Type:
              </span>
              {taskTypes.map((type) => (
                <FilterChip
                  key={type.id}
                  label={type.label}
                  icon={type.icon}
                  isActive={filters.taskTypes.includes(type.id)}
                  onClick={() => toggleDesktopFilter('taskTypes', type.id)}
                />
              ))}
            </div>

            <div className='w-px h-6 bg-white/10' />

            {/* Difficulty */}
            <div className='flex items-center gap-2'>
              <span className='text-xs text-muted-foreground uppercase tracking-wider mr-1'>
                Level:
              </span>
              {difficulties.map((diff) => (
                <FilterChip
                  key={diff.id}
                  label={diff.label}
                  isActive={filters.difficulties.includes(diff.id)}
                  onClick={() => toggleDesktopFilter('difficulties', diff.id)}
                />
              ))}
            </div>

            <div className='w-px h-6 bg-white/10' />

            {/* Good First Issue Toggle */}
            <button
              onClick={() => toggleDesktopFilter('goodFirstIssue', '')}
              className={cn(
                'inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium transition-all',
                filters.goodFirstIssue
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50'
              )}>
              <CheckCircle2 className='w-3.5 h-3.5' />
              Good First Issue
            </button>
          </div>

          {/* Second Row - Languages */}
          <div className='flex flex-wrap items-center gap-2 mt-4'>
            <span className='text-xs text-muted-foreground uppercase tracking-wider mr-1'>
              Language:
            </span>
            {languages.slice(0, 6).map((lang) => (
              <FilterChip
                key={lang}
                label={lang}
                isActive={filters.languages.includes(lang)}
                onClick={() => toggleDesktopFilter('languages', lang)}
              />
            ))}
            {activeFilterCount > 0 && (
              <button
                onClick={() =>
                  setFilters({
                    taskTypes: [],
                    difficulties: [],
                    languages: [],
                    commitments: [],
                    goodFirstIssue: false,
                  })
                }
                className='text-xs text-muted-foreground hover:text-foreground ml-2'>
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Feed Header */}
        <div className='py-6 flex items-center justify-between'>
          <h2 className='text-sm font-medium text-muted-foreground uppercase tracking-wider'>
            {tasks.length > 0 ? `${tasks.length} Open Tasks` : 'Open Tasks'}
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

        {/* Task Feed - Responsive Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6'>
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <TaskCardSkeleton key={i} />
            ))
          ) : tasks.length === 0 ? (
            <div className='col-span-full py-20 text-center'>
              <ListTodo className='w-12 h-12 text-muted-foreground/30 mx-auto mb-4' />
              <h3 className='text-lg font-medium text-foreground mb-2'>
                No open tasks found
              </h3>
              <p className='text-muted-foreground text-sm'>
                Try adjusting your filters or check back later.
              </p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))
          )}
        </div>

        {/* Loading More */}
        {isLoadingMore && (
          <div className='py-8 flex items-center justify-center gap-2 text-muted-foreground'>
            <Loader2 className='w-5 h-5 animate-spin' />
            <span className='text-sm'>Loading more tasks…</span>
          </div>
        )}

        {/* Sign-in Gate */}
        <AnimatePresence>
          {showSignInGate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className='mt-8 p-6 md:p-8 bg-[#0A0A0F] border border-white/10 rounded-2xl text-center'>
              <div className='w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center'>
                <Github className='w-8 h-8 text-primary' />
              </div>
              <h3 className='text-xl font-bold text-foreground mb-2'>
                Sign in to see personalized task recommendations
              </h3>
              <p className='text-muted-foreground mb-6 max-w-sm mx-auto text-sm md:text-base'>
                Get tasks matched to your skills, save favorites, and track your
                contributions.
              </p>
              <div className='flex flex-col sm:flex-row items-center justify-center gap-3'>
                <Link
                  href='/auth/signin'
                  className='w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2'>
                  <Github className='w-5 h-5' />
                  Sign In with GitHub
                </Link>
                <button
                  onClick={() => {
                    setShowSignInGate(false);
                    setHasMore(true);
                  }}
                  className='w-full sm:w-auto px-6 py-3 rounded-xl bg-secondary text-foreground font-medium hover:bg-secondary/80 transition-colors border border-border'>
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

        {/* Scroll Sentinel */}
        <div id='tasks-scroll-sentinel' className='h-4' />
      </main>

      {/* Hover Dock */}
      <HoverDock items={dockItems} />
    </div>
  );
}
