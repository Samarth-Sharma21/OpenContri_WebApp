'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Share2,
  MessageSquare,
  TrendingUp,
  Zap,
  Shield,
  Globe,
} from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
}

const features: Feature[] = [
  {
    title: 'Share Your Work',
    description:
      "Post your repos, side projects, and work-in-progress with context. Let others see what you're building.",
    icon: <Share2 className='w-6 h-6' />,
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'Get Real Feedback',
    description:
      'Connect with developers who understand your stack. Get meaningful code reviews and suggestions.',
    icon: <MessageSquare className='w-6 h-6' />,
    gradient: 'from-violet-500/20 to-purple-500/20',
  },
  {
    title: 'Discover Projects',
    description:
      'Find interesting projects, trending repos, and developers working on similar problems.',
    icon: <TrendingUp className='w-6 h-6' />,
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    title: 'Lightning Fast',
    description:
      'Built with performance in mind. Instant feed updates, optimistic UI, and edge caching.',
    icon: <Zap className='w-6 h-6' />,
    gradient: 'from-amber-500/20 to-orange-500/20',
  },
  {
    title: 'Privacy First',
    description:
      'Your data stays yours. We only access public repo information you explicitly share.',
    icon: <Shield className='w-6 h-6' />,
    gradient: 'from-rose-500/20 to-pink-500/20',
  },
  {
    title: 'Open Source',
    description:
      "Built in public, for the public. Contribute, fork, or self-host. It's your platform.",
    icon: <Globe className='w-6 h-6' />,
    gradient: 'from-indigo-500/20 to-blue-500/20',
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className='group relative'>
      <div className='relative h-full glass-card rounded-2xl p-6 md:p-8 overflow-hidden hover-lift'>
        {/* Background gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        />

        {/* Content */}
        <div className='relative z-10'>
          {/* Icon */}
          <div className='inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-5 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300'>
            {feature.icon}
          </div>

          {/* Title */}
          <h3 className='text-xl font-semibold text-foreground mb-3'>
            {feature.title}
          </h3>

          {/* Description */}
          <p className='text-muted-foreground leading-relaxed'>
            {feature.description}
          </p>
        </div>

        {/* Corner accent */}
        <div className='absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full' />
      </div>
    </motion.div>
  );
}

export function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      id='features'
      ref={containerRef}
      className='relative py-16 md:py-20'>
      {/* Background */}
      <div className='absolute inset-0'>
        <div className='absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent' />
        {/* Grid pattern */}
        <div className='absolute inset-0 opacity-[0.02]'>
          <svg className='w-full h-full'>
            <defs>
              <pattern
                id='features-grid'
                width='60'
                height='60'
                patternUnits='userSpaceOnUse'>
                <path
                  d='M 60 0 L 0 0 0 60'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='0.5'
                />
              </pattern>
            </defs>
            <rect width='100%' height='100%' fill='url(#features-grid)' />
          </svg>
        </div>
      </div>

      <div className='relative max-w-7xl mx-auto px-4 md:px-8'>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='text-center mb-10'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className='inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4'>
            Features
          </motion.span>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4'>
            Everything you need to
            <br />
            <span className='text-gradient'>share and discover</span>
          </h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Built by developers, for developers. Every feature is designed to
            help you share your work and connect with the community.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
