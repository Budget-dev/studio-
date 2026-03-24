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
  ArrowRight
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
                <Server className="mr-3 h-4 w-4" /> NODE_TYPE: {node.name}
              </div>
              <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
                {node.name.split('_')[0]} <br />
                <span className="text-stroke-1 opacity-20">{node.name.split('_')[1]}</span>
              </h1>
              <p className="text-xl font-bold border-l-8 border-white pl-8 leading-tight italic max-w-xl">
                {node.description}
              </p>
            </motion.div>

            {/* Hardware Grid */}
            <div className="grid md:grid-cols-3 gap-0 border-4 border-white bg-black">
              {[
                { icon: Cpu, label: 'COMPUTE', value: node.ram },
                { icon: HardDrive, label: 'STORAGE', value: node.storage },
                { icon: ShieldCheck, label: 'GRAPHICS', value: node.gpu }
              ].map((spec, i) => (
                <div key={i} className="p-10 border-r-4 last:border-r-0 border-white hover:bg-white/5 transition-all">
                  <spec.icon className="w-8 h-8 mb-4 opacity-40" />
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">{spec.label}</div>
                  <div className="text-2xl font-black italic tracking-tighter uppercase">{spec.value}</div>
                </div>
              ))}
            </div>

            {/* Gaming Benchmarks */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <Gamepad2 className="w-10 h-10" />
                <h2 className="text-4xl font-black italic uppercase tracking-tighter leading-none">PEAK_PERFORMANCE</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {node.games.map((game, i) => (
                  <div key={i} className="p-6 border-2 border-white/20 bg-white/5 flex items-center justify-between group hover:border-white transition-all">
                    <span className="text-lg font-black italic uppercase tracking-tighter">{game}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-12 bg-white/20 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                          className="h-full bg-white"
                        />
                      </div>
                      <span className="text-[10px] font-black">60+ FPS</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing & Deployment */}
          <div className="space-y-6">
            <div className="p-10 border-4 border-white bg-white text-black space-y-8 sticky top-32">
              <div className="space-y-2">
                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">SUBSCRIPTION_PLAN</div>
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

              <Button className="w-full h-20 rounded-none bg-black text-white font-black text-2xl italic uppercase tracking-tighter hover:invert transition-all active:translate-x-1 active:translate-y-1 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]">
                DEPLOY_NODE_NOW <ArrowRight className="ml-4 h-8 w-8" />
              </Button>
              
              <div className="text-center">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] opacity-40">ENCRYPTED_84920_PAYMENT_GATEWAY</p>
              </div>
            </div>

            <div className="p-8 border-4 border-white bg-black/40 backdrop-blur-md italic flex items-center gap-4">
              <Terminal className="w-6 h-6" />
              <p className="text-[10px] font-black uppercase tracking-tight leading-none opacity-60">
                "NO_HARDWARE? NO_PROBLEM_BRO. WE_GOT_YOU_SYNCED."
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}