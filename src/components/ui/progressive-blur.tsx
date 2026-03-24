
'use client';

import { cn } from '@/lib/utils';

interface ProgressiveBlurProps {
  className?: string;
  direction?: 'left' | 'right';
  blurIntensity?: number;
}

export function ProgressiveBlur({
  className,
  direction = 'left',
}: ProgressiveBlurProps) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-y-0 z-10 w-32',
        direction === 'left'
          ? 'left-0 bg-gradient-to-r from-background via-background/80 to-transparent'
          : 'right-0 bg-gradient-to-l from-background via-background/80 to-transparent',
        className
      )}
    />
  );
}
