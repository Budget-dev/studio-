'use client';

import React from 'react';
import { 
  Terminal, 
  Cpu, 
  Activity, 
  LayoutDashboard, 
  History, 
  Settings, 
  LogOut, 
  Cloud, 
  Zap, 
  Star,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Navigation } from '@/components/Navigation';

export default function AnalyzerMainPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Navigation />
      
      <main className="pt-24 pb-20 px-6 lg:px-12 max-w-[1400px] mx-auto space-y-12">
        {/* Urgent Header Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 animate-pulse text-foreground" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">SYSTEM_STATUS: NOMINAL // PRO_PROTOCOL_V3</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] mb-4">
            HARDWARE_AUDIT <br />
            <span className="text-stroke-1 opacity-10">COMMAND_CENTRE</span>
          </h1>
          
          <div className="max-w-2xl border-l-8 border-foreground pl-8 py-2">
            <p className="font-bold text-xl leading-tight uppercase">
              Input your system telemetry. Our protocol maps your architecture against software requirements with 99.9% precision.
            </p>
          </div>
        </div>

        {/* Diagnostic Entry - Moved high up */}
        <div className="relative z-10">
          <SpecAnalyzer />
        </div>

        {/* Quick Stats Grid */}
        <div className="grid md:grid-cols-3 gap-0 border-4 border-foreground">
          <div className="p-10 space-y-6 border-r-4 border-foreground bg-secondary/20 hover:bg-foreground hover:text-background transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-3 border-2 border-foreground group-hover:border-background">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">Recent_Log</h3>
            </div>
            <p className="text-xs font-bold uppercase tracking-tight opacity-60 group-hover:opacity-100">Audit session ID #84920 completed. RTX 3080 optimization ready.</p>
            <Button variant="outline" className="w-full rounded-none border-2 border-foreground font-black text-[10px] uppercase tracking-widest group-hover:bg-background group-hover:text-foreground">
              VIEW_PROTOCOL_DUMP
            </Button>
          </div>

          <div className="p-10 space-y-6 border-r-4 border-foreground bg-foreground text-background">
            <div className="flex items-center gap-4">
              <div className="p-3 border-2 border-background">
                <Star className="w-6 h-6 fill-current animate-bounce" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">Upgrade_Notice</h3>
            </div>
            <p className="text-xs font-bold uppercase tracking-tight opacity-80">Cyberpunk 2077 v2.1 requires DLSS 3.5. System needs node update.</p>
            <Button className="w-full rounded-none bg-background text-foreground font-black text-[10px] uppercase tracking-widest hover:invert">
              RESOLVE_NODES
            </Button>
          </div>

          <div className="p-10 space-y-6 bg-secondary/10 hover:bg-foreground hover:text-background transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-3 border-2 border-foreground group-hover:border-background">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">Oversight</h3>
            </div>
            <p className="text-xs font-bold uppercase tracking-tight opacity-60 group-hover:opacity-100">Thermal throttling detected in previous session. Optimize curves.</p>
            <Button variant="outline" className="w-full rounded-none border-2 border-foreground font-black text-[10px] uppercase tracking-widest group-hover:bg-background group-hover:text-foreground">
              DIAGNOSE_THERMALS
            </Button>
          </div>
        </div>
      </main>

      <footer className="p-10 border-t-4 border-foreground bg-secondary/30 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-[1400px] mx-auto w-full">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
            GAMESPEC_GUARD_OS // BUILD_V3.0.42_STABLE
          </div>
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
            <a href="#" className="hover:opacity-100 hover:tracking-[0.3em] transition-all">Protocol_Docs</a>
            <a href="#" className="hover:opacity-100 hover:tracking-[0.3em] transition-all">Network_Status</a>
            <a href="#" className="hover:opacity-100 hover:tracking-[0.3em] transition-all">Bypass_Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
