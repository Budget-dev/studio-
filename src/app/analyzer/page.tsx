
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
  ShieldAlert
} from 'lucide-react';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function AnalyzerMainPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground font-body">
        {/* App Sidebar */}
        <Sidebar className="border-r-4 border-foreground">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <Terminal className="w-8 h-8" />
              <span className="font-headline font-black text-xl italic tracking-tighter">GUARD_OS</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-widest px-4 py-2 opacity-40">System_Core</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive className="rounded-none border-l-4 border-foreground">
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="font-black uppercase text-xs tracking-tighter">Main_Analyzer</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="rounded-none">
                    <History className="w-4 h-4" />
                    <span className="font-black uppercase text-xs tracking-tighter">Audit_Log</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="rounded-none">
                    <Cloud className="w-4 h-4" />
                    <span className="font-black uppercase text-xs tracking-tighter">Cloud_Nodes</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>

            <SidebarGroup className="mt-8">
              <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-widest px-4 py-2 opacity-40">Hardware_Stats</SidebarGroupLabel>
              <SidebarGroupContent className="px-4 py-2 space-y-4">
                <div className="p-4 bg-secondary border-2 border-foreground space-y-2">
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-50">Trial_Balance</p>
                  <p className="text-2xl font-black italic tracking-tighter">60_CHECKS</p>
                  <div className="w-full h-1 bg-foreground/10">
                    <div className="w-full h-full bg-foreground" />
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t-2 border-foreground">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="rounded-none opacity-60 hover:opacity-100">
                  <Settings className="w-4 h-4" />
                  <span className="font-black uppercase text-xs tracking-tighter">Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="rounded-none text-destructive hover:bg-destructive hover:text-destructive-foreground">
                  <LogOut className="w-4 h-4" />
                  <span className="font-black uppercase text-xs tracking-tighter">Terminate_Session</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b-4 border-foreground flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm sticky top-0 z-40">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-6 w-1 bg-foreground/10" />
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 animate-pulse text-foreground" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">SYSTEM_STATUS: NOMINAL</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-foreground text-background text-[10px] font-black uppercase italic">
                <Zap className="w-3 h-3 fill-current" /> PRO_USER
              </div>
            </div>
          </header>

          <main className="flex-1 p-8 lg:p-12 overflow-y-auto space-y-12">
            {/* Header Section */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
                HARDWARE_AUDIT <br />
                <span className="text-stroke-1 opacity-20">COMMAND_CENTER</span>
              </h1>
              <p className="max-w-2xl font-bold text-lg leading-tight border-l-4 border-foreground pl-6">
                Input your system logs below. Our Gemini 1.5 Flash protocol will map your architecture against target software requirements.
              </p>
            </div>

            {/* Main Tool */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-foreground/5 rounded-none blur-xl group-hover:bg-foreground/10 transition-all duration-500 opacity-0 group-hover:opacity-100" />
              <div className="relative">
                <SpecAnalyzer />
              </div>
            </div>

            {/* Quick Insights Section */}
            <div className="grid md:grid-cols-3 gap-8 pt-12">
              <div className="p-8 border-4 border-foreground bg-secondary/30 space-y-4 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-700">
                  <Cpu className="w-24 h-24" />
                </div>
                <h3 className="font-headline font-black text-xl uppercase italic">Latest_Check</h3>
                <p className="text-sm font-bold opacity-60 uppercase">NVIDIA RTX 3080 detected in previous session. Optimize for 4K?</p>
                <Button variant="outline" className="w-full rounded-none border-2 border-foreground font-black text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-all">
                  VIEW_REPORT
                </Button>
              </div>

              <div className="p-8 border-4 border-foreground bg-foreground text-background space-y-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 fill-current animate-bounce" />
                  <h3 className="font-headline font-black text-xl uppercase italic">UPGRADE_ALERT</h3>
                </div>
                <p className="text-sm font-bold opacity-80 uppercase leading-snug">Black Myth: Wukong is pushing your GPU to its limit. Enable Cloud Boost?</p>
                <Button className="w-full rounded-none bg-background text-foreground font-black text-xs uppercase tracking-widest hover:invert transition-all">
                  ACTIVATE_CLOUD
                </Button>
              </div>

              <div className="p-8 border-4 border-foreground space-y-4 bg-muted/5 group hover:bg-muted/10 transition-colors">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="w-6 h-6" />
                  <h3 className="font-headline font-black text-xl uppercase italic">SECURITY_OVERSIGHT</h3>
                </div>
                <p className="text-sm font-bold opacity-60 uppercase">System temperature logs show minor throttling. Check fan curves.</p>
                <Button variant="ghost" className="w-full rounded-none border-2 border-foreground/20 font-black text-xs uppercase tracking-widest hover:border-foreground transition-all">
                  DIAGNOSTICS
                </Button>
              </div>
            </div>
          </main>

          <footer className="p-8 border-t-4 border-foreground bg-secondary/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
                GAMESPEC_GUARD_OS // V3.0.42_STABLE
              </div>
              <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
                <a href="#" className="hover:opacity-100">Protocol_Docs</a>
                <a href="#" className="hover:opacity-100">Bypass_Security</a>
                <a href="#" className="hover:opacity-100">Node_Status</a>
              </div>
            </div>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
