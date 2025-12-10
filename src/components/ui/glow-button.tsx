'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Github, Loader2 } from 'lucide-react';

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  loading?: boolean;
  glowIntensity?: 'none' | 'subtle' | 'medium' | 'intense';
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  glowIntensity = 'medium',
  className,
  disabled,
  onClick,
  type = 'button',
}: GlowButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 rounded-xl overflow-hidden group';

  const variants = {
    primary:
      'bg-primary text-primary-foreground hover:bg-primary/90 border border-primary/20',
    secondary:
      'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border',
    ghost:
      'bg-transparent text-foreground hover:bg-secondary/50 border border-transparent hover:border-border',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-8 py-4 text-base',
    lg: 'px-10 py-5 text-lg',
  };

  const glowStyles = {
    none: '',
    subtle: 'glow-sm',
    medium: 'glow-md',
    intense: 'glow-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        variant === 'primary' && glowStyles[glowIntensity],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}>
      {/* Animated gradient overlay for primary variant */}
      {variant === 'primary' && (
        <motion.div
          className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300'
          style={{
            background:
              'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
          }}
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      )}

      {/* Loading spinner */}
      {loading && <Loader2 className='w-4 h-4 animate-spin' />}

      {/* Icon */}
      {!loading && icon && <span className='relative z-10'>{icon}</span>}

      {/* Text */}
      <span className='relative z-10'>{children}</span>
    </motion.button>
  );
}

// Pre-configured GitHub OAuth button
export function GitHubSignInButton({
  className,
  onClick,
  disabled,
  loading,
}: {
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  return (
    <GlowButton
      variant='primary'
      size='lg'
      icon={<Github className='w-5 h-5' />}
      glowIntensity='intense'
      className={cn('font-semibold', className)}
      onClick={onClick}
      disabled={disabled}
      loading={loading}>
      Sign in with GitHub
    </GlowButton>
  );
}
