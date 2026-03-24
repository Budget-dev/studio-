'use client';

import Link from 'next/link';
import { Shield, User, Terminal, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] border-b-4 border-foreground bg-background/95 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Shield className="w-8 h-8 text-foreground group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
          <span className="font-headline text-xl font-black tracking-tighter italic">GUARD_OS</span>
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-muted-foreground transition-colors">Home</Link>
            <Link href="/analyzer" className="hover:text-muted-foreground transition-colors flex items-center gap-2">
              <Terminal className="w-3 h-3" />
              Analyzer
            </Link>
            <Link href="/chat" className="hover:text-muted-foreground transition-colors flex items-center gap-2">
              <MessageSquare className="w-3 h-3" />
              Chat_Guide
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/analyzer">
              <Button variant="outline" size="sm" className="font-headline uppercase tracking-tighter border-2 border-foreground rounded-none font-black hover:bg-foreground hover:text-background transition-all">
                <User className="w-4 h-4 mr-2" />
                DASHBOARD
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
