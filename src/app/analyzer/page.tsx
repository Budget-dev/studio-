'use client';

import React from 'react';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { Navigation } from '@/components/Navigation';
import { Cpu, Star, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AnalyzerMainPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Navigation />
      
      <main className="pt-20 pb-20 px-6 lg:px-12 max-w-[1400px] mx-auto space-y-8">
        {/* Main Diagnostic Area - Top of page for immediate visibility */}
        <div className="relative z-10">
          <SpecAnalyzer />
        </div>

        {/* Footer Support Cards Grid */}
        <div className="grid md:grid-cols-3 gap-0 border-4 border-foreground">
          {/* Recent Log */}
          <div className="p-8 space-y-6 border-r-4 border-foreground bg-background hover:bg-secondary/10 transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-2 border-2 border-foreground">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">RECENT_LOG</h3>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tight opacity-60">
              Audit session ID #84920 completed. RTX 3080 optimization ready.
            </p>
            <Button variant="outline" className="w-full rounded-none border-2 border-foreground font-black text-[10px] uppercase tracking-widest h-10">
              VIEW_PROTOCOL_DUMP
            </Button>
          </div>

          {/* Upgrade Notice */}
          <div className="p-8 space-y-6 border-r-4 border-foreground bg-foreground text-background">
            <div className="flex items-center gap-4">
              <div className="p-2 border-2 border-background">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">UPGRADE_NOTICE</h3>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tight opacity-80">
              Cyberpunk 2077 v2.1 requires DLSS 3.5. System needs node update.
            </p>
            <Button className="w-full rounded-none bg-background text-foreground font-black text-[10px] uppercase tracking-widest h-10 hover:invert">
              RESOLVE_NODES
            </Button>
          </div>

          {/* Oversight */}
          <div className="p-8 space-y-6 bg-background hover:bg-secondary/10 transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-2 border-2 border-foreground">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">OVERSIGHT</h3>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tight opacity-60">
              Thermal throttling detected in previous session. Optimize curves.
            </p>
            <Button variant="outline" className="w-full rounded-none border-2 border-foreground font-black text-[10px] uppercase tracking-widest h-10">
              DIAGNOSE_THERMALS
            </Button>
          </div>
        </div>

        <div className="flex justify-center pt-10">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20">
            GAMESPEC_GUARD_OS // BUILD_V3.0.42_STABLE
          </div>
        </div>
      </main>
    </div>
  );
}
