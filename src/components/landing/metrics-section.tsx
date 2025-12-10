'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, GitFork, Star, Code2 } from 'lucide-react';

interface Metric {
  label: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
}

const metrics: Metric[] = [
  {
    label: 'Developers',
    value: 1200,
    suffix: '+',
    icon: <Users className='w-6 h-6' />,
  },
  {
    label: 'Repos Shared',
    value: 3400,
    suffix: '+',
    icon: <GitFork className='w-6 h-6' />,
  },
  {
    label: 'Stars Given',
    value: 15000,
    suffix: '+',
    icon: <Star className='w-6 h-6' />,
  },
  {
    label: 'Lines of Code',
    value: 2,
    suffix: 'M+',
    icon: <Code2 className='w-6 h-6' />,
  },
];

function useCountUp(
  end: number,
  duration: number = 2000,
  start: boolean = false
) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);

  return count;
}

function MetricCard({ metric, index }: { metric: Metric; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useCountUp(metric.value, 2000, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className='relative group'>
      <div className='glass-card rounded-2xl p-6 md:p-8 hover-lift'>
        {/* Icon */}
        <div className='inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300'>
          {metric.icon}
        </div>

        {/* Value */}
        <div className='flex items-baseline gap-1 mb-2'>
          <motion.span className='text-4xl md:text-5xl font-bold text-foreground tabular-nums'>
            {count.toLocaleString()}
          </motion.span>
          <span className='text-2xl md:text-3xl font-bold text-primary'>
            {metric.suffix}
          </span>
        </div>

        {/* Label */}
        <p className='text-muted-foreground font-medium'>{metric.label}</p>

        {/* Decorative glow */}
        <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none' />
      </div>
    </motion.div>
  );
}

export function MetricsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className='relative py-16 md:py-20'>
      {/* Background gradient */}
      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='text-center mb-10'>
          <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
            Trusted by developers worldwide
          </h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Join thousands of developers sharing their work and discovering
            amazing projects
          </p>
        </motion.div>

        {/* Metrics grid */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} metric={metric} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
