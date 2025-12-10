'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, ArrowLeft, Loader2, Sparkles, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CanvasRevealEffect } from '@/components/ui/canvas-reveal-effect';

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGitHubSignUp = () => {
    setIsLoading(true);
    // TODO: Implement GitHub OAuth
    console.log('GitHub OAuth - Coming soon');
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className='flex w-full flex-col min-h-screen bg-background relative overflow-hidden'>
      {/* Canvas Background - Different color scheme for signup */}
      <div className='absolute inset-0 z-0'>
        <div className='absolute inset-0'>
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName='bg-background'
            colors={[
              [0, 255, 148], // Green accent
              [0, 240, 255], // Cyan
            ]}
            dotSize={5}
            reverse={false}
          />
        </div>

        {/* Gradient overlays */}
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(5,5,8,0.8)_0%,_transparent_100%)] dark:bg-[radial-gradient(circle_at_center,_rgba(5,5,8,0.8)_0%,_transparent_100%)]' />
        <div className='absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-background to-transparent' />
        <div className='absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background to-transparent' />
      </div>

      {/* Content */}
      <div className='relative z-10 flex flex-col flex-1'>
        {/* Back button */}
        <div className='p-6'>
          <Link
            href='/'
            className='inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm'>
            <ArrowLeft className='w-4 h-4' />
            Back to home
          </Link>
        </div>

        {/* Main content */}
        <div className='flex-1 flex items-center justify-center px-4'>
          <div className='w-full max-w-md'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className='space-y-8 text-center'>
              {/* Logo */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className='flex justify-center'>
                <div className='w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center'>
                  <Sparkles className='w-8 h-8 text-emerald-400' />
                </div>
              </motion.div>

              {/* Header */}
              <div className='space-y-2'>
                <h1 className='text-4xl md:text-5xl font-bold text-foreground tracking-tight'>
                  Join OpenContri
                </h1>
                <p className='text-lg text-muted-foreground'>
                  Create your account and start sharing what you build
                </p>
              </div>

              {/* GitHub Sign Up Button */}
              <div className='space-y-4'>
                <motion.button
                  onClick={handleGitHubSignUp}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    'w-full flex items-center justify-center gap-3 py-5 px-8 rounded-2xl',
                    'bg-primary text-primary-foreground font-semibold text-lg',
                    'border border-primary/20 glow-md',
                    'hover:bg-primary/90 transition-all duration-200',
                    isLoading && 'opacity-70 cursor-not-allowed'
                  )}>
                  {isLoading ? (
                    <Loader2 className='w-6 h-6 animate-spin' />
                  ) : (
                    <Github className='w-6 h-6' />
                  )}
                  Sign up with GitHub
                </motion.button>

                <p className='text-xs text-muted-foreground'>
                  Import your repos instantly with GitHub
                </p>
              </div>

              {/* Benefits */}
              <div className='grid grid-cols-3 gap-4 pt-4'>
                {[
                  { label: 'Free forever', icon: '✨' },
                  { label: 'Open source', icon: '🔓' },
                  { label: 'Dev-first', icon: '💻' },
                ].map((benefit) => (
                  <div
                    key={benefit.label}
                    className='p-3 rounded-xl bg-card/30 border border-border/50 text-center'>
                    <div className='text-2xl mb-1'>{benefit.icon}</div>
                    <div className='text-xs text-muted-foreground'>
                      {benefit.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Secure info */}
              <div className='p-4 rounded-xl bg-card/50 border border-border backdrop-blur-sm'>
                <div className='flex items-start gap-3 text-left'>
                  <Shield className='w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0' />
                  <div className='text-xs text-muted-foreground'>
                    <p className='font-medium text-foreground mb-1'>
                      Secure authentication
                    </p>
                    <p>
                      We use industry-standard OAuth and never store your
                      credentials. Your data stays yours.
                    </p>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <p className='text-xs text-muted-foreground'>
                By signing up, you agree to our{' '}
                <Link href='/terms' className='text-primary hover:underline'>
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href='/privacy' className='text-primary hover:underline'>
                  Privacy Policy
                </Link>
              </p>

              {/* Sign in link */}
              <p className='text-sm text-muted-foreground'>
                Already have an account?{' '}
                <Link
                  href='/auth/signin'
                  className='text-primary hover:underline font-medium'>
                  Sign in
                </Link>
              </p>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <div className='p-6 text-center'>
          <p className='text-xs text-muted-foreground'>
            OpenContri never stores your credentials. Powered by secure OAuth.
          </p>
        </div>
      </div>
    </div>
  );
}
