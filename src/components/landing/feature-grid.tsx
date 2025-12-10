'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Code2,
  Compass,
  GitFork,
  MessageSquare,
  Bookmark,
  Users,
} from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  accentColor?: string;
}

const features: Feature[] = [
  {
    icon: <Code2 className='w-6 h-6' />,
    title: 'Share What You Build',
    description:
      'Post your projects with markdown descriptions, live demos, and direct GitHub repo links. Show your work, not just code.',
    accentColor: 'from-cyan-500/20 to-transparent',
  },
  {
    icon: <Compass className='w-6 h-6' />,
    title: 'Discover Projects',
    description:
      'Browse a curated feed of repos, filter by language or stars, and find inspiration from fellow developers.',
    accentColor: 'from-emerald-500/20 to-transparent',
  },
  {
    icon: <GitFork className='w-6 h-6' />,
    title: 'GitHub-First Search',
    description:
      'Search repos by keyword or username. Auto-fetch metadata, preview READMEs, and attach repos to your posts instantly.',
    accentColor: 'from-violet-500/20 to-transparent',
  },
  {
    icon: <MessageSquare className='w-6 h-6' />,
    title: 'Get Real Feedback',
    description:
      'Receive comments from other devs. Ask questions, share knowledge, and iterate on your work with community input.',
    accentColor: 'from-amber-500/20 to-transparent',
  },
  {
    icon: <Bookmark className='w-6 h-6' />,
    title: 'Bookmark & Organize',
    description:
      'Save posts and repos for later. Build your personal library of inspiration and reference projects.',
    accentColor: 'from-rose-500/20 to-transparent',
  },
  {
    icon: <Users className='w-6 h-6' />,
    title: 'Dev Profiles',
    description:
      'Showcase your pinned repos, recent posts, and contributions. Your profile is your dev portfolio.',
    accentColor: 'from-blue-500/20 to-transparent',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export function FeatureGrid() {
  return (
    <section className='relative py-24 px-4 md:px-8'>
      {/* Section header */}
      <div className='text-center max-w-3xl mx-auto mb-16'>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='text-primary font-mono text-sm tracking-wider uppercase mb-4'>
          Features
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className='text-headline text-foreground mb-6'>
          Everything devs need.
          <br />
          <span className='text-muted-foreground'>
            Nothing they don&apos;t.
          </span>
        </motion.h2>
      </div>

      {/* Feature grid */}
      <motion.div
        variants={containerVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: '-100px' }}
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto'>
        {features.map((feature, index) => (
          <FeatureCard key={index} feature={feature} />
        ))}
      </motion.div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <motion.div
      variants={itemVariants}
      className={cn(
        'group relative p-6 rounded-2xl border border-border bg-card/50',
        'hover:border-primary/30 hover:bg-card transition-all duration-300',
        'hover-lift'
      )}>
      {/* Gradient accent */}
      <div
        className={cn(
          'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500',
          `bg-gradient-to-br ${feature.accentColor}`
        )}
      />

      {/* Content */}
      <div className='relative z-10'>
        {/* Icon */}
        <div className='w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary mb-4 group-hover:glow-sm transition-all duration-300'>
          {feature.icon}
        </div>

        {/* Title */}
        <h3 className='text-lg font-semibold text-foreground mb-2'>
          {feature.title}
        </h3>

        {/* Description */}
        <p className='text-muted-foreground text-sm leading-relaxed'>
          {feature.description}
        </p>
      </div>

      {/* Decorative corner */}
      <div className='absolute top-3 right-3 w-2 h-2 rounded-full bg-primary/20 group-hover:bg-primary/50 transition-colors duration-300' />
    </motion.div>
  );
}
