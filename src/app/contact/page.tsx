'use client';

import React from 'react';
import { Navigation } from '@/components/Navigation';
import { BeamsBackground } from '@/components/BeamsBackground';
import { Mail, MessageCircle, Globe, Terminal, Send, Activity, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white font-body relative overflow-hidden">
      <BeamsBackground />
      <Navigation />
      
      <main className="relative z-10 pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-8 border-white pb-10 mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline italic">
              <Activity className="mr-3 h-4 w-4" /> UPLINK_CHANNELS: READY
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
              COMMAND <br />
              <span className="text-stroke-1 opacity-20">UPLINK</span>
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60 max-w-xl border-l-4 border-white pl-4">
              Direct connection to GameSpec Command. Priority response for Node Operators and Guard users.
            </p>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
              UPLINK_84920_ENCRYPTED <br /> SYSTEM_NOMINAL
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="space-y-6">
            {[
              { icon: Mail, label: 'COMMAND_EMAIL', value: 'uplink@gamespecguard.os', sub: '24hr response time' },
              { icon: MessageCircle, label: 'BRO_CHAT_SUPPORT', value: 'Active via Chat Page', sub: 'Real-time telemetry' },
              { icon: Globe, label: 'GLOBAL_NODES', value: '180+ Locations', sub: 'Network operations' }
            ].map((method, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border-4 border-white bg-white/5 hover:bg-white/10 transition-all group"
              >
                <method.icon className="w-8 h-8 mb-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">{method.label}</div>
                <div className="text-xl font-black italic tracking-tighter uppercase">{method.value}</div>
                <div className="text-[10px] font-black uppercase tracking-tighter mt-1 opacity-40">{method.sub}</div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-10 border-4 border-white bg-black/40 backdrop-blur-md space-y-8 relative overflow-hidden shadow-2xl">
              <div className="scanline opacity-10" />
              <div className="flex items-center gap-3">
                <Terminal className="w-8 h-8" />
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">DATA_TRANSMISSION</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">OPERATOR_ID</label>
                  <Input 
                    placeholder="ENTER_YOUR_NAME" 
                    className="rounded-none border-4 border-white bg-black h-16 font-headline text-xl font-black italic placeholder:opacity-20 focus-visible:ring-0 uppercase tracking-tighter px-6"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">SYNC_EMAIL</label>
                  <Input 
                    placeholder="ENTER_YOUR_EMAIL" 
                    className="rounded-none border-4 border-white bg-black h-16 font-headline text-xl font-black italic placeholder:opacity-20 focus-visible:ring-0 uppercase tracking-tighter px-6"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">TRANSMISSION_PAYLOAD</label>
                <Textarea 
                  placeholder="DESCRIBE_YOUR_HARDWARE_OR_SERVICE_QUERY..." 
                  className="rounded-none border-4 border-white bg-black min-h-[200px] font-mono text-xs placeholder:opacity-20 leading-relaxed focus-visible:ring-0 resize-none uppercase p-6"
                />
              </div>

              <Button className="w-full h-20 rounded-none bg-white text-black border-4 border-white font-black text-2xl italic uppercase tracking-tighter hover:invert transition-all active:translate-x-1 active:translate-y-1 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]">
                <Send className="mr-4 h-8 w-8" />
                EXECUTE_UPLINK
              </Button>
            </div>

            <div className="flex items-center gap-4 justify-center py-6 border-t-2 border-white/20">
              <ShieldCheck className="w-5 h-5 opacity-40" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">ENCRYPTION_LAYER_84920_ACTIVE</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
