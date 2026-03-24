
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
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function AnalyzerMainPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground font-body">
        {/* App Sidebar */}
        <Sidebar className="border-r-4 border-foreground bg-background" collapsible="icon">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <Terminal className="w-8 h-8" />
              <span className="font-headline font-black text-xl italic tracking-tighter group-data-[collapsible=icon]:hidden">GUARD_OS</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-widest px-4 py-2 opacity-40 group-data-[collapsible=icon]:hidden">Core_Systems</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive className="rounded-none border-l-4 border-foreground h-12">
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="font-black uppercase text-xs tracking-tighter group-data-[collapsible=icon]:hidden">Main_Analyzer</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="rounded-none h-12">
                    <History className="w-5 h-5" />
                    <span className="font-black uppercase text-xs tracking-tighter group-data-[collapsible=icon]:hidden">Audit_History</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="rounded-none h-12">
                    <Cloud className="w-5 h-5" />
                    <span className="font-black uppercase text-xs tracking-tighter group-data-[collapsible=icon]:hidden">Cloud_Nodes</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>

            <SidebarGroup className="mt-auto group-data-[collapsible=icon]:hidden">
              <div className="px-4 py-6">
                <div className="p-6 bg-foreground text-background space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Trial_Credits</p>
                  <div className="space-y-1">
                    <p className="text-3xl font-black italic tracking-tighter">60_REM</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest opacity-60">Daily_Audit_Limit</p>
                  </div>
                  <div className="w-full h-1 bg-background/20">
                    <div className="w-full h-full bg-background" />
                  </div>
                </div>
              </div>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t-2 border-foreground group-data-[collapsible=icon]:p-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="rounded-none opacity-60 hover:opacity-100 h-10">
                  <Settings className="w-4 h-4" />
                  <span className="font-black uppercase text-xs tracking-tighter group-data-[collapsible=icon]:hidden">Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="rounded-none text-destructive hover:bg-destructive hover:text-destructive-foreground h-10">
                  <LogOut className="w-4 h-4" />
                  <span className="font-black uppercase text-xs tracking-tighter group-data-[collapsible=icon]:hidden">Terminate</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b-4 border-foreground flex items-center justify-between px-8 bg-background/80 backdrop-blur-md sticky top-0 z-40">
            <div className="flex items-center gap-6">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-6 w-1 bg-foreground/10" />
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 animate-pulse text-foreground" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">SYSTEM_STATUS: NOMINAL</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-1.5 bg-foreground text-background text-[10px] font-black uppercase italic">
                <Zap className="w-3 h-3 fill-current" /> PRO_PROTOCOL_V3
              </div>
            </div>
          </header>

          <main className="flex-1 p-8 lg:p-16 overflow-y-auto space-y-20 max-w-[1600px] mx-auto w-full">
            {/* Page Header */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] mb-4">
                HARDWARE_AUDIT <br />
                <span className="text-stroke-1 opacity-10">COMMAND_CENTRE</span>
              </h1>
              <div className="max-w-2xl border-l-8 border-foreground pl-8 py-2">
                <p className="font-bold text-xl leading-tight uppercase">
                  Input your system telemetry. Our Gemini 1.5 Flash protocol will map your architecture against software requirements with 99.9% precision.
                </p>
              </div>
            </div>

            {/* Main Tool */}
            <div className="relative">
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

          <footer className="p-10 border-t-4 border-foreground bg-secondary/30">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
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
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
