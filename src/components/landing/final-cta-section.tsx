'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { Github, ArrowRight, Rocket, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function FinalCTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const { data: session, status } = useSession();

  return (
    <section
      ref={containerRef}
      className='relative py-16 md:py-24 overflow-hidden'>
      {/* Background effects */}
      <div className='absolute inset-0'>
        {/* Radial gradient */}
        <div className='absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent' />

        {/* Animated orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl'
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-400/10 blur-3xl'
        />
      </div>

      <div className='relative max-w-4xl mx-auto px-4 md:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className='text-center'>
          {/* Pulsing icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='inline-flex items-center justify-center mb-8'>
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className='relative'>
              {/* Glow ring */}
              <div className='absolute inset-0 rounded-2xl bg-primary/30 blur-xl' />
              <div className='relative w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center'>
                <Rocket className='w-10 h-10 text-primary' />
              </div>
            </motion.div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className='text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6'>
            Ready to share
            <br />
            <span className='text-gradient'>what you&apos;re building?</span>
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className='text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10'>
            Join thousands of developers sharing their journey.
            <br className='hidden sm:block' />
            Start building your developer portfolio today.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            {status !== 'loading' && !session ? (
              <Link href='/api/auth/signin'>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className='group relative flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base overflow-hidden'>
                  {/* Shimmer effect */}
                  <motion.div
                    className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12'
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: 'easeInOut',
                    }}
                  />
                  <Github className='w-5 h-5' />
                  <span>Get started with GitHub</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                </motion.button>
              </Link>
            ) : session ? (
              <Link href='/create'>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className='group relative flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base overflow-hidden'>
                  <Sparkles className='w-5 h-5' />
                  <span>Create your first post</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                </motion.button>
              </Link>
            ) : null}

            <Link href='/discover'>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className='flex items-center gap-2 px-6 py-4 rounded-xl text-foreground font-medium hover:bg-secondary/50 transition-colors'>
                Explore first
                <ArrowRight className='w-4 h-4' />
              </motion.button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className='flex items-center justify-center gap-6 mt-12 text-sm text-muted-foreground'>
            <div className='flex items-center gap-2'>
              <div className='w-2 h-2 rounded-full bg-emerald-500' />
              <span>Free forever</span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='w-2 h-2 rounded-full bg-emerald-500' />
              <span>No credit card</span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='w-2 h-2 rounded-full bg-emerald-500' />
              <span>Open source</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
