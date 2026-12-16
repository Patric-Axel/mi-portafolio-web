// @ts-nocheck
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface BackgroundWrapperProps {
  children: React.ReactNode;
  className?: string;
  fallback?: React.ReactNode;
  preload?: boolean;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function BackgroundWrapper({
  children,
  className,
  fallback = null,
  preload = false,
}: BackgroundWrapperProps) {
  const [shouldRender, setShouldRender] = useState(preload);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;

    const handleChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!shouldRender && containerRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShouldRender(true);
            observer.disconnect();
          }
        },
        { rootMargin: '100px', threshold: 0 }
      );
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, [shouldRender]);

  if (!shouldRender) {
    return (
      <div
        ref={containerRef}
        className={cn('absolute inset-0 -z-10', className)}
        aria-hidden='true'
      >
        {fallback}
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
      className={cn('pointer-events-none absolute inset-0 -z-10', className)}
      style={{ willChange: 'opacity' }}
      aria-hidden='true'
    >
      {children}
    </motion.div>
  );
}
