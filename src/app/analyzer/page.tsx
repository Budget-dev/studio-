'use client';

import React from 'react';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { Activity, Globe, Star, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BeamsBackground } from '@/components/BeamsBackground';
import { motion } from 'framer-motion';

export default function AnalyzerMainPage() {
  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      
      <main className="relative z-10 pt-10 pb-20 px-4 md:px-12 max-w-7xl mx-auto space-y-8">
        {/* Compact Header optimized for Mobile to avoid pushing content down */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-4 border-white pb-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center bg-white text-black px-3 py-0.5 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] font-headline italic">
              <Activity className="mr-2 h-3 w-3 md:h-4 md:w-4" /> TELEMETRY_ACTIVE
            </div>
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9] text-white">
              HARDWARE <span className="text-stroke-1 opacity-20 block md:inline">AUDIT</span>
            </h1>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
              GAMESPEC_GUARD_OS <br /> BUILD_V3.0.42_STABLE
            </div>
          </div>
        </motion.div>

        {/* Main Diagnostic Area - Extremely high visibility */}
        <section className="relative z-20">
          <SpecAnalyzer />
        </section>

        {/* Tactical Footer Grid */}
        <div className="grid md:grid-cols-3 gap-0 border-2 md:border-4 border-white bg-black">
          <div className="p-6 md:p-10 space-y-4 border-b-2 md:border-b-0 md:border-r-4 border-white hover:bg-white/5 transition-all">
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6" />
              <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter">NETWORK</h3>
            </div>
            <p className="text-[9px] font-bold uppercase opacity-60">Global grid sync complete. Latency stable at 12ms via Node-84920.</p>
            <Button variant="outline" className="w-full rounded-none border-2 border-white font-black text-[9px] uppercase h-10">SYNC_NODES</Button>
          </div>

          <div className="p-6 md:p-10 space-y-4 border-b-2 md:border-b-0 md:border-r-4 border-white bg-white text-black">
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 fill-black" />
              <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter">CLOUD_BYPASS</h3>
            </div>
            <p className="text-[9px] font-bold uppercase opacity-80">Low hardware detected? Deploy a God-Tier Node instantly and bypass local locks.</p>
            <Button className="w-full rounded-none bg-black text-white font-black text-[9px] uppercase h-10">DEPLOY_NOW</Button>
          </div>

          <div className="p-6 md:p-10 space-y-4 hover:bg-white/5 transition-all">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter">SECURITY</h3>
            </div>
            <p className="text-[9px] font-bold uppercase opacity-60">Guard Protocol 3.0 active. Hardware telemetry encrypted via Node-Consortium.</p>
            <Button variant="outline" className="w-full rounded-none border-2 border-white font-black text-[9px] uppercase h-10">VIEW_LOGS</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
