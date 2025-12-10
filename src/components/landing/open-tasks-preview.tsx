'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitPullRequest, ExternalLink, Clock } from 'lucide-react';
import Link from 'next/link';

interface OpenTask {
  id: string;
  title: string;
  repo: string;
  owner: string;
  labels: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  timePosted: string;
}

const openTasks: OpenTask[] = [
  {
    id: '1',
    title: 'Add dark mode support to dashboard',
    repo: 'analytics-platform',
    owner: 'opencontri',
    labels: ['enhancement', 'good first issue'],
    difficulty: 'beginner',
    timePosted: '2h ago',
  },
  {
    id: '2',
    title: 'Implement WebSocket reconnection logic',
    repo: 'realtime-api',
    owner: 'cloudtech',
    labels: ['bug', 'priority: high'],
    difficulty: 'intermediate',
    timePosted: '4h ago',
  },
  {
    id: '3',
    title: 'Optimize image loading with lazy hydration',
    repo: 'next-gallery',
    owner: 'devstudio',
    labels: ['performance', 'help wanted'],
    difficulty: 'advanced',
    timePosted: '6h ago',
  },
  {
    id: '4',
    title: 'Add TypeScript types for API responses',
    repo: 'rest-client',
    owner: 'apitools',
    labels: ['typescript', 'documentation'],
    difficulty: 'beginner',
    timePosted: '8h ago',
  },
  {
    id: '5',
    title: 'Create unit tests for auth module',
    repo: 'auth-service',
    owner: 'securestack',
    labels: ['testing', 'good first issue'],
    difficulty: 'intermediate',
    timePosted: '12h ago',
  },
  {
    id: '6',
    title: 'Implement rate limiting middleware',
    repo: 'express-toolkit',
    owner: 'nodedev',
    labels: ['security', 'enhancement'],
    difficulty: 'intermediate',
    timePosted: '1d ago',
  },
];

const difficultyColors = {
  beginner: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  intermediate: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  advanced: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
};

const labelColors = [
  'bg-blue-500/10 text-blue-400',
  'bg-violet-500/10 text-violet-400',
  'bg-pink-500/10 text-pink-400',
  'bg-teal-500/10 text-teal-400',
];

function TaskCard({ task, index }: { task: OpenTask; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className='group'>
      <div className='h-full glass-card rounded-xl p-5 hover-lift transition-all duration-300 group-hover:border-primary/30'>
        {/* Header */}
        <div className='flex items-start justify-between gap-3 mb-3'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
              <GitPullRequest className='w-4 h-4 text-primary' />
            </div>
            <div className='min-w-0'>
              <p className='text-xs text-muted-foreground'>
                {task.owner}/{task.repo}
              </p>
            </div>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
              difficultyColors[task.difficulty]
            }`}>
            {task.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className='font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors'>
          {task.title}
        </h3>

        {/* Labels */}
        <div className='flex flex-wrap gap-1.5 mb-4'>
          {task.labels.map((label, i) => (
            <span
              key={label}
              className={`px-2 py-0.5 rounded-full text-xs ${
                labelColors[i % labelColors.length]
              }`}>
              {label}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className='flex items-center justify-between pt-3 border-t border-border/50'>
          <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
            <Clock className='w-3.5 h-3.5' />
            {task.timePosted}
          </div>
          <motion.div
            whileHover={{ x: 4 }}
            className='text-primary opacity-0 group-hover:opacity-100 transition-opacity'>
            <ExternalLink className='w-4 h-4' />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function OpenTasksPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className='relative py-16 md:py-20'>
      {/* Background */}
      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12'>
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
              className='inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4'>
              Open Tasks
            </motion.span>
            <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-3'>
              Ready to contribute?
            </h2>
            <p className='text-lg text-muted-foreground max-w-xl'>
              Jump into open issues and tasks from projects looking for help
            </p>
          </div>
          <Link href='/tasks'>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className='flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary/50 hover:bg-secondary text-foreground font-medium text-sm transition-colors'>
              View all tasks
              <ExternalLink className='w-4 h-4' />
            </motion.button>
          </Link>
        </motion.div>

        {/* Tasks grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6'>
          {openTasks.map((task, index) => (
            <TaskCard key={task.id} task={task} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
