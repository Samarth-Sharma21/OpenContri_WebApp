'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Dock, DockIcon, DockItem, DockLabel } from '@/components/ui/dock';

interface DockNavItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

interface HoverDockProps {
  items: DockNavItem[];
  className?: string;
}

export function HoverDock({ items, className }: HoverDockProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      {/* Hover trigger zone at bottom of screen */}
      <div
        className={cn('fixed bottom-0 left-0 right-0 h-16 z-40', className)}
        onMouseEnter={() => setIsVisible(true)}
      />

      {/* Minimalist rounded pill indicator - morphs into dock */}
      <motion.div
        className='fixed bottom-4 left-1/2 -translate-x-1/2 z-50 cursor-pointer'
        onMouseEnter={() => setIsVisible(true)}
        animate={{
          opacity: isVisible ? 0 : 1,
          scale: isVisible ? 0.8 : 1,
          y: isVisible ? 20 : 0,
        }}
        transition={{
          duration: 0.5,
          ease: [0.32, 0.72, 0, 1],
        }}>
        <div className='relative'>
          {/* Glow effect */}
          <div className='absolute inset-0 rounded-full dark:bg-white/10 bg-black/5 blur-md' />
          {/* Pill bar */}
          <div
            className='relative w-32 sm:w-40 h-1.5 rounded-full dark:bg-gradient-to-r dark:from-white/10 dark:via-white/30 dark:to-white/10 bg-gradient-to-r from-gray-400/30 via-gray-500/50 to-gray-400/30 backdrop-blur-sm'
            style={{
              boxShadow:
                '0 0 20px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          />
        </div>
      </motion.div>

      {/* Dock - appears from the pill */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{
              y: 60,
              opacity: 0,
              scale: 0.5,
              filter: 'blur(10px)',
            }}
            animate={{
              y: 0,
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
            }}
            exit={{
              y: 60,
              opacity: 0,
              scale: 0.5,
              filter: 'blur(10px)',
            }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 30,
              mass: 0.8,
              opacity: { duration: 0.25, ease: 'easeOut' },
              filter: { duration: 0.3 },
            }}
            className='fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-full px-2 sm:px-4'
            onMouseLeave={() => setIsVisible(false)}>
            <Dock className='items-end pb-2 sm:pb-3'>
              {items.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: idx * 0.03,
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}>
                  <Link href={item.href}>
                    <DockItem className='aspect-square rounded-full dark:bg-[#1a1a24] dark:hover:bg-[#252532] bg-gray-100/80 hover:bg-gray-200/80 backdrop-blur-sm'>
                      <DockLabel>{item.title}</DockLabel>
                      <DockIcon>{item.icon}</DockIcon>
                    </DockItem>
                  </Link>
                </motion.div>
              ))}
            </Dock>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
