'use client';

import React from 'react';
import { Navigation } from '@/components/Navigation';
import { BeamsBackground } from '@/components/BeamsBackground';
import { Cloud, Cpu, HardDrive, Zap, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import NumberFlow from "@number-flow/react";
import Link from 'next/link';

export const cloudNodes = [
  {
    id: 'node-lite',
    name: 'NODE_LITE',
    ram: '8GB DDR4',
    storage: '1TB NVMe SSD',
    gpu: 'GTX 1650 Eq.',
    price: 149,
    gameCount: '5,000+',
    games: ['GTA V', 'League', 'Valorant'],
    color: 'border-white/20',
    description: 'Perfect for competitive eSports and classic titles. High-efficiency node synchronization.'
  },
  {
    id: 'node-pro',
    name: 'NODE_PRO',
    ram: '16GB DDR4',
    storage: '2TB NVMe SSD',
    gpu: 'RTX 3060 Eq.',
    price: 449,
    gameCount: '25,000+',
    games: ['Cyberpunk 2077', 'Warzone', 'RDR2'],
    color: 'border-white/40',
    popular: true,
    description: 'The standard for modern AAA gaming. Optimized for 1080p Ultra performance.'
  },
  {
    id: 'node-ultra',
    name: 'NODE_ULTRA',
    ram: '32GB DDR5',
    storage: '2TB GEN4 SSD',
    gpu: 'RTX 4070 Eq.',
    price: 899,
    gameCount: '45,000+',
    games: ['Black Myth: Wukong', 'Elden Ring', 'Alan Wake 2'],
    color: 'border-white/60',
    description: 'Unleash 1440p mastery. High-bandwidth DDR5 architecture for seamless streaming.'
  },
  {
    id: 'node-god',
    name: 'NODE_GOD',
    ram: '64GB DDR5',
    storage: '4TB GEN5 SSD',
    gpu: 'RTX 4090 Eq.',
    price: 1499,
    gameCount: 'ALL_TITLES',
    games: ['Flight Sim', 'UE5_Dev', '8K_Gaming'],
    color: 'border-white',
    description: 'The absolute pinnacle of cloud computation. 4K/8K ready. No compromises allowed.'
  }
];

export default function CloudConsolePage() {
  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      <Navigation />
      
      <main className="relative z-10 pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-8 border-white pb-10 mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline italic">
              <Cloud className="mr-3 h-4 w-4" /> VIRTUAL_NODES: SYNCHRONIZED
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
              CLOUD <br />
              <span className="text-stroke-1 opacity-20">CONSOLE</span>
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60 max-w-xl border-l-4 border-white pl-4">
              Deploy high-performance gaming architecture instantly. Bypass local hardware limitations via Node-84920.
            </p>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
              WORLDWIDE_GRID_ACTIVE <br /> LATENCY_STABLE
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cloudNodes.map((node, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 border-4 bg-black/60 backdrop-blur-md flex flex-col justify-between hover:bg-white/5 transition-all group ${node.color} ${node.popular ? 'shadow-[0_0_30px_rgba(255,255,255,0.1)]' : ''}`}
            >
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-none">{node.name}</h3>
                  {node.popular && (
                    <div className="bg-white text-black text-[8px] font-black px-2 py-0.5 uppercase tracking-widest">
                      TOP_NODE
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Cpu className="w-4 h-4 opacity-40" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{node.ram}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <HardDrive className="w-4 h-4 opacity-40" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{node.storage}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 opacity-40" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{node.gpu}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-6 border-t-2 border-white/10">
                  <div className="flex items-center gap-2 text-green-500">
                    <Activity className="w-3 h-3 animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-widest">{node.gameCount} GAMES_SUPPORTED</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {node.games.map((game, gi) => (
                      <span key={gi} className="text-[8px] font-black uppercase border border-white/20 px-2 py-0.5 opacity-40">
                        {game}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-12 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black italic tracking-tighter leading-none">
                    <NumberFlow value={node.price} format={{ style: 'currency', currency: 'INR', minimumFractionDigits: 0 }} />
                  </span>
                  <span className="text-[10px] font-black uppercase opacity-40">/MO</span>
                </div>
                <Link href={`/cloud/${node.id}`}>
                  <Button className="w-full h-14 rounded-none bg-white text-black font-black uppercase tracking-widest text-[10px] hover:bg-white/90">
                    DEPLOY_NODE <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cloud Support CTA */}
        <div className="mt-20 p-12 border-4 border-white bg-white text-black flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter leading-none">NEED CUSTOM_SPEC?</h2>
            <p className="text-sm font-bold uppercase tracking-tight leading-relaxed">
              Our engineering team can provision dedicated node instances for professional development, 8K rendering, or massive server scaling.
            </p>
          </div>
          <Button variant="outline" className="h-20 w-full md:w-80 rounded-none border-4 border-black font-black text-2xl italic uppercase tracking-tighter hover:bg-black hover:text-white transition-all">
            REQUEST_CUSTOM
          </Button>
        </div>

        <div className="flex justify-center pt-20">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-20 text-white animate-pulse">
            GAMESPEC_GRID_OS // NODE_DEPLOYMENT_ACTIVE
          </div>
        </div>
      </main>
    </div>
  );
}