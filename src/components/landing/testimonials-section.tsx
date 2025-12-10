'use client';

import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  avatar: string;
  company?: string;
}

const testimonials: Testimonial[][] = [
  // Column 1
  [
    {
      id: '1',
      content:
        'Finally, a platform that gets it. Sharing my side projects here has led to more meaningful conversations than years on Twitter.',
      author: 'Sarah Chen',
      role: 'Full-Stack Developer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      company: 'Vercel',
    },
    {
      id: '2',
      content:
        'The feedback I get here is actually useful. Other devs understand the context and give real, actionable suggestions.',
      author: 'Marcus Johnson',
      role: 'Backend Engineer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus',
      company: 'Stripe',
    },
    {
      id: '3',
      content:
        "I've discovered so many cool projects I never would have found on GitHub. The curation is incredible.",
      author: 'Priya Patel',
      role: 'DevOps Lead',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
    },
  ],
  // Column 2
  [
    {
      id: '4',
      content:
        'OpenContri helped me find contributors for my open source project. Three of my top contributors came from here.',
      author: 'Alex Rivera',
      role: 'Open Source Maintainer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    },
    {
      id: '5',
      content:
        'As a junior dev, seeing real projects with their messy code and iterations is so much more educational than polished tutorials.',
      author: 'Jordan Lee',
      role: 'Junior Developer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
      company: 'Startup',
    },
    {
      id: '6',
      content:
        "The best dev community I've been part of. No toxicity, just people excited about building things.",
      author: 'Emma Wilson',
      role: 'Mobile Developer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      company: 'Apple',
    },
  ],
  // Column 3
  [
    {
      id: '7',
      content:
        "I use OpenContri to document my learning journey. It's like a public dev diary that actually gets engagement.",
      author: 'David Kim',
      role: 'Self-taught Developer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
    },
    {
      id: '8',
      content:
        'Found my co-founder here! We bonded over a shared interest in dev tools and ended up building a company together.',
      author: 'Nina Nguyen',
      role: 'CTO & Co-founder',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nina',
    },
    {
      id: '9',
      content:
        'The portfolio I built here got me hired. Employers loved seeing my actual work process, not just final results.',
      author: 'Tom Anderson',
      role: 'Software Engineer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom',
      company: 'Google',
    },
  ],
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className='glass-card rounded-xl p-5 mb-4 transition-all duration-300 hover:border-primary/30'>
      {/* Quote */}
      <p className='text-foreground/90 text-sm leading-relaxed mb-4'>
        &ldquo;{testimonial.content}&rdquo;
      </p>

      {/* Author */}
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 rounded-full overflow-hidden bg-secondary/50'>
          <Image
            src={testimonial.avatar}
            alt={testimonial.author}
            width={40}
            height={40}
            className='w-full h-full object-cover'
          />
        </div>
        <div>
          <p className='font-medium text-sm text-foreground'>
            {testimonial.author}
          </p>
          <p className='text-xs text-muted-foreground'>
            {testimonial.role}
            {testimonial.company && ` @ ${testimonial.company}`}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function TestimonialColumn({
  testimonials,
  direction,
  speed,
}: {
  testimonials: Testimonial[];
  direction: 'up' | 'down';
  speed: number;
}) {
  const columnRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: columnRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'up' ? [0, -speed] : [-speed, 0]
  );

  // Duplicate for seamless loop effect
  const duplicated = [...testimonials, ...testimonials];

  return (
    <motion.div ref={columnRef} style={{ y }} className='flex flex-col'>
      {duplicated.map((testimonial, index) => (
        <TestimonialCard
          key={`${testimonial.id}-${index}`}
          testimonial={testimonial}
        />
      ))}
    </motion.div>
  );
}

export function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={containerRef}
      className='relative py-16 md:py-20 overflow-hidden'>
      {/* Background */}
      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='text-center mb-12'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className='inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4'>
            Community
          </motion.span>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Loved by developers
          </h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Join thousands of developers who&apos;ve found their community
          </p>
        </motion.div>

        {/* Testimonials grid with scroll animation */}
        <div className='relative h-[600px] md:h-[700px] overflow-hidden'>
          {/* Fade overlays */}
          <div className='absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none' />
          <div className='absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none' />

          {/* Columns */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 h-full'>
            <div className='hidden md:block overflow-hidden'>
              <TestimonialColumn
                testimonials={testimonials[0]}
                direction='up'
                speed={100}
              />
            </div>
            <div className='overflow-hidden'>
              <TestimonialColumn
                testimonials={testimonials[1]}
                direction='down'
                speed={80}
              />
            </div>
            <div className='hidden md:block overflow-hidden'>
              <TestimonialColumn
                testimonials={testimonials[2]}
                direction='up'
                speed={120}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
