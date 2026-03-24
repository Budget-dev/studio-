'use client';

import React, { use } from 'react';
import { Navigation } from '@/components/Navigation';
import { BeamsBackground } from '@/components/BeamsBackground';
import { cloudNodes } from '../page';
import { notFound } from 'next/navigation';
import { 
  Cpu, 
  HardDrive, 
  ShieldCheck, 
  Activity, 
  Gamepad2, 
  Zap, 
  Terminal, 
  ChevronLeft,
  Server,
  Network,
  Lock,
  ArrowRight,
  TrendingUp,
  Wind
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import NumberFlow from "@number-flow/react";
import Link from 'next/link';

export default function NodeDetailPage({ params }: { params: Promise<{ nodeId: string }> }) {
  const { nodeId } = use(params);
  const node = cloudNodes.find(n => n.id === nodeId);

  if (!node) {
    notFound();
  }

  const performanceMetrics = [
    { label: 'LATENCY', value: '12ms', icon: Network },
    { label: 'UPTIME', value: '99.99%', icon: Activity },
    { label: 'SECURITY', value: 'GUARD_V3', icon: Lock },
    { label: 'PROVISIONING', value: '< 2 MIN', icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      <Navigation />
      
      <main className="relative z-10 pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <Link href="/cloud" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity mb-8">
          <ChevronLeft className="w-4 h-4" /> RETURN_TO_CONSOLE
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Header & Specs */}
          <div className="lg:col-span-2 space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline italic">
                <Server className="mr-3 h-4 w-4" /> NODE_ARCHITECTURE: {node.name}
              </div>
              <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
                {node.name.split('_')[0]} <br />
                <span className="text-stroke-1 opacity-20">{node.name.split('_')[1]}</span>
              </h1>
              <p className="text-xl font-bold border-l-8 border-white pl-8 leading-tight italic max-w-xl">
                {node.description}
              </p>
            </motion.div>

            {/* Detailed Hardware Stats */}
            <div className="grid md:grid-cols-3 gap-0 border-4 border-white bg-black">
              {[
                { icon: Cpu, label: 'COMPUTE_ENGINE', value: node.ram, detail: 'High-Bandwidth DDR5' },
                { icon: HardDrive, label: 'STORAGE_ARRAY', value: node.storage, detail: 'NVMe Gen5 Interface' },
                { icon: ShieldCheck, label: 'GRAPHICS_CORE', value: node.gpu, detail: 'Ray-Tracing Optimized' }
              ].map((spec, i) => (
                <div key={i} className="p-10 border-r-4 last:border-r-0 border-white hover:bg-white/5 transition-all group">
                  <spec.icon className="w-10 h-10 mb-6 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all text-white" />
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">{spec.label}</div>
                  <div className="text-3xl font-black italic tracking-tighter uppercase">{spec.value}</div>
                  <div className="text-[8px] font-bold uppercase tracking-widest mt-2 opacity-30">{spec.detail}</div>
                </div>
              ))}
            </div>

            {/* Performance Benchmarks Section */}
            <div className="space-y-10">
              <div className="flex items-center justify-between border-b-4 border-white pb-6">
                <div className="flex items-center gap-4">
                  <Gamepad2 className="w-10 h-10" />
                  <h2 className="text-4xl font-black italic uppercase tracking-tighter leading-none">SUPPORTED_TITLES</h2>
                </div>
                <div className="hidden md:flex items-center gap-3 text-[10px] font-black uppercase tracking-widest opacity-40">
                  <TrendingUp className="w-4 h-4" /> REAL_TIME_FPS_ESTIMATES
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {node.games.map((game, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 border-2 border-white/20 bg-white/5 flex flex-col gap-6 group hover:border-white transition-all relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-2xl font-black italic uppercase tracking-tighter">{game}</span>
                      <div className="text-right">
                        <div className="text-3xl font-black italic">60+</div>
                        <div className="text-[8px] font-black uppercase tracking-widest opacity-40">AVG_FPS</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2 z-10">
                      <div className="flex justify-between text-[8px] font-black uppercase tracking-widest opacity-60">
                        <span>STABILITY</span>
                        <span>99.4%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '94%' }}
                          transition={{ delay: 0.5 + (i * 0.1), duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-white"
                        />
                      </div>
                    </div>

                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Wind className="w-24 h-24 rotate-12" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Pricing & Actions */}
          <div className="space-y-6">
            <div className="p-10 border-4 border-white bg-white text-black space-y-10 sticky top-32 shadow-[20px_20px_0px_0px_rgba(255,255,255,0.1)]">
              <div className="space-y-2">
                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">PROVISIONING_COST</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-7xl font-black italic tracking-tighter leading-none">
                    <NumberFlow value={node.price} format={{ style: 'currency', currency: 'INR', minimumFractionDigits: 0 }} />
                  </span>
                  <span className="text-sm font-black uppercase opacity-60">/MO</span>
                </div>
              </div>

              <div className="space-y-4">
                {performanceMetrics.map((metric, i) => (
                  <div key={i} className="flex items-center justify-between border-b-2 border-black/10 pb-4 last:border-0">
                    <div className="flex items-center gap-3">
                      <metric.icon className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{metric.label}</span>
                    </div>
                    <span className="text-xs font-black italic uppercase">{metric.value}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-4">
                <Button className="w-full h-24 rounded-none bg-black text-white font-black text-2xl italic uppercase tracking-tighter hover:invert transition-all active:translate-x-1 active:translate-y-1 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] group">
                  DEPLOY_NODE <ArrowRight className="ml-4 h-10 w-10 group-hover:translate-x-2 transition-transform" />
                </Button>
                <div className="flex items-center justify-center gap-2 opacity-40">
                  <Lock className="w-3 h-3" />
                  <span className="text-[8px] font-black uppercase tracking-[0.3em]">SECURE_84920_ENCRYPTION</span>
                </div>
              </div>
            </div>

            <div className="p-10 border-4 border-white bg-black/40 backdrop-blur-md italic flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <Terminal className="w-6 h-6 text-white" />
                <span className="text-[10px] font-black uppercase tracking-widest">COMMAND_LOG</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-tight leading-relaxed opacity-60">
                "NO_LOCAL_GPU? NO_PROBLEM_BRO. WE_HAVE_ALLOCATED_THE_VIRTUAL_CORES_FOR_YOUR_ID. DEPLOY_INSTANTLY_AND_DOMINATE_THE_SERVER."
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}