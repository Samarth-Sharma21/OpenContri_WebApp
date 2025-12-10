'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OpenContriLogo } from './opencontri-logo';

interface LoadingScreenProps {
  onLoadingComplete?: () => void;
  minimumDuration?: number;
}

const SLICE_COUNT = 4;

export function LoadingScreen({
  onLoadingComplete,
  minimumDuration = 2000,
}: LoadingScreenProps) {
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>(
    'loading'
  );

  const handleRevealComplete = useCallback(() => {
    setPhase('done');
    onLoadingComplete?.();
  }, [onLoadingComplete]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('revealing');
    }, minimumDuration);

    return () => clearTimeout(timer);
  }, [minimumDuration]);

  useEffect(() => {
    if (phase === 'revealing') {
      // Wait for all slices to animate out
      const revealTimer = setTimeout(() => {
        handleRevealComplete();
      }, 600 + (SLICE_COUNT - 1) * 100 + 100);
      return () => clearTimeout(revealTimer);
    }
  }, [phase, handleRevealComplete]);

  if (phase === 'done') return null;

  return (
    <div className='fixed inset-0 z-[9999] pointer-events-none'>
      {/* Vertical slices that slide up one by one */}
      {Array.from({ length: SLICE_COUNT }).map((_, index) => {
        const sliceWidth = 100 / SLICE_COUNT;

        return (
          <motion.div
            key={index}
            initial={{ y: 0 }}
            animate={phase === 'revealing' ? { y: '-100vh' } : { y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: [0.76, 0, 0.24, 1],
            }}
            className='absolute top-0 h-full bg-background'
            style={{
              left: `${index * sliceWidth}%`,
              width: `calc(${sliceWidth}% + 1px)`, // +1px to prevent gaps
            }}
          />
        );
      })}

      {/* Center content layer - sits on top of slices */}
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='absolute inset-0 flex items-center justify-center z-10'>
            {/* Ambient background gradients */}
            <div className='absolute inset-0 overflow-hidden pointer-events-none'>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.25, scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className='absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full blur-[120px]'
                style={{ background: 'var(--glow-muted)' }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1 }}
                transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
                className='absolute bottom-1/3 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px]'
                style={{ background: 'rgba(96, 165, 250, 0.2)' }}
              />
            </div>

            {/* Center content - Single wordmark logo */}
            <div className='relative flex flex-col items-center gap-6'>
              {/* Wordmark Logo with glow */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15,
                }}
                className='relative'>
                {/* Subtle glow behind wordmark */}
                <motion.div
                  animate={{
                    opacity: [0.15, 0.3, 0.15],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className='absolute -inset-8 blur-2xl rounded-full'
                  style={{ background: 'var(--glow)' }}
                />

                {/* The wordmark logo - single instance */}
                <OpenContriLogo className='h-7 md:h-9 text-foreground relative z-10' />
              </motion.div>

              {/* Tagline */}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className='text-sm text-muted-foreground'>
                Share what you build
              </motion.span>

              {/* Loading dots */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                className='flex items-center gap-1.5 mt-2'>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [0.9, 1, 0.9],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.12,
                      ease: 'easeInOut',
                    }}
                    className='w-1.5 h-1.5 rounded-full bg-primary/50'
                  />
                ))}
              </motion.div>
            </div>

            {/* Subtle grid pattern */}
            <div className='absolute inset-0 pointer-events-none opacity-[0.02]'>
              <svg className='w-full h-full'>
                <defs>
                  <pattern
                    id='loading-grid'
                    width='50'
                    height='50'
                    patternUnits='userSpaceOnUse'>
                    <path
                      d='M 50 0 L 0 0 0 50'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='0.5'
                    />
                  </pattern>
                </defs>
                <rect width='100%' height='100%' fill='url(#loading-grid)' />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
