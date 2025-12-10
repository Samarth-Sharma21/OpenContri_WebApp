'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  Folder,
  GitFork,
  Search,
  Star,
  Code2,
  Users,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import React, { useEffect, useRef, useState, useCallback } from 'react';

interface SearchResult {
  icon: React.ReactNode;
  label: string;
  description: string;
  href: string;
  type: 'repo' | 'user' | 'topic';
}

const SVGFilter = () => {
  return (
    <svg width='0' height='0'>
      <filter id='blob'>
        <feGaussianBlur stdDeviation='10' in='SourceGraphic' />
        <feColorMatrix
          values='
            1 0 0 0 0
            0 1 0 0 0
            0 0 1 0 0
            0 0 0 18 -9
          '
          result='blob'
        />
        <feBlend in='SourceGraphic' in2='blob' />
      </filter>
    </svg>
  );
};

interface ShortcutButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  label: string;
}

const ShortcutButton = ({ icon, onClick, label }: ShortcutButtonProps) => {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className='rounded-full cursor-pointer hover:shadow-lg opacity-50 hover:opacity-100 transition-[opacity,shadow] duration-200'>
      <div className='size-14 aspect-square flex items-center justify-center'>
        {icon}
      </div>
    </button>
  );
};

interface SpotlightPlaceholderProps {
  text: string;
  className?: string;
}

const SpotlightPlaceholder = ({
  text,
  className,
}: SpotlightPlaceholderProps) => {
  return (
    <motion.div
      layout
      className={cn(
        'absolute text-muted-foreground flex items-center pointer-events-none z-10',
        className
      )}>
      <AnimatePresence mode='popLayout'>
        <motion.p
          layoutId={`placeholder-${text}`}
          key={`placeholder-${text}`}
          initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
          transition={{ duration: 0.2, ease: 'easeOut' }}>
          {text}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
};

interface SpotlightInputProps {
  placeholder: string;
  hidePlaceholder: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholderClassName?: string;
}

const SpotlightInput = ({
  placeholder,
  hidePlaceholder,
  value,
  onChange,
  placeholderClassName,
}: SpotlightInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className='flex items-center w-full justify-start gap-3 px-6 h-16'>
      <motion.div layoutId='search-icon' className='text-primary'>
        <Search className='w-6 h-6' />
      </motion.div>
      <div className='flex-1 relative text-xl'>
        {!hidePlaceholder && (
          <SpotlightPlaceholder
            text={placeholder}
            className={placeholderClassName}
          />
        )}
        <motion.input
          ref={inputRef}
          layout='position'
          type='text'
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className='w-full bg-transparent outline-none ring-none text-foreground'
        />
      </div>
      <div className='flex items-center gap-1 text-xs text-muted-foreground'>
        <kbd className='px-1.5 py-0.5 rounded bg-secondary border border-border font-mono'>
          ESC
        </kbd>
        <span>to close</span>
      </div>
    </div>
  );
};

interface SearchResultCardProps extends SearchResult {
  isLast: boolean;
  isSelected: boolean;
}

const SearchResultCard = ({
  icon,
  label,
  description,
  href,
  isLast,
  isSelected,
}: SearchResultCardProps) => {
  return (
    <a href={href} className='overflow-hidden w-full group/card'>
      <div
        className={cn(
          'flex items-center justify-start gap-3 py-3 px-3 rounded-xl w-full transition-colors duration-150',
          isSelected
            ? 'bg-primary/10 border border-primary/20'
            : 'hover:bg-secondary/50',
          isLast && 'rounded-b-2xl'
        )}>
        <div className='size-10 aspect-square flex items-center justify-center rounded-lg bg-secondary/50 border border-border text-muted-foreground'>
          {icon}
        </div>
        <div className='flex flex-col flex-1 min-w-0'>
          <p className='font-medium text-foreground truncate'>{label}</p>
          <p className='text-xs text-muted-foreground truncate'>
            {description}
          </p>
        </div>
        <div
          className={cn(
            'flex items-center justify-end transition-opacity duration-200',
            isSelected
              ? 'opacity-100'
              : 'opacity-0 group-hover/card:opacity-100'
          )}>
          <ChevronRight className='size-5 text-muted-foreground' />
        </div>
      </div>
    </a>
  );
};

interface SearchResultsContainerProps {
  searchResults: SearchResult[];
  selectedIndex: number;
  onHover: (index: number) => void;
}

const SearchResultsContainer = ({
  searchResults,
  selectedIndex,
  onHover,
}: SearchResultsContainerProps) => {
  return (
    <motion.div
      layout
      className='px-2 border-t border-border flex flex-col max-h-96 overflow-y-auto w-full py-2'>
      {searchResults.length === 0 ? (
        <div className='py-8 text-center text-muted-foreground'>
          <p className='text-sm'>No results found for this query.</p>
          <p className='text-xs mt-1'>
            Try searching for a language, topic, or username.
          </p>
        </div>
      ) : (
        searchResults.map((result, index) => (
          <motion.div
            key={`search-result-${index}`}
            onMouseEnter={() => onHover(index)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              delay: index * 0.05,
              duration: 0.2,
              ease: 'easeOut',
            }}>
            <SearchResultCard
              icon={result.icon}
              label={result.label}
              description={result.description}
              href={result.href}
              type={result.type}
              isLast={index === searchResults.length - 1}
              isSelected={index === selectedIndex}
            />
          </motion.div>
        ))
      )}
    </motion.div>
  );
};

