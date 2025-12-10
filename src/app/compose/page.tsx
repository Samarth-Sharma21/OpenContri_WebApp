'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  Home,
  Compass,
  PenSquare,
  Bell,
  User,
  ImageIcon,
  Link2,
  Hash,
  Send,
  X,
  ListTodo,
  Github,
  Search,
  Loader2,
  Sparkles,
  FileCode,
  BookOpen,
  Upload,
  Trash2,
  Globe,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { HoverDock } from '@/components/ui/hover-dock';

// Types
interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  owner: {
    login: string;
    avatar_url: string;
  };
}

interface UploadedMedia {
  id: string;
  url: string;
  type: 'image' | 'video';
  file: File;
}

type PostType = 'showcase' | 'open-task' | 'devlog';

// Language colors
const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  Vue: '#41b883',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Shell: '#89e051',
};

// Dock navigation items
const dockItems = [
  {
    title: 'Home',
    icon: <Home className='h-full w-full text-muted-foreground' />,
    href: '/',
  },
  {
    title: 'Discover',
    icon: <Compass className='h-full w-full text-muted-foreground' />,
    href: '/discover',
  },
  {
    title: 'Open Tasks',
    icon: <ListTodo className='h-full w-full text-muted-foreground' />,
    href: '/tasks',
  },
  {
    title: 'Create Post',
    icon: <PenSquare className='h-full w-full text-primary' />,
    href: '/compose',
  },
  {
    title: 'Notifications',
    icon: <Bell className='h-full w-full text-muted-foreground' />,
    href: '/notifications',
  },
  {
    title: 'Profile',
    icon: <User className='h-full w-full text-muted-foreground' />,
    href: '/profile',
  },
];

// Post type configurations
const postTypes: {
  type: PostType;
  label: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}[] = [
  {
    type: 'showcase',
    label: 'Showcase',
    icon: <Sparkles className='w-4 h-4' />,
    description: 'Share your project or achievement',
    color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
  },
  {
    type: 'open-task',
    label: 'Open Task',
    icon: <FileCode className='w-4 h-4' />,
    description: 'Request help or collaboration',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
  },
  {
    type: 'devlog',
    label: 'Dev Log',
    icon: <BookOpen className='w-4 h-4' />,
    description: 'Document your journey',
    color: 'from-violet-500/20 to-purple-500/20 border-violet-500/30',
  },
];

