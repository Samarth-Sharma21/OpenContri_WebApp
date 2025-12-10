'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  TrendingUp,
  SlidersHorizontal,
  Code2,
  History,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SearchSuggestion {
  id: string;
  label: string;
  type: 'trending' | 'recent' | 'suggestion';
  href: string;
}

interface Shortcut {
  label: string;
  icon: React.ReactNode;
  action: 'link' | 'trending' | 'filter' | 'languages' | 'recent';
  href?: string;
}

// Programming languages for filter
const languages = [
  'TypeScript',
  'JavaScript',
  'Python',
  'Rust',
  'Go',
  'Java',
  'C++',
  'Swift',
];

// Relevant shortcuts for a code discovery platform
const defaultShortcuts: Shortcut[] = [
  {
    label: 'Trending',
    icon: <TrendingUp className='w-4 h-4' />,
    action: 'trending',
  },
  {
    label: 'Filter',
    icon: <SlidersHorizontal className='w-4 h-4' />,
    action: 'filter',
  },
  {
    label: 'Languages',
    icon: <Code2 className='w-4 h-4' />,
    action: 'languages',
  },
  {
    label: 'Recent',
    icon: <History className='w-4 h-4' />,
    action: 'recent',
  },
];

const defaultSuggestions: SearchSuggestion[] = [
  { id: '1', label: 'React', type: 'trending', href: '/discover?q=react' },
  { id: '2', label: 'Next.js', type: 'trending', href: '/discover?q=next.js' },
  {
    id: '3',
    label: 'TypeScript',
    type: 'suggestion',
    href: '/discover?q=typescript',
  },
  {
    id: '4',
    label: 'Tailwind CSS',
    type: 'suggestion',
    href: '/discover?q=tailwind',
  },
  { id: '5', label: 'AI/ML', type: 'trending', href: '/discover?q=ai+ml' },
];

// Shortcut button component
interface ShortcutButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  onHover: () => void;
  onLeave: () => void;
  isActive?: boolean;
}

const ShortcutButton = ({
  icon,
  label,
  onClick,
  onHover,
  onLeave,
  isActive,
}: ShortcutButtonProps) => (
  <motion.button
    type='button'
    onClick={onClick}
    onMouseEnter={onHover}
    onMouseLeave={onLeave}
    title={label}
    className={cn(
      'size-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200',
      // Dark theme
      'dark:bg-[#18181b] dark:hover:bg-[#27272a]',
      // Light theme
      'bg-white/80 hover:bg-white border border-gray-200/50 shadow-sm',
      isActive && 'dark:bg-primary/20 bg-primary/10'
    )}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}>
    <div
      className={cn(
        'transition-colors duration-200',
        isActive
          ? 'text-primary'
          : 'text-muted-foreground hover:text-foreground'
      )}>
      {icon}
    </div>
  </motion.button>
);

interface InlineSearchBarProps {
  placeholder?: string;
  className?: string;
  maxWidth?: string;
  shortcuts?: Shortcut[];
}

