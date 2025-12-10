'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { OpenContriLogo } from '@/components/ui/opencontri-logo';
import { InlineSearchBar } from '@/components/ui/inline-search';
import { useScroll } from '@/hooks/use-scroll';
import { Github, Sun, Moon, LogOut, User } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const landingNavItems: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Discover', href: '/discover' },
  { label: 'About', href: '#about' },
];

export function Header() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const scrolled = useScroll(10);

  // Determine if we're on the landing page or an app page
  const isLandingPage = pathname === '/';

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={cn(
        'sticky top-4 z-50 mx-4 md:mx-auto w-auto md:w-full md:max-w-5xl rounded-2xl transition-all duration-300 ease-out',
        // Dark theme styles
        'dark:border dark:border-transparent',
        {
          'dark:bg-background/80 dark:supports-[backdrop-filter]:bg-background/60 dark:border-border/50 dark:backdrop-blur-xl dark:md:max-w-4xl dark:shadow-lg dark:shadow-black/10':
            scrolled && !open,
          'dark:bg-background/60 dark:backdrop-blur-xl dark:border-border/30':
            !scrolled && !open,
          'dark:bg-background/90 dark:backdrop-blur-xl': open,
        },
        // Light theme styles - full glassmorphism effect
        'border border-white/20 shadow-lg',
        {
          'bg-white/70 supports-[backdrop-filter]:bg-white/50 backdrop-blur-xl backdrop-saturate-150 border-gray-200/50 shadow-xl shadow-black/5 md:max-w-4xl':
            scrolled && !open && mounted && theme === 'light',
          'bg-white/50 backdrop-blur-xl backdrop-saturate-150 border-gray-200/30 shadow-lg shadow-black/5':
            !scrolled && !open && mounted && theme === 'light',
          'bg-white/80 backdrop-blur-xl backdrop-saturate-150':
            open && mounted && theme === 'light',
        }
      )}>
      <nav
        className={cn(
          'flex h-16 w-full items-center justify-between gap-4 px-4 md:h-14 md:transition-all md:duration-300 md:ease-out',
          {
            'md:h-12 md:px-3': scrolled,
          }
        )}>
        {/* Logo - Always use wordmark */}
        <Link
          href='/'
          className='flex items-center gap-2 text-foreground flex-shrink-0'>
          <OpenContriLogo variant='full' className='h-5 md:h-[18px]' />
        </Link>

        {/* Search Bar - Only on app pages */}
        {!isLandingPage && (
          <div className='hidden md:flex flex-1 max-w-md mx-4'>
            <InlineSearchBar placeholder='Search repos or username' />
          </div>
        )}

        {/* Desktop Navigation - Only on landing page */}
        {isLandingPage && (
          <div className='hidden items-center gap-1 md:flex flex-1 justify-center'>
            {landingNavItems.map((link) => (
              <Link
                key={link.href}
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'sm' }),
                  pathname === link.href && 'bg-secondary text-foreground'
                )}
                href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* Desktop Right Section */}
        <div className='hidden items-center gap-2 md:flex flex-shrink-0'>
          {/* Theme Toggle */}
          {mounted && (
            <Button
              variant='ghost'
              size='icon'
              onClick={toggleTheme}
              className='h-9 w-9'>
              {theme === 'dark' ? (
                <Sun className='h-4 w-4' />
              ) : (
                <Moon className='h-4 w-4' />
              )}
            </Button>
          )}

          {/* Auth Section */}
          {status === 'loading' ? (
            <div className='h-9 w-9 animate-pulse rounded-full bg-secondary' />
          ) : session?.user ? (
            <div className='flex items-center gap-2'>
              {/* Profile Avatar Only - Circle with border */}
              <Link
                href='/profile'
                className='relative group'
                title={session.user.name || 'Profile'}>
                <div className='w-9 h-9 rounded-full ring-2 ring-border/50 group-hover:ring-primary/50 transition-all overflow-hidden'>
                  {session.user.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name || 'User'}
                      width={36}
                      height={36}
                      className='w-full h-full object-cover'
                    />
                  ) : (
                    <div className='w-full h-full bg-secondary flex items-center justify-center'>
                      <User className='h-4 w-4 text-muted-foreground' />
                    </div>
                  )}
                </div>
              </Link>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => signOut({ callbackUrl: '/' })}
                className='h-9 w-9'
                title='Sign out'>
                <LogOut className='h-4 w-4' />
              </Button>
            </div>
          ) : (
            <>
              {isLandingPage ? (
                <>
                  <Button variant='outline' size='sm' asChild>
                    <Link href='/auth/signin'>Sign In</Link>
                  </Button>
                  <Button size='sm' asChild>
                    <Link href='/auth/signin' className='gap-2'>
                      <Github className='h-4 w-4' />
                      Get Started
                    </Link>
                  </Button>
                </>
              ) : (
                <Button size='sm' asChild>
                  <Link href='/auth/signin' className='gap-2'>
                    <Github className='h-4 w-4' />
                    Sign In
                  </Link>
                </Button>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className='flex items-center gap-2 md:hidden'>
          {mounted && (
            <Button
              variant='ghost'
              size='icon'
              onClick={toggleTheme}
              className='h-10 w-10'>
              {theme === 'dark' ? (
                <Sun className='h-5 w-5' />
              ) : (
                <Moon className='h-5 w-5' />
              )}
            </Button>
          )}
          <Button
            size='icon'
            variant='outline'
            onClick={() => setOpen(!open)}
            className='h-10 w-10'>
            <MenuToggleIcon open={open} className='size-5' duration={300} />
          </Button>
        </div>
      </nav>

      {/* Mobile Menu - Fixed positioning with proper visibility */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={cn(
              'absolute left-0 right-0 top-full mt-2 z-50 flex flex-col overflow-auto rounded-2xl border md:hidden',
              // Dark theme
              'dark:bg-background/95 dark:supports-[backdrop-filter]:bg-background/90 dark:border-border dark:backdrop-blur-xl',
              // Light theme - glassmorphism
              'bg-white/95 supports-[backdrop-filter]:bg-white/90 backdrop-blur-xl backdrop-saturate-150 border-gray-200/50 shadow-xl'
            )}>
            <div className='flex h-full w-full flex-col justify-between gap-y-2 p-4'>
              {/* Mobile Search Bar */}
              {!isLandingPage && (
                <div className='pb-4 border-b border-border'>
                  <InlineSearchBar placeholder='Search repos or username' />
                </div>
              )}

              {/* Navigation Links - Only show on landing page mobile */}
              {isLandingPage && (
                <div className='grid gap-y-1 flex-1'>
                  {landingNavItems.map((link) => (
                    <Link
                      key={link.label}
                      className={cn(
                        buttonVariants({
                          variant: 'ghost',
                          className: 'justify-start h-12 text-base',
                        }),
                        pathname === link.href && 'bg-secondary'
                      )}
                      href={link.href}
                      onClick={() => setOpen(false)}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Spacer for non-landing pages */}
              {!isLandingPage && <div className='flex-1' />}

              <div className='flex flex-col gap-2 border-t border-border pt-4'>
                {session?.user ? (
                  <>
                    <Link
                      href='/profile'
                      className={cn(
                        buttonVariants({ variant: 'outline' }),
                        'w-full justify-start gap-3 h-12'
                      )}
                      onClick={() => setOpen(false)}>
                      {session.user.image ? (
                        <Image
                          src={session.user.image}
                          alt={session.user.name || 'User'}
                          width={24}
                          height={24}
                          className='rounded-full'
                        />
                      ) : (
                        <User className='h-5 w-5' />
                      )}
                      <span>{session.user.name || 'Profile'}</span>
                    </Link>
                    <Button
                      variant='ghost'
                      className='w-full justify-start gap-3 h-12'
                      onClick={() => {
                        setOpen(false);
                        signOut({ callbackUrl: '/' });
                      }}>
                      <LogOut className='h-5 w-5' />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant='outline' className='w-full h-12' asChild>
                      <Link href='/auth/signin' onClick={() => setOpen(false)}>
                        Sign In
                      </Link>
                    </Button>
                    <Button className='w-full h-12 gap-2' asChild>
                      <Link href='/auth/signin' onClick={() => setOpen(false)}>
                        <Github className='h-5 w-5' />
                        Get Started with GitHub
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
