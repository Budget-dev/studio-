'use client';

import React from "react"
import Link from "next/link"
import { ArrowRight, Star, Shield, Zap, Terminal, Github, Activity, HardDrive, Gamepad2, Globe as GlobeIcon, Cloud } from "lucide-react"
import { Navigation } from "@/components/Navigation"
import { SpecAnalyzer } from "@/components/SpecAnalyzer"
import { Globe } from "@/components/Globe"
import { LogoCloud } from "@/components/LogoCloud"
import { PricingSection } from "@/components/PricingSection"
import { BeamsBackground } from "@/components/BeamsBackground"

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

      <Navigation />

      <main className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-24 pb-24 space-y-16">
        <div className="max-w-4xl space-y-12">
          <div className="inline-flex items-center border-2 border-white/10 bg-white/5 backdrop-blur-xl px-6 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/90 font-headline italic">
            <Gamepad2 className="mr-3 h-4 w-4 text-white" />
            COMPATIBILITY_PROTOCOL_V3.0
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85]">
            CAN YOUR PC <br />
            <span className="text-stroke-1 opacity-30">RUN IT?</span>
          </h1>

          <p className="text-xl md:text-2xl font-bold border-l-8 border-white pl-8 max-w-2xl leading-tight">
            The ultimate AI-driven hardware analysis tool. Paste your specs, pick a game, and get a definitive compatibility verdict in seconds.
          </p>

          <div className="flex flex-wrap gap-8 pt-4">
            <div className="flex items-center gap-3">
              <Terminal className="w-5 h-5" />
              <span className="font-headline uppercase text-xs font-bold tracking-widest opacity-60 text-white">Spec_Audit</span>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5" />
              <span className="font-headline uppercase text-xs font-bold tracking-widest opacity-60 text-white">Instant_Check</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5" />
              <span className="font-headline uppercase text-xs font-bold tracking-widest opacity-60 text-white">Game_Match</span>
            </div>
          </div>
        </div>

        <section id="analyzer" className="relative z-20">
          <SpecAnalyzer />
        </section>

        <section className="bg-white text-black py-24 -mx-6 lg:-mx-8 px-6 lg:px-8 border-y-8 border-black">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center bg-black text-white px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] font-headline">
                  NETWORK_STATUS: GLOBAL_OVERRIDE
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.85]">
                  WE HAVE 1 MILLION <br />
                  <span className="text-gray-300">USER NODES</span>
                </h2>
                <p className="text-xl font-bold leading-tight max-w-xl">
                  We have 1 million users globally checking hardware health and leveraging our world-class cloud infrastructure for peak performance.
                </p>
                <div className="grid grid-cols-2 gap-8 border-t-2 border-black pt-8">
                  <div>
                    <div className="text-4xl font-black italic tracking-tighter">#1 WORLDWIDE</div>
                    <div className="text-[10px] uppercase font-bold opacity-40 tracking-widest">Market Position</div>
                  </div>
                  <div>
                    <div className="text-4xl font-black italic tracking-tighter">MIN_PRICE</div>
                    <div className="text-[10px] uppercase font-bold opacity-40 tracking-widest">Cost Analysis</div>
                  </div>
                </div>
              </div>
              <div className="relative group flex items-center justify-center">
                <div className="w-full max-w-[600px] aspect-square">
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

      <footer className="relative z-10 border-t-4 border-white/10 py-12 bg-black/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-headline font-black text-xl italic text-white">GAMESPEC_GUARD</h4>
            <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-40 text-white">© 2024 TERMINAL_HARDWARE_SYSTEMS</p>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] opacity-60 text-white">
            <Link href="/about" className="hover:opacity-100 transition-opacity">About</Link>
            <Link href="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
            <Link href="/cloud" className="hover:opacity-100 transition-opacity">Cloud Console</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
