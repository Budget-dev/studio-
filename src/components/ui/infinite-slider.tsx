
'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface InfiniteSliderProps {
  children: React.ReactNode;
  gap?: number;
  reverse?: boolean;
  speed?: number;
  speedOnHover?: number;
}

export function InfiniteSlider({
  children,
  gap = 40,
  reverse = false,
  speed = 50,
}: InfiniteSliderProps) {
  return (
    <div className="flex overflow-hidden group">
      <motion.div
        className="flex shrink-0 items-center py-4"
        style={{ gap: `${gap}px` }}
        animate={{
          x: reverse ? [0, -100 + '%'] : [-100 + '%', 0],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
