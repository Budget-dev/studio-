'use client';

import React from "react"
import Link from "next/link"
import { Zap, Terminal, Star, Gamepad2 } from "lucide-react"
import { Navigation } from "@/components/Navigation"
import { SpecAnalyzer } from "@/components/SpecAnalyzer"
import { Globe } from "@/components/Globe"
import { LogoCloud } from "@/components/LogoCloud"
import { PricingSection } from "@/components/PricingSection"
import { BeamsBackground } from "@/components/BeamsBackground"
import { motion } from "framer-motion"

export default function Home() {
  const logos = [
    { alt: "NVIDIA" },
    { alt: "INTEL" },
    { alt: "AMD" },
    { alt: "RAZER" },
    { alt: "ASUS" },
    { alt: "LOGITECH" },
    { alt: "CORSAIR" },
    { alt: "GIGABYTE" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white font-body">
      <BeamsBackground />

      <main className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 pt-12 md:pt-24 pb-24 space-y-12 md:space-y-24">
        {/* High-Impact Hero Section */}
        <div className="max-w-4xl space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center border-2 border-white/10 bg-white/5 backdrop-blur-xl px-4 md:px-6 py-2 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/90 font-headline italic"
          >
            <Gamepad2 className="mr-3 h-3 w-3 md:h-4 md:w-4 text-white" />
            COMPATIBILITY_PROTOCOL_V3.0_LIVE
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85]"
          >
            CAN YOUR PC <br />
            <span className="text-stroke-1 opacity-30">RUN IT?</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl font-bold border-l-8 border-white pl-6 md:pl-8 max-w-2xl leading-tight italic"
          >
            The ultimate AI-driven hardware analysis tool. Paste your specs, pick a game, and get a definitive compatibility verdict in seconds.
          </motion.p>

          <div className="flex flex-wrap gap-4 md:gap-8 pt-4">
            {[
              { icon: Terminal, label: 'Spec_Audit' },
              { icon: Zap, label: 'Instant_Check' },
              { icon: Star, label: 'Game_Match' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 opacity-60">
                <item.icon className="w-4 h-4" />
                <span className="font-headline uppercase text-[10px] font-bold tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Diagnostic Area */}
        <section id="analyzer" className="relative z-20">
          <SpecAnalyzer />
        </section>

        {/* Trust-Building Stats with Interactive Globe */}
        <section className="bg-white text-black py-16 md:py-24 -mx-4 md:-mx-8 px-4 md:px-8 border-y-8 border-black">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center bg-black text-white px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline">
                  NETWORK_STATUS: GLOBAL_OVERRIDE
                </div>
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.85]">
                  WE HAVE 1M+ <br />
                  <span className="text-gray-300">USER NODES</span>
                </h2>
                <p className="text-lg font-bold leading-tight max-w-xl uppercase tracking-tight">
                  High-performance hardware health checks for the worldwide gaming consortium.
                </p>
                <div className="grid grid-cols-2 gap-4 md:gap-8 border-t-2 border-black pt-8">
                  <div>
                    <div className="text-2xl md:text-4xl font-black italic tracking-tighter">#1 WORLDWIDE</div>
                    <div className="text-[9px] uppercase font-bold opacity-40 tracking-widest">Market Position</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-4xl font-black italic tracking-tighter">NODE_SYNC</div>
                    <div className="text-[9px] uppercase font-bold opacity-40 tracking-widest">Active Uplinks</div>
                  </div>
                </div>
              </div>
              <div className="relative group flex items-center justify-center">
                <div className="w-full max-w-[500px] aspect-square">
                  <Globe 
                    className="w-full h-full"
                    dark={0}
                    baseColor={[1, 1, 1]}
                    markerColor={[0, 0, 0]}
                    glowColor={[0.9, 0.9, 0.9]}
                    markers={[
                      { id: '1', location: [37.7749, -122.4194], label: 'SAN_FRANCISCO' },
                      { id: '2', location: [51.5074, -0.1278], label: 'LONDON' },
                      { id: '3', location: [35.6762, 139.6503], label: 'TOKYO' },
                      { id: '4', location: [28.6139, 77.2090], label: 'NEW_DELHI' },
                      { id: '5', location: [-33.8688, 151.2093], label: 'SYDNEY' },
                      { id: '6', location: [25.2048, 55.2708], label: 'DUBAI' }
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing">
          <PricingSection />
        </section>

        <LogoCloud logos={logos} />
      </main>

      <footer className="relative z-10 border-t-4 border-white/10 py-12 bg-black/50 backdrop-blur-sm px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left space-y-2">
            <h4 className="font-headline font-black text-2xl italic text-white tracking-tighter">GAMESPEC_GUARD</h4>
            <p className="text-[9px] uppercase font-black tracking-[0.3em] opacity-30 text-white">© 2024 TERMINAL_HARDWARE_SYSTEMS // NODE_84920</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-[10px] font-black uppercase tracking-[0.2em] opacity-40 text-white">
            <Link href="/about" className="hover:opacity-100 transition-opacity">About</Link>
            <Link href="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
            <Link href="/cloud" className="hover:opacity-100 transition-opacity">Cloud Console</Link>
            <Link href="/analyzer" className="hover:opacity-100 transition-opacity">Analyzer</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
