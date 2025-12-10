'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Compass,
  PenSquare,
  Bell,
  User,
  Check,
  Star,
  GitFork,
  MessageSquare,
  Heart,
  UserPlus,
  Settings,
  ListTodo,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { HoverDock } from '@/components/ui/hover-dock';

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
    icon: <PenSquare className='h-full w-full text-muted-foreground' />,
    href: '/compose',
  },
  {
    title: 'Notifications',
    icon: <Bell className='h-full w-full text-primary' />,
    href: '/notifications',
  },
  {
    title: 'Profile',
    icon: <User className='h-full w-full text-muted-foreground' />,
    href: '/profile',
  },
];

// Mock notifications
const mockNotifications = [
  {
    id: 1,
    type: 'star',
    user: 'sarah_codes',
    repo: 'react-query-devtools',
    time: '2m ago',
    read: false,
  },
  {
    id: 2,
    type: 'fork',
    user: 'devmaster42',
    repo: 'ui-components',
    time: '15m ago',
    read: false,
  },
  {
    id: 3,
    type: 'follow',
    user: 'techie_jane',
    time: '1h ago',
    read: false,
  },
  {
    id: 4,
    type: 'comment',
    user: 'opensource_fan',
    repo: 'auth-library',
    time: '2h ago',
    read: true,
  },
  {
    id: 5,
    type: 'like',
    user: 'react_ninja',
    post: 'Building a custom hook...',
    time: '3h ago',
    read: true,
  },
  {
    id: 6,
    type: 'star',
    user: 'fullstack_dev',
    repo: 'api-toolkit',
    time: '5h ago',
    read: true,
  },
  {
    id: 7,
    type: 'follow',
    user: 'code_artisan',
    time: '1d ago',
    read: true,
  },
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'star':
      return <Star className='w-4 h-4 text-yellow-400' />;
    case 'fork':
      return <GitFork className='w-4 h-4 text-blue-400' />;
    case 'follow':
      return <UserPlus className='w-4 h-4 text-green-400' />;
    case 'comment':
      return <MessageSquare className='w-4 h-4 text-purple-400' />;
    case 'like':
      return <Heart className='w-4 h-4 text-red-400' />;
    default:
      return <Bell className='w-4 h-4 text-muted-foreground' />;
  }
};

const getNotificationText = (notification: (typeof mockNotifications)[0]) => {
  switch (notification.type) {
    case 'star':
      return (
        <>
          <span className='font-medium text-foreground'>
            {notification.user}
          </span>{' '}
          starred your repo{' '}
          <span className='font-medium text-foreground'>
            {notification.repo}
          </span>
        </>
      );
    case 'fork':
      return (
        <>
          <span className='font-medium text-foreground'>
            {notification.user}
          </span>{' '}
          forked{' '}
          <span className='font-medium text-foreground'>
            {notification.repo}
          </span>
        </>
      );
    case 'follow':
      return (
        <>
          <span className='font-medium text-foreground'>
            {notification.user}
          </span>{' '}
          started following you
        </>
      );
    case 'comment':
      return (
        <>
          <span className='font-medium text-foreground'>
            {notification.user}
          </span>{' '}
          commented on{' '}
          <span className='font-medium text-foreground'>
            {notification.repo}
          </span>
        </>
      );
    case 'like':
      return (
        <>
          <span className='font-medium text-foreground'>
            {notification.user}
          </span>{' '}
          liked your post
        </>
      );
    default:
      return 'New notification';
  }
};

export default function NotificationsPage() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications =
    filter === 'unread'
      ? mockNotifications.filter((n) => !n.read)
      : mockNotifications;

  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <div className='min-h-screen bg-background relative pb-20 pt-6'>
      {/* Page Header */}
      <div className='max-w-4xl mx-auto px-6 mb-6'>
        <div className='flex items-center gap-3'>
          <Bell className='w-5 h-5 text-foreground' />
          <h1 className='text-lg font-semibold text-foreground'>
            Notifications
          </h1>
          {unreadCount > 0 && (
            <span className='px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full'>
              {unreadCount}
            </span>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className='max-w-4xl mx-auto px-6 py-6 pb-32'>
        {/* Filter Tabs */}
        <div className='flex items-center gap-2 mb-6'>
          <button
            onClick={() => setFilter('all')}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium transition-all',
              filter === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary/30 text-muted-foreground hover:text-foreground'
            )}>
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium transition-all',
              filter === 'unread'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary/30 text-muted-foreground hover:text-foreground'
            )}>
            Unread ({unreadCount})
          </button>
          <div className='flex-1' />
          <button className='flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors'>
            <Check className='w-4 h-4' />
            Mark all read
          </button>
        </div>

        {/* Notifications List */}
        <div className='space-y-2'>
          {filteredNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                'group p-4 rounded-xl border transition-all cursor-pointer',
                notification.read
                  ? 'bg-secondary/20 border-border/50 hover:border-border'
                  : 'bg-primary/5 border-primary/20 hover:border-primary/30'
              )}>
              <div className='flex items-start gap-3'>
                {/* Icon */}
                <div className='w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center shrink-0'>
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className='flex-1 min-w-0'>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {getNotificationText(notification)}
                  </p>
                  <span className='text-xs text-muted-foreground/60 mt-1 block'>
                    {notification.time}
                  </span>
                </div>

                {/* Unread indicator */}
                {!notification.read && (
                  <div className='w-2 h-2 rounded-full bg-primary shrink-0 mt-2' />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredNotifications.length === 0 && (
          <div className='text-center py-20'>
            <Bell className='w-12 h-12 text-muted-foreground/30 mx-auto mb-4' />
            <p className='text-muted-foreground'>No notifications yet</p>
          </div>
        )}
      </main>

      {/* Hover Dock */}
      <HoverDock items={dockItems} />
    </div>
  );
}
