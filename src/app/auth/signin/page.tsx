'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Github, ArrowLeft, Shield, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CanvasRevealEffect } from '@/components/ui/canvas-reveal-effect';

function SignInContent() {
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/discover';

  // Get error from URL params (from OAuth callback)
  const error = useMemo(() => {
    const errorParam = searchParams.get('error');
    return errorParam ? decodeURIComponent(errorParam) : null;
  }, [searchParams]);

  const handleGitHubSignIn = () => {
    setIsLoading(true);
    // Use NextAuth signIn
    signIn('github', { callbackUrl });
  };

  return (
    <div className='flex w-full flex-col min-h-screen bg-background relative overflow-hidden'>
      {/* Canvas Background */}
      <div className='absolute inset-0 z-0'>
        <div className='absolute inset-0'>
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName='bg-background'
            colors={[
              [0, 240, 255],
              [0, 200, 255],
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
                <div className='w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center glow-lg'>
                  <span className='text-primary font-bold text-2xl'>OC</span>
                </div>
              </motion.div>

              {/* Header */}
              <div className='space-y-2'>
                <h1 className='text-4xl md:text-5xl font-bold text-foreground tracking-tight'>
                  Welcome back
                </h1>
                <p className='text-lg text-muted-foreground'>
                  Sign in to continue to OpenContri
                </p>
              </div>

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className='p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3'>
                  <AlertCircle className='w-5 h-5 text-red-400 shrink-0 mt-0.5' />
                  <p className='text-sm text-red-400 text-left'>{error}</p>
                </motion.div>
              )}

              {/* GitHub Sign In Button */}
              <div className='space-y-6'>
                <motion.button
                  onClick={handleGitHubSignIn}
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
                  Sign in with GitHub
                </motion.button>
              </div>

              {/* Permissions info */}
              <div className='p-4 rounded-xl bg-card/50 border border-border backdrop-blur-sm'>
                <div className='flex items-start gap-3 text-left'>
                  <Shield className='w-5 h-5 text-primary mt-0.5 flex-shrink-0' />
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
                By signing in, you agree to our{' '}
                <Link href='/terms' className='text-primary hover:underline'>
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href='/privacy' className='text-primary hover:underline'>
                  Privacy Policy
                </Link>
              </p>

              {/* Sign up link */}
              <p className='text-sm text-muted-foreground'>
                Don&apos;t have an account?{' '}
                <Link
                  href='/auth/signup'
                  className='text-primary hover:underline font-medium'>
                  Sign up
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

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className='min-h-screen flex items-center justify-center bg-background'>
          <Loader2 className='w-8 h-8 animate-spin text-primary' />
        </div>
      }>
      <SignInContent />
    </Suspense>
  );
}