// Quick action shortcuts
const shortcuts = [
  {
    label: 'Trending',
    icon: <TrendingUp className='w-6 h-6' />,
  },
  {
    label: 'Topics',
    icon: <Folder className='w-6 h-6' />,
  },
  {
    label: 'Users',
    icon: <Users className='w-6 h-6' />,
  },
  {
    label: 'New',
    icon: <Sparkles className='w-6 h-6' />,
  },
];

// Mock search results - replace with actual API call
const getMockSearchResults = (query: string): SearchResult[] => {
  if (!query.trim()) return [];

  return [
    {
      icon: <Code2 className='w-5 h-5' />,
      label: `${query}/awesome-project`,
      description: 'A curated list of awesome things',
      href: `/repo/${query}/awesome-project`,
      type: 'repo',
    },
    {
      icon: <GitFork className='w-5 h-5' />,
      label: `facebook/react`,
      description: 'The library for web and native user interfaces',
      href: '/repo/facebook/react',
      type: 'repo',
    },
    {
      icon: <Star className='w-5 h-5' />,
      label: `vercel/next.js`,
      description: 'The React Framework for Production',
      href: '/repo/vercel/next.js',
      type: 'repo',
    },
    {
      icon: <Users className='w-5 h-5' />,
      label: query,
      description: 'GitHub User',
      href: `/user/${query}`,
      type: 'user',
    },
    {
      icon: <Folder className='w-5 h-5' />,
      label: `Topic: ${query}`,
      description: 'Browse repositories with this topic',
      href: `/topic/${query}`,
      type: 'topic',
    },
  ];
};

interface AppleSpotlightProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const AppleSpotlight = ({
  isOpen = false,
  onClose = () => {},
}: AppleSpotlightProps) => {
  const [hovered, setHovered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredShortcut, setHoveredShortcut] = useState<number | null>(null);
  const [searchValue, setSearchValue] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // Reset handler called when closing
  const resetAndClose = useCallback(() => {
    setSearchValue('');
    setSearchResults([]);
    setSelectedIndex(0);
    setHovered(false);
    setHoveredShortcut(null);
    onClose();
  }, [onClose]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchResults(getMockSearchResults(searchValue));
      setSelectedIndex(0);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchValue]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        resetAndClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < searchResults.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : searchResults.length - 1
        );
      } else if (e.key === 'Enter' && searchResults.length > 0) {
        window.location.href = searchResults[selectedIndex].href;
      }
    },
    [isOpen, resetAndClose, searchResults, selectedIndex]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleSearchValueChange = (value: string) => {
    setSearchValue(value);
  };

  return (
    <AnimatePresence mode='wait'>
      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
            filter: 'blur(20px)',
          }}
          animate={{
            opacity: 1,
            filter: 'blur(0px)',
          }}
          exit={{
            opacity: 0,
            filter: 'blur(20px)',
          }}
          transition={{
            duration: 0.2,
            ease: 'easeOut',
          }}
          className='fixed inset-0 z-50 flex flex-col items-center justify-start pt-[15vh]'
          onClick={resetAndClose}>
          {/* Backdrop */}
          <div className='absolute inset-0 bg-black/60 backdrop-blur-sm' />

          <SVGFilter />

          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => {
              setHovered(false);
              setHoveredShortcut(null);
            }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'w-full flex items-center justify-end gap-3 z-20 group',
              '[&>div]:rounded-full [&>div]:backdrop-blur-xl',
              '[&_svg]:stroke-[1.5]',
              'max-w-2xl px-4'
            )}>
            <AnimatePresence mode='popLayout'>
              <motion.div
                layoutId='search-input-container'
                transition={{
                  layout: {
                    duration: 0.4,
                    type: 'spring',
                    bounce: 0.15,
                  },
                }}
                style={{
                  borderRadius: '24px',
                }}
                className='h-full w-full flex flex-col items-center justify-start z-10 relative shadow-2xl overflow-hidden border border-white/10 bg-[#0A0A0F]/95 backdrop-blur-xl'>
                <SpotlightInput
                  placeholder={
                    hoveredShortcut !== null
                      ? shortcuts[hoveredShortcut].label
                      : 'Search repos, users, or topics...'
                  }
                  placeholderClassName={
                    hoveredShortcut !== null
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }
                  hidePlaceholder={searchValue.length > 0}
                  value={searchValue}
                  onChange={handleSearchValueChange}
                />

                {searchValue && (
                  <SearchResultsContainer
                    searchResults={searchResults}
                    selectedIndex={selectedIndex}
                    onHover={setSelectedIndex}
                  />
                )}
              </motion.div>

              {hovered &&
                !searchValue &&
                shortcuts.map((shortcut, index) => (
                  <motion.div
                    key={`shortcut-${index}`}
                    onMouseEnter={() => setHoveredShortcut(index)}
                    layout
                    initial={{ scale: 0.7, x: -1 * (56 * (index + 1)) }}
                    animate={{ scale: 1, x: 0 }}
                    exit={{
                      scale: 0.7,
                      x:
                        1 *
                        (12 * (shortcuts.length - index - 1) +
                          56 * (shortcuts.length - index - 1)),
                    }}
                    transition={{
                      duration: 0.6,
                      type: 'spring',
                      bounce: 0.15,
                      delay: index * 0.03,
                    }}
                    className='rounded-full cursor-pointer bg-[#0A0A0F]/90 border border-white/10 text-muted-foreground hover:text-primary transition-colors'>
                    <ShortcutButton
                      icon={shortcut.icon}
                      label={shortcut.label}
                    />
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export { AppleSpotlight };
