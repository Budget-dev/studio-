
'use client';

import React from 'react';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { Navigation } from '@/components/Navigation';
import { Cpu, Star, ShieldAlert, Terminal, Activity, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BeamsBackground } from '@/components/BeamsBackground';

export default function AnalyzerMainPage() {
  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      
      <Navigation />
      
      <main className="relative z-10 pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-10">
        {/* Compact SEO-Friendly Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-8 border-white pb-10">
          <div className="space-y-4">
            <div className="inline-flex items-center bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline italic">
              <Activity className="mr-3 h-4 w-4" /> REAL_TIME_TELEMETRY: ACTIVE
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
              HARDWARE <br />
              <span className="text-stroke-1 opacity-20">DIAGNOSTICS</span>
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60 max-w-xl border-l-4 border-white pl-4">
              Analyzing system architecture against 50,000+ title-specific requirement profiles.
            </p>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
              GAMESPEC_GUARD_OS <br /> NODE_84920_READY
            </div>
          </div>
        </div>

        {/* Main Diagnostic Area - Positioned extremely high for SEO & UX */}
        <div className="relative z-20">
          <SpecAnalyzer />
        </div>

        {/* Utility Grid */}
        <div className="grid md:grid-cols-3 gap-0 border-4 border-white bg-black">
          <div className="p-10 space-y-6 border-r-4 border-white hover:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <Globe className="w-8 h-8" />
              <h3 className="text-3xl font-black italic uppercase tracking-tighter">NETWORK</h3>
            </div>
            <p className="text-[10px] font-bold uppercase opacity-60 leading-relaxed">
              Global requirement syncing complete. Local cache updated with Cyberpunk 2.1 & Wukong benchmarks.
            </p>
            <Button variant="outline" className="w-full rounded-none border-2 border-white font-black text-[10px] uppercase h-12">SYNC_NODES</Button>
          </div>

          <div className="p-10 space-y-6 border-r-4 border-white bg-white text-black">
            <div className="flex items-center gap-4">
              <Star className="w-8 h-8 fill-black" />
              <h3 className="text-3xl font-black italic uppercase tracking-tighter">UPGRADES</h3>
            </div>
            <p className="text-[10px] font-bold uppercase opacity-80 leading-relaxed">
              Detected CPU bottlenecking in DX12 sessions. Protocol 4.0 suggested for node optimization.
            </p>
            <Button className="w-full rounded-none bg-black text-white font-black text-[10px] uppercase h-12">VIEW_SUGGESTIONS</Button>
          </div>

          <div className="p-10 space-y-6 hover:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <ShieldAlert className="w-8 h-8" />
              <h3 className="text-3xl font-black italic uppercase tracking-tighter">SECURITY</h3>
            </div>
            <p className="text-[10px] font-bold uppercase opacity-60 leading-relaxed">
              Guard Protocol 3.0 protecting hardware during peak stress analysis. Firewall stability at 99.9%.
            </p>
            <Button variant="outline" className="w-full rounded-none border-2 border-white font-black text-[10px] uppercase h-12">PROTOCOL_DUMP</Button>
          </div>
        </div>

        <div className="flex justify-center pt-10">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20 text-white animate-pulse">
            GAMESPEC_GUARD_OS // BUILD_V3.0.42_STABLE
          </div>
        </div>
      </main>
    </div>
  );
}
