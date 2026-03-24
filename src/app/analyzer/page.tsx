'use client';

import React from 'react';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { Navigation } from '@/components/Navigation';
import { Cpu, Star, ShieldAlert, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BeamsBackground } from '@/components/BeamsBackground';

export default function AnalyzerMainPage() {
  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      
      <Navigation />
      
      <main className="relative z-10 pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-8">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-white/10 pb-8">
          <div className="space-y-4">
            <div className="inline-flex items-center bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline">
              <Terminal className="mr-2 h-4 w-4" /> AUDIT_MODE: ACTIVE
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic leading-none">
              HARDWARE <br />
              <span className="text-stroke-1 opacity-30 text-white">DIAGNOSTICS</span>
            </h1>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 max-w-[200px]">
              GAMESPEC_GUARD_OS // SESSION_84920_READY
            </p>
          </div>
        </div>

        {/* Main Diagnostic Area - Positioned high for immediate visibility */}
        <div className="relative z-20">
          <SpecAnalyzer />
        </div>

        {/* Footer Support Cards Grid */}
        <div className="grid md:grid-cols-3 gap-0 border-4 border-white">
          {/* Recent Log */}
          <div className="p-8 space-y-6 border-r-4 border-white bg-black hover:bg-white/5 transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-2 border-2 border-white">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">RECENT_LOG</h3>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tight opacity-60 text-white">
              Audit session ID #84920 completed. RTX 3080 optimization ready.
            </p>
            <Button variant="outline" className="w-full rounded-none border-2 border-white font-black text-[10px] uppercase tracking-widest h-10 hover:bg-white hover:text-black transition-all">
              VIEW_PROTOCOL_DUMP
            </Button>
          </div>

          {/* Upgrade Notice */}
          <div className="p-8 space-y-6 border-r-4 border-white bg-white text-black">
            <div className="flex items-center gap-4">
              <div className="p-2 border-2 border-black">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">UPGRADE_NOTICE</h3>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tight opacity-80">
              Cyberpunk 2077 v2.1 requires DLSS 3.5. System needs node update.
            </p>
            <Button className="w-full rounded-none bg-black text-white font-black text-[10px] uppercase tracking-widest h-10 hover:invert">
              RESOLVE_NODES
            </Button>
          </div>

          {/* Oversight */}
          <div className="p-8 space-y-6 bg-black hover:bg-white/5 transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-2 border-2 border-white">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">OVERSIGHT</h3>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tight opacity-60 text-white">
              Thermal throttling detected in previous session. Optimize curves.
            </p>
            <Button variant="outline" className="w-full rounded-none border-2 border-white font-black text-[10px] uppercase tracking-widest h-10 hover:bg-white hover:text-black transition-all">
              DIAGNOSE_THERMALS
            </Button>
          </div>
        </div>

        <div className="flex justify-center pt-10">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20 text-white">
            GAMESPEC_GUARD_OS // BUILD_V3.0.42_STABLE
          </div>
        </div>
      </main>
    </div>
  );
}
