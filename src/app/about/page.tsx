'use client';

import React from 'react';
import { Navigation } from '@/components/Navigation';
import { BeamsBackground } from '@/components/BeamsBackground';
import { Shield, Users, Globe, Zap, Cpu, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const stats = [
    { label: 'USER_NODES', value: '1M+', icon: Users },
    { label: 'COUNTRIES', value: '180+', icon: Globe },
    { label: 'GAMES_INDEXED', value: '50K+', icon: Zap },
    { label: 'UPTIME', value: '99.9%', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      <Navigation />
      
      <main className="relative z-10 pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline italic">
                <Shield className="mr-3 h-4 w-4" /> MISSION_STATEMENT
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
                WE ARE <br />
                <span className="text-stroke-1 opacity-20">GAMESPEC</span> GUARD
              </h1>
              <p className="text-xl font-bold border-l-8 border-white pl-8 leading-tight italic max-w-xl">
                Born in the server rooms of Node 84920, we believe that high-end gaming shouldn't be locked behind high-end price tags.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, i) => (
                <div key={i} className="p-8 border-4 border-white bg-white/5 hover:bg-white/10 transition-all group">
                  <stat.icon className="w-8 h-8 mb-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                  <div className="text-4xl font-black italic tracking-tighter leading-none">{stat.value}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mt-2">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="space-y-12">
            <div className="p-10 border-4 border-white bg-white text-black space-y-8">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter">OUR_STORY</h2>
              <div className="space-y-6 text-sm font-bold uppercase leading-relaxed tracking-tight">
                <p>
                  In 2022, a group of technical colleagues (the original "bros") realized that hardware requirements were evolving faster than the average gamer's bank account.
                </p>
                <p>
                  We built GameSpec Guard to bridge that gap. First, by providing high-precision AI diagnostics to tell you exactly how to optimize your current rig. Second, by deploying the world's most accessible Cloud Nodes.
                </p>
                <p>
                  Today, we support over 1 million users worldwide, ensuring that if you have a dream to play, we have a node to host you.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t-4 border-black">
                <Cpu className="w-10 h-10" />
                <div>
                  <div className="text-xl font-black italic uppercase">NODE_COMMAND</div>
                  <div className="text-[10px] font-black uppercase opacity-60">Est. 2022 // SYNC_ACTIVE</div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full" />
              <div className="relative border-4 border-white p-12 text-center space-y-4">
                <h3 className="text-6xl font-black italic tracking-tighter">#1</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.5em]">WORLDWIDE_CLOUD_CONSORTIUM</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