export function InlineSearchBar({
  placeholder = 'Search repos or username',
  className,
  maxWidth = 'max-w-xl',
  shortcuts = defaultShortcuts,
}: InlineSearchBarProps) {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [hoveredShortcut, setHoveredShortcut] = useState<number | null>(null);
  const [activePanel, setActivePanel] = useState<'filter' | 'languages' | null>(
    null
  );
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
        setIsExpanded(false);
        setHoveredShortcut(null);
        setActivePanel(null);
        setIsHovering(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsExpanded(true);
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        setShowDropdown(false);
        setIsExpanded(false);
        setHoveredShortcut(null);
        setActivePanel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleFocus = () => {
    setIsExpanded(true);
    setShowDropdown(true);
  };

  const handleBlur = () => {
    // Only collapse if not hovering and no query/activePanel
    setTimeout(() => {
      if (!isHovering && !query && !activePanel) {
        setShowDropdown(false);
      }
    }, 100);
  };

  const handleMouseEnter = () => {
    // Clear any pending collapse timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovering(true);
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    // Add delay before collapsing to prevent jarring transition
    // Only collapse if input is not focused
    const inputFocused = document.activeElement === inputRef.current;
    if (!showDropdown && !query && !activePanel && !inputFocused) {
      hoverTimeoutRef.current = setTimeout(() => {
        setIsExpanded(false);
        setHoveredShortcut(null);
      }, 200); // 200ms delay for smoother transition
    }
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const langParam =
        selectedLanguages.length > 0
          ? `&lang=${selectedLanguages.join(',')}`
          : '';
      router.push(`/discover?q=${encodeURIComponent(query)}${langParam}`);
    }
  };

  // Handle shortcut button clicks
  const handleShortcutClick = useCallback(
    (action: Shortcut['action']) => {
      switch (action) {
        case 'trending':
          router.push('/discover?sort=trending');
          break;
        case 'recent':
          router.push('/discover?sort=recent');
          break;
        case 'filter':
          setActivePanel(activePanel === 'filter' ? null : 'filter');
          break;
        case 'languages':
          setActivePanel(activePanel === 'languages' ? null : 'languages');
          break;
        default:
          break;
      }
    },
    [router, activePanel]
  );

  // Toggle language selection
  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  // Apply language filter
  const applyLanguageFilter = () => {
    if (selectedLanguages.length > 0) {
      router.push(`/discover?lang=${selectedLanguages.join(',')}`);
    }
    setActivePanel(null);
  };

  // Dynamic placeholder
  const dynamicPlaceholder =
    hoveredShortcut !== null ? shortcuts[hoveredShortcut].label : placeholder;

  const showShortcuts = isExpanded && !query;

  return (
    <div
      ref={containerRef}
      className={cn('relative flex-1', maxWidth, className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}>
      <form onSubmit={handleSearch}>
        {/* Main container - Clean layout without gooey effect */}
        <div className='flex items-center gap-2'>
          {/* Search input container */}
          <motion.div
            layout
            initial={false}
            transition={{
              layout: {
                type: 'spring',
                stiffness: 300,
                damping: 25,
                mass: 0.8,
              },
            }}
            className={cn(
              'flex-1 min-w-0 h-10 flex items-center rounded-full',
              'transition-all duration-300 ease-out',
              // Dark theme
              'dark:bg-[#18181b] dark:border dark:border-white/5',
              'dark:shadow-[0_2px_10px_rgba(0,0,0,0.3)]',
              // Light theme - glassmorphism with subtle black border
              'bg-white/80 backdrop-blur-xl border border-gray-300/60',
              'shadow-[0_2px_10px_rgba(0,0,0,0.06)]',
              // Focus/expanded states
              isExpanded && 'dark:border-white/10 border-gray-400/60 shadow-md'
            )}>
            <div className='flex items-center w-full gap-3 px-5'>
              <motion.div
                animate={{
                  scale: isExpanded ? 1.05 : 1,
                  opacity: isExpanded ? 1 : 0.6,
                }}
                transition={{ duration: 0.2 }}>
                <Search className='w-4 h-4 text-muted-foreground flex-shrink-0' />
              </motion.div>

              <div className='flex-1 relative min-w-0'>
                {/* Placeholder - prevent wrapping */}
                {!query && (
                  <motion.span
                    key={dynamicPlaceholder}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className='absolute inset-0 flex items-center text-sm text-muted-foreground/60 pointer-events-none whitespace-nowrap overflow-hidden'>
                    {dynamicPlaceholder}
                  </motion.span>
                )}

                <input
                  ref={inputRef}
                  type='text'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  className='w-full bg-transparent text-sm text-foreground placeholder:text-transparent outline-none border-0 ring-0 shadow-none focus:outline-none focus:ring-0 focus:border-0 focus:shadow-none [&:focus]:outline-none [&:focus]:ring-0 [&:focus]:border-0 [&:focus]:shadow-none appearance-none'
                  style={{ boxShadow: 'none', border: 'none', outline: 'none' }}
                  autoComplete='off'
                  spellCheck='false'
                />
              </div>

              {/* Keyboard hint or submit */}
              <AnimatePresence mode='wait'>
                {!isExpanded && !query && (
                  <motion.kbd
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className='hidden sm:inline-flex px-1.5 py-0.5 text-[10px] rounded dark:bg-white/5 bg-gray-100 text-muted-foreground/50 font-mono flex-shrink-0'>
                    ⌘K
                  </motion.kbd>
                )}
                {query && (
                  <motion.button
                    type='submit'
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className='p-1.5 rounded-full bg-primary/20 hover:bg-primary/30 text-primary transition-colors flex-shrink-0'>
                    <ArrowRight className='w-3.5 h-3.5' />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Shortcut buttons - Separate, no gooey connection */}
          <AnimatePresence>
            {showShortcuts &&
              shortcuts.map((shortcut, index) => (
                <motion.div
                  key={`shortcut-${shortcut.label}`}
                  initial={{ scale: 0.8, opacity: 0, x: -10 }}
                  animate={{ scale: 1, opacity: 1, x: 0 }}
                  exit={{ scale: 0.8, opacity: 0, x: -10 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                    delay: index * 0.03,
                  }}>
                  <ShortcutButton
                    icon={shortcut.icon}
                    label={shortcut.label}
                    onClick={() => handleShortcutClick(shortcut.action)}
                    onHover={() => setHoveredShortcut(index)}
                    onLeave={() => setHoveredShortcut(null)}
                    isActive={
                      (shortcut.action === 'filter' &&
                        activePanel === 'filter') ||
                      (shortcut.action === 'languages' &&
                        activePanel === 'languages')
                    }
                  />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </form>

      {/* Dropdown panels */}
      <AnimatePresence>
        {activePanel === 'languages' && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'absolute top-full left-0 right-0 mt-2 p-4 rounded-xl z-50',
              // Dark theme
              'dark:bg-[#18181b] dark:border dark:border-white/10',
              // Light theme
              'bg-white/95 backdrop-blur-xl border border-gray-200/60 shadow-xl'
            )}>
            <div className='flex items-center justify-between mb-3'>
              <span className='text-sm font-medium text-foreground'>
                Filter by Language
              </span>
              <button
                onClick={() => setActivePanel(null)}
                className='p-1 rounded-full hover:bg-secondary/50 text-muted-foreground'>
                <X className='w-4 h-4' />
              </button>
            </div>
            <div className='flex flex-wrap gap-2 mb-4'>
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                    selectedLanguages.includes(lang)
                      ? 'bg-primary text-primary-foreground'
                      : 'dark:bg-white/5 bg-gray-100 text-muted-foreground hover:text-foreground dark:hover:bg-white/10 hover:bg-gray-200'
                  )}>
                  {selectedLanguages.includes(lang) && (
                    <Check className='w-3 h-3 inline mr-1' />
                  )}
                  {lang}
                </button>
              ))}
            </div>
            {selectedLanguages.length > 0 && (
              <button
                onClick={applyLanguageFilter}
                className='w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors'>
                Apply Filter ({selectedLanguages.length})
              </button>
            )}
          </motion.div>
        )}

        {/* Search suggestions dropdown */}
        {showDropdown && query && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'absolute top-full left-0 right-0 mt-2 p-2 rounded-xl z-50',
              // Dark theme
              'dark:bg-[#18181b] dark:border dark:border-white/10',
              // Light theme
              'bg-white/95 backdrop-blur-xl border border-gray-200/60 shadow-xl'
            )}>
            {defaultSuggestions
              .filter((s) =>
                s.label.toLowerCase().includes(query.toLowerCase())
              )
              .slice(0, 5)
              .map((suggestion) => (
                <Link
                  key={suggestion.id}
                  href={suggestion.href}
                  className='flex items-center gap-3 px-3 py-2 rounded-lg dark:hover:bg-white/5 hover:bg-gray-100 transition-colors'
                  onClick={() => {
                    setShowDropdown(false);
                    setIsExpanded(false);
                    setQuery('');
                  }}>
                  <Search className='w-4 h-4 text-muted-foreground' />
                  <span className='text-sm text-foreground'>
                    {suggestion.label}
                  </span>
                  {suggestion.type === 'trending' && (
                    <TrendingUp className='w-3 h-3 text-primary ml-auto' />
                  )}
                </Link>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
