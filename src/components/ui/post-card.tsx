'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Bookmark,
  Share2,
  MessageCircle,
  ExternalLink,
  Github,
  Star,
  GitFork,
  MoreHorizontal,
  Flag,
  Copy,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PostAuthor {
  id: string;
  username: string;
  name: string;
  avatar_url: string;
}

interface PostRepo {
  name: string;
  owner: string;
  url: string;
  stars?: number;
  forks?: number;
  language?: string;
}

interface PostMedia {
  id: string;
  url: string;
  type: 'image' | 'video';
}

export interface PostCardProps {
  id: string;
  author: PostAuthor;
  content: string;
  postType: 'showcase' | 'open-task' | 'devlog';
  repo?: PostRepo;
  websiteUrl?: string;
  media?: PostMedia[];
  tags?: string[];
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
  isOwnPost?: boolean;
  onLike?: () => void;
  onBookmark?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
}

const postTypeConfig = {
  showcase: {
    label: 'Showcase',
    color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  'open-task': {
    label: 'Open Task',
    color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  devlog: {
    label: 'Devlog',
    color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
};

const languageColors: Record<string, string> = {
  TypeScript: 'bg-blue-400',
  JavaScript: 'bg-yellow-400',
  Python: 'bg-green-400',
  Rust: 'bg-orange-400',
  Go: 'bg-cyan-400',
  Java: 'bg-red-400',
  Ruby: 'bg-red-500',
  PHP: 'bg-purple-400',
  Swift: 'bg-orange-500',
  Kotlin: 'bg-violet-400',
};

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function PostCard({
  id,
  author,
  content,
  postType,
  repo,
  websiteUrl,
  media,
  tags,
  likesCount,
  commentsCount,
  createdAt,
  isLiked = false,
  isBookmarked = false,
  isOwnPost = false,
  onLike,
  onBookmark,
  onComment,
  onShare,
  onDelete,
}: PostCardProps) {
  const [liked, setLiked] = useState(isLiked);
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [likes, setLikes] = useState(likesCount);
  const [showMenu, setShowMenu] = useState(false);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
    onLike?.();
  };

  const handleBookmark = () => {
    setBookmarked((prev) => !prev);
    onBookmark?.();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${id}`);
    onShare?.();
  };

  const typeConfig = postTypeConfig[postType];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className='w-full rounded-2xl bg-[#0A0A0F] border border-white/5 overflow-hidden hover:border-white/10 transition-colors'>
      {/* Header */}
      <div className='p-4 pb-0'>
        <div className='flex items-start justify-between gap-4'>
          <Link
            href={`/user/${author.username}`}
            className='flex items-center gap-3 group'>
            {author.avatar_url ? (
              <Image
                src={author.avatar_url}
                alt={author.name}
                width={40}
                height={40}
                className='rounded-full'
              />
            ) : (
              <div className='w-10 h-10 rounded-full bg-secondary flex items-center justify-center'>
                <span className='text-sm font-medium'>
                  {author.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div>
              <h3 className='font-medium text-foreground group-hover:text-primary transition-colors'>
                {author.name}
              </h3>
              <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                <span>@{author.username}</span>
                <span>·</span>
                <span>{formatTimeAgo(createdAt)}</span>
              </div>
            </div>
          </Link>

          <div className='flex items-center gap-2'>
            {/* Post Type Badge */}
            <span
              className={cn(
                'px-2.5 py-1 text-xs font-medium rounded-full border',
                typeConfig.color
              )}>
              {typeConfig.label}
            </span>

            {/* More Menu */}
            <div className='relative'>
              <button
                onClick={() => setShowMenu(!showMenu)}
                className='p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors'>
                <MoreHorizontal className='w-4 h-4' />
              </button>

              {showMenu && (
                <>
                  <div
                    className='fixed inset-0 z-40'
                    onClick={() => setShowMenu(false)}
                  />
                  <div className='absolute right-0 top-full mt-1 w-48 py-1 bg-[#0A0A0F] border border-white/10 rounded-xl shadow-xl z-50'>
                    <button
                      onClick={() => {
                        handleShare();
                        setShowMenu(false);
                      }}
                      className='w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-secondary/50 transition-colors'>
                      <Copy className='w-4 h-4' />
                      Copy link
                    </button>
                    {isOwnPost ? (
                      <button
                        onClick={() => {
                          onDelete?.();
                          setShowMenu(false);
                        }}
                        className='w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors'>
                        <Trash2 className='w-4 h-4' />
                        Delete post
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowMenu(false)}
                        className='w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-secondary/50 transition-colors'>
                        <Flag className='w-4 h-4' />
                        Report
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className='p-4'>
        <p className='text-foreground whitespace-pre-wrap leading-relaxed'>
          {content}
        </p>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className='flex flex-wrap gap-2 mt-3'>
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${tag}`}
                className='text-sm text-primary hover:underline'>
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Media */}
      {media && media.length > 0 && (
        <div
          className={cn(
            'grid gap-1',
            media.length === 1 && 'grid-cols-1',
            media.length === 2 && 'grid-cols-2',
            media.length >= 3 && 'grid-cols-2'
          )}>
          {media.slice(0, 4).map((item, index) => (
            <div
              key={item.id}
              className={cn(
                'relative aspect-video overflow-hidden',
                media.length === 3 && index === 0 && 'row-span-2 aspect-square'
              )}>
              <Image
                src={item.url}
                alt='Post media'
                fill
                className='object-cover'
              />
              {media.length > 4 && index === 3 && (
                <div className='absolute inset-0 bg-black/60 flex items-center justify-center'>
                  <span className='text-2xl font-bold text-white'>
                    +{media.length - 4}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Linked Repo */}
      {repo && (
        <div className='mx-4 mb-4 p-3 rounded-xl bg-secondary/30 border border-white/5'>
          <a
            href={repo.url}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-start gap-3 group'>
            <div className='p-2 rounded-lg bg-secondary/50'>
              <Github className='w-5 h-5 text-foreground' />
            </div>
            <div className='flex-1 min-w-0'>
              <div className='flex items-center gap-2'>
                <span className='font-medium text-foreground group-hover:text-primary transition-colors truncate'>
                  {repo.owner}/{repo.name}
                </span>
                <ExternalLink className='w-3.5 h-3.5 text-muted-foreground flex-shrink-0' />
              </div>
              <div className='flex items-center gap-3 mt-1 text-xs text-muted-foreground'>
                {repo.language && (
                  <span className='flex items-center gap-1'>
                    <span
                      className={cn(
                        'w-2 h-2 rounded-full',
                        languageColors[repo.language] || 'bg-gray-400'
                      )}
                    />
                    {repo.language}
                  </span>
                )}
                {repo.stars !== undefined && (
                  <span className='flex items-center gap-1'>
                    <Star className='w-3 h-3' />
                    {repo.stars.toLocaleString()}
                  </span>
                )}
                {repo.forks !== undefined && (
                  <span className='flex items-center gap-1'>
                    <GitFork className='w-3 h-3' />
                    {repo.forks.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          </a>
        </div>
      )}

      {/* Website Link */}
      {websiteUrl && (
        <div className='mx-4 mb-4'>
          <a
            href={websiteUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/30 border border-white/5 text-sm text-primary hover:bg-secondary/50 transition-colors'>
            <ExternalLink className='w-4 h-4' />
            <span className='truncate'>
              {websiteUrl.replace(/^https?:\/\//, '')}
            </span>
          </a>
        </div>
      )}

      {/* Actions */}
      <div className='px-4 py-3 border-t border-white/5 flex items-center justify-between'>
        <div className='flex items-center gap-1'>
          <button
            onClick={handleLike}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-xl transition-all',
              liked
                ? 'text-red-400 bg-red-500/10'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
            )}>
            <Heart className={cn('w-5 h-5', liked && 'fill-current')} />
            <span className='text-sm font-medium'>{likes}</span>
          </button>

          <button
            onClick={onComment}
            className='flex items-center gap-2 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors'>
            <MessageCircle className='w-5 h-5' />
            <span className='text-sm font-medium'>{commentsCount}</span>
          </button>
        </div>

        <div className='flex items-center gap-1'>
          <button
            onClick={handleBookmark}
            className={cn(
              'p-2 rounded-xl transition-all',
              bookmarked
                ? 'text-primary bg-primary/10'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
            )}>
            <Bookmark className={cn('w-5 h-5', bookmarked && 'fill-current')} />
          </button>

          <button
            onClick={handleShare}
            className='p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors'>
            <Share2 className='w-5 h-5' />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
