
'use client';

import React from 'react';
import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';

type Logo = {
  src?: string;
  alt: string;
};

type LogoCloudProps = {
  logos: Logo[];
};

export function LogoCloud({ logos }: LogoCloudProps) {
  return (
    <div className="relative mx-auto w-full border-y-4 border-foreground bg-background py-12">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-center opacity-40">Trusted_by_Hardware_Architects</p>
      </div>
      
      <div className="relative">
        <InfiniteSlider speed={40} gap={80} reverse>
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center gap-2 grayscale brightness-200 contrast-200">
              <span className="text-2xl font-black italic tracking-tighter uppercase whitespace-nowrap">{logo.alt}</span>
            </div>
          ))}
        </InfiniteSlider>

        <ProgressiveBlur direction="left" className="w-48" />
        <ProgressiveBlur direction="right" className="w-48" />
      </div>
    </div>
  );
}
