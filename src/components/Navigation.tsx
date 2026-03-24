
'use client';

import Link from 'next/link';
import { Shield, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-foreground" strokeWidth={2.5} />
          <span className="font-headline text-xl font-bold tracking-tighter">GAMESPEC GUARD</span>
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-widest">
            <Link href="/" className="hover:text-muted-foreground transition-colors">Analyzer</Link>
            <Link href="/cloud" className="hover:text-muted-foreground transition-colors">Cloud Console</Link>
            <Link href="/trials" className="hover:text-muted-foreground transition-colors">Trials</Link>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="font-headline uppercase tracking-tighter border-2">
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
