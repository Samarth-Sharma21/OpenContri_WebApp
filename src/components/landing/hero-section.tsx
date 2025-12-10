'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSession } from 'next-auth/react';
import {
  Github,
  ArrowRight,
  Sparkles,
  Code2,
  GitBranch,
  Users,
} from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  const { data: session, status } = useSession();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  // 3D card transforms
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [15, 0]);
  const cardY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <section
      ref={containerRef}
      className='relative min-h-[100vh] md:min-h-[105vh] flex flex-col items-center pt-24 md:pt-28 overflow-hidden'>
      {/* Background Effects */}
      <div className='absolute inset-0 pointer-events-none'>
        {/* Radial gradient */}
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-40'>
          <div className='absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-3xl' />
        </div>

        {/* Grid */}
        <div className='absolute inset-0 opacity-[0.02]'>
          <svg className='w-full h-full'>
            <defs>
              <pattern
                id='hero-grid'
                width='48'
                height='48'
                patternUnits='userSpaceOnUse'>
                <path
                  d='M 48 0 L 0 0 0 48'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='0.5'
                />
              </pattern>
            </defs>
            <rect width='100%' height='100%' fill='url(#hero-grid)' />
          </svg>
        </div>

        {/* Floating orbs */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className='absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl'
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className='absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-blue-400/10 blur-3xl'
        />
      </div>

      {/* Hero Content */}
      <motion.div
        style={{ y, opacity, scale }}
        className='relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto'>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass glass-border mb-8'>
          <Sparkles className='w-4 h-4 text-primary' />
          <span className='text-sm font-medium text-muted-foreground'>
            Now in public beta
          </span>
          <ArrowRight className='w-4 h-4 text-muted-foreground' />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6'>
          <span className='text-foreground'>Share what you </span>
          <span className='text-gradient'>build</span>
          <br />
          <span className='text-muted-foreground'>not just code</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className='text-lg md:text-xl text-muted-foreground max-w-2xl mb-10'>
          The developer-first social platform for sharing projects, repos, and
          work-in-progress. Get real feedback. Discover what others are
          building.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className='flex flex-col sm:flex-row items-center gap-4'>
          {/* Only show sign in if not authenticated */}
          {status !== 'loading' && !session && (
            <Link href='/api/auth/signin'>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className='group relative flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base overflow-hidden'>
                {/* Glow effect */}
                <div className='absolute inset-0 bg-gradient-to-r from-primary via-blue-400 to-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300' />
                <Github className='w-5 h-5' />
                <span>Sign in with GitHub</span>
                <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
              </motion.button>
            </Link>
          )}

          <Link href='/discover'>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className='flex items-center gap-2 px-6 py-4 rounded-xl text-foreground font-medium hover:bg-secondary/50 transition-colors'>
              Explore projects
              <ArrowRight className='w-4 h-4' />
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className='flex items-center gap-8 md:gap-12 mt-12 text-sm text-muted-foreground'>
          <div className='flex items-center gap-2'>
            <Users className='w-4 h-4 text-primary' />
            <span>1,200+ developers</span>
          </div>
          <div className='flex items-center gap-2'>
            <GitBranch className='w-4 h-4 text-primary' />
            <span>3,400+ repos shared</span>
          </div>
          <div className='flex items-center gap-2 hidden sm:flex'>
            <Code2 className='w-4 h-4 text-primary' />
            <span>100% open source</span>
          </div>
        </motion.div>
      </motion.div>

      {/* 3D App Preview Card */}
      <motion.div
        style={{
          rotateX,
          y: cardY,
          scale: cardScale,
          transformPerspective: 1200,
          transformStyle: 'preserve-3d',
        }}
        className='relative z-10 w-full max-w-5xl mx-auto px-4 mt-16 md:mt-24'>
        <div className='relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/10'>
          {/* Browser chrome */}
          <div className='flex items-center gap-3 px-4 py-3 bg-card/80 backdrop-blur-sm border-b border-border'>
            <div className='flex items-center gap-1.5'>
              <div className='w-3 h-3 rounded-full bg-red-500/80' />
              <div className='w-3 h-3 rounded-full bg-yellow-500/80' />
              <div className='w-3 h-3 rounded-full bg-green-500/80' />
            </div>
            <div className='flex-1 flex justify-center'>
              <div className='px-4 py-1.5 rounded-lg bg-secondary/50 text-xs text-muted-foreground font-mono'>
                opencontri.dev/discover
              </div>
            </div>
          </div>

          {/* App mockup content */}
          <div className='relative aspect-[16/10] bg-gradient-to-br from-background via-card to-background'>
            {/* Simulated feed */}
            <div className='absolute inset-0 p-6'>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-4 h-full'>
                {/* Repo cards mockup */}
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className='rounded-xl bg-card/50 border border-border/50 p-4 flex flex-col'>
                    <div className='flex items-center gap-3 mb-3'>
                      <div className='w-8 h-8 rounded-lg bg-primary/10' />
                      <div className='flex-1'>
                        <div className='h-3 w-24 rounded bg-foreground/10 mb-1.5' />
                        <div className='h-2 w-16 rounded bg-muted-foreground/10' />
                      </div>
                    </div>
                    <div className='flex-1 space-y-2'>
                      <div className='h-2 w-full rounded bg-foreground/5' />
                      <div className='h-2 w-4/5 rounded bg-foreground/5' />
                      <div className='h-2 w-3/5 rounded bg-foreground/5' />
                    </div>
                    <div className='flex items-center gap-4 mt-4 pt-3 border-t border-border/30'>
                      <div className='h-2 w-12 rounded bg-primary/20' />
                      <div className='h-2 w-8 rounded bg-muted-foreground/10' />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Overlay gradient */}
            <div className='absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none' />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