export default function ComposePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [content, setContent] = useState('');
  const [postType, setPostType] = useState<PostType>('showcase');
  const [selectedRepo, setSelectedRepo] = useState<GithubRepo | null>(null);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [media, setMedia] = useState<UploadedMedia[]>([]);

  // UI state
  const [isRepoSearchOpen, setIsRepoSearchOpen] = useState(false);
  const [isWebsiteLinkOpen, setIsWebsiteLinkOpen] = useState(false);
  const [isTagsOpen, setIsTagsOpen] = useState(false);
  const [repoSearchQuery, setRepoSearchQuery] = useState('');
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [isSearchingRepos, setIsSearchingRepos] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  // Search GitHub repos
  const searchRepos = useCallback(
    async (query: string) => {
      if (!query.trim() || !session?.accessToken) return;

      setIsSearchingRepos(true);
      try {
        const response = await fetch(
          `https://api.github.com/search/repositories?q=${encodeURIComponent(
            query
          )}+user:${session.user?.name}&per_page=10`,
          {
            headers: {
              Authorization: `Bearer ${session.accessToken}`,
              Accept: 'application/vnd.github.v3+json',
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setRepos(data.items || []);
        }
      } catch (error) {
        console.error('Failed to search repos:', error);
      } finally {
        setIsSearchingRepos(false);
      }
    },
    [session]
  );

  // Debounced repo search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (repoSearchQuery) {
        searchRepos(repoSearchQuery);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [repoSearchQuery, searchRepos]);

  // Handle file upload
  const handleFileUpload = useCallback((files: FileList | null) => {
    if (!files) return;

    const newMedia: UploadedMedia[] = [];

    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        const id = Math.random().toString(36).substring(7);
        const url = URL.createObjectURL(file);
        newMedia.push({
          id,
          url,
          type: file.type.startsWith('image/') ? 'image' : 'video',
          file,
        });
      }
    });

    setMedia((prev) => [...prev, ...newMedia].slice(0, 4)); // Max 4 media items
  }, []);

  // Remove media
  const removeMedia = useCallback((id: string) => {
    setMedia((prev) => {
      const item = prev.find((m) => m.id === id);
      if (item) {
        URL.revokeObjectURL(item.url);
      }
      return prev.filter((m) => m.id !== id);
    });
  }, []);

  // Handle drag and drop
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFileUpload(e.dataTransfer.files);
    },
    [handleFileUpload]
  );

  // Add tag
  const addTag = useCallback(() => {
    const tag = tagInput.trim().toLowerCase().replace(/^#/, '');
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags((prev) => [...prev, tag]);
      setTagInput('');
    }
  }, [tagInput, tags]);

  // Remove tag
  const removeTag = useCallback((tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  }, []);

  // Handle submit
  const handleSubmit = async () => {
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // Upload media files first
      const uploadedMediaUrls: { url: string; media_type: string }[] = [];

      for (const item of media) {
        const formData = new FormData();
        formData.append('file', item.file);

        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (uploadResponse.ok) {
          const data = await uploadResponse.json();
          uploadedMediaUrls.push({
            url: data.url,
            media_type: item.type,
          });
        }
      }

      // Create post
      const postData = {
        content,
        post_type: postType,
        github_repo_url: selectedRepo?.html_url || null,
        website_url: websiteUrl || null,
        tags,
        media: uploadedMediaUrls,
        task:
          postType === 'open-task'
            ? {
                title: content.split('\n')[0].substring(0, 100),
                description: content,
                required_skills: tags,
                difficulty_level: 'intermediate',
              }
            : null,
      };

      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setTimeout(() => {
          router.push('/discover');
        }, 1500);
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create post');
      }
    } catch (error) {
      console.error('Failed to create post:', error);
      setSubmitStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Something went wrong'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading state
  if (status === 'loading') {
    return (
      <div className='min-h-screen bg-background flex items-center justify-center'>
        <Loader2 className='w-8 h-8 animate-spin text-primary' />
      </div>
    );
  }

  const canSubmit = content.trim().length > 0 && !isSubmitting;

  return (
    <div className='min-h-screen bg-background relative pb-24'>
      {/* Ambient background */}
      <div className='fixed inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl' />
        <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl' />
      </div>

      {/* Header */}
      <header className='sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl'>
        <div className='max-w-2xl mx-auto px-4 h-16 flex items-center justify-between gap-4'>
          <Link
            href='/discover'
            className='flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors'>
            <X className='w-5 h-5' />
            <span className='text-sm hidden sm:inline'>Cancel</span>
          </Link>

          <h1 className='text-sm font-medium text-foreground'>Create Post</h1>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
              canSubmit
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-secondary/50 text-muted-foreground cursor-not-allowed'
            )}>
            {isSubmitting ? (
              <Loader2 className='w-4 h-4 animate-spin' />
            ) : submitStatus === 'success' ? (
              <CheckCircle2 className='w-4 h-4' />
            ) : (
              <Send className='w-4 h-4' />
            )}
            <span className='hidden sm:inline'>
              {isSubmitting
                ? 'Posting...'
                : submitStatus === 'success'
                ? 'Posted!'
                : 'Post'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className='max-w-2xl mx-auto px-4 py-6 space-y-6 relative'>
        {/* Status messages */}
        <AnimatePresence>
          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className='flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20'>
              <AlertCircle className='w-5 h-5 text-red-400' />
              <p className='text-sm text-red-400'>{errorMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Post Type Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='grid grid-cols-3 gap-3'>
          {postTypes.map((type) => (
            <button
              key={type.type}
              onClick={() => setPostType(type.type)}
              className={cn(
                'relative p-4 rounded-xl border transition-all text-left',
                'bg-gradient-to-br',
                postType === type.type
                  ? type.color
                  : 'from-transparent to-transparent border-white/5 hover:border-white/10'
              )}>
              <div className='flex items-center gap-2 mb-1'>
                <span
                  className={cn(
                    postType === type.type
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  )}>
                  {type.icon}
                </span>
                <span
                  className={cn(
                    'text-sm font-medium',
                    postType === type.type
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  )}>
                  {type.label}
                </span>
              </div>
              <p className='text-xs text-muted-foreground hidden sm:block'>
                {type.description}
              </p>
            </button>
          ))}
        </motion.div>

        {/* Composer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={cn(
            'bg-white dark:bg-[#0A0A0F] border rounded-2xl overflow-hidden transition-all',
            isDragging
              ? 'border-primary/50 ring-2 ring-primary/20'
              : 'border-gray-200/70 dark:border-white/5'
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}>
          {/* User avatar and textarea */}
          <div className='p-4 sm:p-6'>
            <div className='flex gap-3 sm:gap-4'>
              {session?.user?.image && (
                <Image
                  src={session.user.image}
                  alt={session.user.name || 'User'}
                  width={44}
                  height={44}
                  className='rounded-full border border-white/10 hidden sm:block'
                />
              )}
              <div className='flex-1'>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={
                    postType === 'showcase'
                      ? 'Share your latest build, achievement, or project update...'
                      : postType === 'open-task'
                      ? 'Describe the task you need help with. Be specific about requirements...'
                      : 'Document your development journey. What did you learn today?'
                  }
                  className={cn(
                    'w-full min-h-[150px] sm:min-h-[180px] bg-transparent resize-none',
                    'text-foreground placeholder:text-muted-foreground',
                    'focus:outline-none text-base sm:text-lg leading-relaxed'
                  )}
                  maxLength={2000}
                />
              </div>
            </div>
          </div>

          {/* Selected repo preview */}
          <AnimatePresence>
            {selectedRepo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className='px-4 sm:px-6 pb-4'>
                <div className='flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-secondary/30 border border-gray-200/70 dark:border-white/5'>
                  <Github className='w-5 h-5 text-muted-foreground flex-shrink-0' />
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-medium text-foreground truncate'>
                      {selectedRepo.full_name}
                    </p>
                    {selectedRepo.description && (
                      <p className='text-xs text-muted-foreground truncate'>
                        {selectedRepo.description}
                      </p>
                    )}
                  </div>
                  {selectedRepo.language && (
                    <span
                      className='flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-secondary/50'
                      style={{
                        color: languageColors[selectedRepo.language] || '#888',
                      }}>
                      <span
                        className='w-2 h-2 rounded-full'
                        style={{
                          backgroundColor:
                            languageColors[selectedRepo.language] || '#888',
                        }}
                      />
                      {selectedRepo.language}
                    </span>
                  )}
                  <button
                    onClick={() => setSelectedRepo(null)}
                    className='p-1 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground'>
                    <X className='w-4 h-4' />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Website URL preview */}
          <AnimatePresence>
            {websiteUrl && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className='px-4 sm:px-6 pb-4'>
                <div className='flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-secondary/30 border border-gray-200/70 dark:border-white/5'>
                  <Globe className='w-5 h-5 text-muted-foreground flex-shrink-0' />
                  <p className='text-sm text-foreground truncate flex-1'>
                    {websiteUrl}
                  </p>
                  <button
                    onClick={() => setWebsiteUrl('')}
                    className='p-1 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground'>
                    <X className='w-4 h-4' />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tags preview */}
          <AnimatePresence>
            {tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className='px-4 sm:px-6 pb-4'>
                <div className='flex flex-wrap gap-2'>
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className='inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm'>
                      #{tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className='ml-1 hover:text-primary/70'>
                        <X className='w-3 h-3' />
                      </button>
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Media preview */}
          <AnimatePresence>
            {media.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className='px-4 sm:px-6 pb-4'>
                <div
                  className={cn(
                    'grid gap-2',
                    media.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                  )}>
                  {media.map((item) => (
                    <div
                      key={item.id}
                      className='relative aspect-video rounded-xl overflow-hidden bg-secondary/30'>
                      {item.type === 'image' ? (
                        <Image
                          src={item.url}
                          alt='Upload preview'
                          fill
                          className='object-cover'
                        />
                      ) : (
                        <video
                          src={item.url}
                          className='w-full h-full object-cover'
                          controls
                        />
                      )}
                      <button
                        onClick={() => removeMedia(item.id)}
                        className='absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors'>
                        <Trash2 className='w-4 h-4' />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toolbar */}
          <div className='flex items-center justify-between px-4 sm:px-6 py-3 border-t border-gray-200/50 dark:border-white/5 bg-gray-50/50 dark:bg-secondary/20'>
            <div className='flex items-center gap-1'>
              {/* Media upload */}
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*,video/*'
                multiple
                className='hidden'
                onChange={(e) => handleFileUpload(e.target.files)}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={media.length >= 4}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  media.length >= 4
                    ? 'text-muted-foreground/50 cursor-not-allowed'
                    : 'hover:bg-secondary/50 text-muted-foreground hover:text-foreground'
                )}
                title='Add media'>
                <ImageIcon className='w-5 h-5' />
              </button>

              {/* GitHub repo link */}
              <button
                onClick={() => setIsRepoSearchOpen(!isRepoSearchOpen)}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  selectedRepo
                    ? 'text-primary'
                    : 'hover:bg-secondary/50 text-muted-foreground hover:text-foreground'
                )}
                title='Link GitHub repo'>
                <Github className='w-5 h-5' />
              </button>

              {/* Website link */}
              <button
                onClick={() => setIsWebsiteLinkOpen(!isWebsiteLinkOpen)}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  websiteUrl
                    ? 'text-primary'
                    : 'hover:bg-secondary/50 text-muted-foreground hover:text-foreground'
                )}
                title='Add website link'>
                <Link2 className='w-5 h-5' />
              </button>

              {/* Tags */}
              <button
                onClick={() => setIsTagsOpen(!isTagsOpen)}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  tags.length > 0
                    ? 'text-primary'
                    : 'hover:bg-secondary/50 text-muted-foreground hover:text-foreground'
                )}
                title='Add tags'>
                <Hash className='w-5 h-5' />
              </button>
            </div>

            <span className='text-xs text-muted-foreground'>
              {content.length} / 2000
            </span>
          </div>
        </motion.div>

        {/* Repo Search Panel */}
        <AnimatePresence>
          {isRepoSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className='bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 rounded-2xl p-4 space-y-4'>
              <div className='flex items-center gap-2'>
                <Github className='w-5 h-5 text-muted-foreground' />
                <h3 className='text-sm font-medium text-foreground'>
                  Link GitHub Repository
                </h3>
              </div>

              <div className='relative'>
                <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground' />
                <input
                  type='text'
                  value={repoSearchQuery}
                  onChange={(e) => setRepoSearchQuery(e.target.value)}
                  placeholder='Search your repositories...'
                  className='w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-secondary/30 border border-gray-200/70 dark:border-white/5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50'
                />
                {isSearchingRepos && (
                  <Loader2 className='absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted-foreground' />
                )}
              </div>

              {repos.length > 0 && (
                <div className='space-y-2 max-h-64 overflow-y-auto'>
                  {repos.map((repo) => (
                    <button
                      key={repo.id}
                      onClick={() => {
                        setSelectedRepo(repo);
                        setIsRepoSearchOpen(false);
                        setRepoSearchQuery('');
                        setRepos([]);
                      }}
                      className='w-full text-left p-3 rounded-xl hover:bg-secondary/30 transition-colors'>
                      <div className='flex items-center gap-2'>
                        <span className='text-sm font-medium text-foreground'>
                          {repo.full_name}
                        </span>
                        {repo.language && (
                          <span
                            className='text-xs px-2 py-0.5 rounded-full bg-secondary/50'
                            style={{
                              color: languageColors[repo.language] || '#888',
                            }}>
                            {repo.language}
                          </span>
                        )}
                      </div>
                      {repo.description && (
                        <p className='text-xs text-muted-foreground mt-1 line-clamp-1'>
                          {repo.description}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Website URL Panel */}
        <AnimatePresence>
          {isWebsiteLinkOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className='bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 rounded-2xl p-4 space-y-4'>
              <div className='flex items-center gap-2'>
                <Globe className='w-5 h-5 text-muted-foreground' />
                <h3 className='text-sm font-medium text-foreground'>
                  Add Website Link
                </h3>
              </div>

              <div className='flex gap-2'>
                <input
                  type='url'
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder='https://your-project.com'
                  className='flex-1 px-4 py-2 rounded-xl bg-gray-50 dark:bg-secondary/30 border border-gray-200/70 dark:border-white/5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50'
                />
                <button
                  onClick={() => setIsWebsiteLinkOpen(false)}
                  className='px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90'>
                  Done
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tags Panel */}
        <AnimatePresence>
          {isTagsOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className='bg-white dark:bg-[#0A0A0F] border border-gray-200/70 dark:border-white/5 rounded-2xl p-4 space-y-4'>
              <div className='flex items-center gap-2'>
                <Hash className='w-5 h-5 text-muted-foreground' />
                <h3 className='text-sm font-medium text-foreground'>
                  Add Tags
                </h3>
                <span className='text-xs text-muted-foreground'>
                  ({tags.length}/5)
                </span>
              </div>

              <div className='flex gap-2'>
                <input
                  type='text'
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder='Add a tag...'
                  className='flex-1 px-4 py-2 rounded-xl bg-gray-50 dark:bg-secondary/30 border border-gray-200/70 dark:border-white/5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50'
                  disabled={tags.length >= 5}
                />
                <button
                  onClick={addTag}
                  disabled={!tagInput.trim() || tags.length >= 5}
                  className='px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed'>
                  Add
                </button>
              </div>

              <div className='flex flex-wrap gap-2'>
                {[
                  'react',
                  'typescript',
                  'nextjs',
                  'opensource',
                  'webdev',
                  'rust',
                  'python',
                  'ai',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      if (!tags.includes(suggestion) && tags.length < 5) {
                        setTags((prev) => [...prev, suggestion]);
                      }
                    }}
                    disabled={tags.includes(suggestion) || tags.length >= 5}
                    className={cn(
                      'px-3 py-1 rounded-full text-xs transition-colors',
                      tags.includes(suggestion)
                        ? 'bg-primary/20 text-primary'
                        : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                    )}>
                    #{suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Drag overlay */}
        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 z-50 bg-background/90 flex items-center justify-center pointer-events-none'>
              <div className='flex flex-col items-center gap-4 p-8 rounded-2xl border-2 border-dashed border-primary/50'>
                <Upload className='w-12 h-12 text-primary' />
                <p className='text-lg font-medium text-foreground'>
                  Drop your files here
                </p>
                <p className='text-sm text-muted-foreground'>
                  Images and videos up to 10MB
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className='p-4 rounded-xl bg-primary/5 border border-primary/10'>
          <h3 className='text-sm font-medium text-foreground mb-2'>
            {postType === 'showcase'
              ? '✨ Showcase Tips'
              : postType === 'open-task'
              ? '🔧 Open Task Tips'
              : '📝 Dev Log Tips'}
          </h3>
          <ul className='text-xs text-muted-foreground space-y-1'>
            {postType === 'showcase' ? (
              <>
                <li>• Share what makes your project unique</li>
                <li>• Include screenshots or a demo video</li>
                <li>• Link your GitHub repo for more visibility</li>
                <li>• Add relevant tags to reach the right audience</li>
              </>
            ) : postType === 'open-task' ? (
              <>
                <li>• Be specific about what you need help with</li>
                <li>• List required skills or technologies</li>
                <li>• Mention if it&apos;s a paid opportunity</li>
                <li>• Include estimated time commitment</li>
              </>
            ) : (
              <>
                <li>• Document your learnings and challenges</li>
                <li>• Share code snippets or solutions</li>
                <li>• Be authentic about your journey</li>
                <li>• Engage with others who comment</li>
              </>
            )}
          </ul>
        </motion.div>
      </main>

      {/* Hover Dock */}
      <HoverDock items={dockItems} />
    </div>
  );
}
