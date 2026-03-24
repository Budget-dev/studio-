'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Menu, Terminal, MessageSquare, Zap, Info, Mail, CreditCard, Cloud } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navigation() {
  const [open, setOpen] = React.useState(false);

  const links = [
    { label: 'Analyzer', href: '/analyzer', icon: Terminal },
    { label: 'Cloud_Nodes', href: '/cloud', icon: Cloud },
    { label: 'Pricing', href: '/#pricing', icon: CreditCard },
    { label: 'Chat_Guide', href: '/chat', icon: MessageSquare },
    { label: 'About', href: '/about', icon: Info },
    { label: 'Contact', href: '/contact', icon: Mail },
  ];

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky top-0 z-[100] w-full border-b-4 border-foreground backdrop-blur-lg">
      <nav className="mx-auto flex h-14 md:h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <Shield className="size-6 md:size-8 text-foreground group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
          <p className="font-headline text-lg md:text-xl font-black tracking-tighter italic uppercase">GUARD_OS</p>
        </Link>
        
        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.label}
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                "font-black uppercase text-[10px] tracking-widest hover:bg-foreground hover:text-background rounded-none px-3"
              )}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/analyzer" className="ml-2">
            <Button className="bg-foreground text-background font-black text-[10px] uppercase tracking-widest rounded-none border-2 border-foreground hover:invert">
              <Zap className="mr-2 size-3 fill-current" /> AUDIT_NOW
            </Button>
          </Link>
        </div>

        <div className="lg:hidden">
          <Button size="icon" variant="outline" onClick={() => setOpen(true)} className="border-2 border-foreground rounded-none h-10 w-10">
            <Menu className="size-6" />
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent side="left" className="bg-black border-r-4 border-white w-[280px] p-0">
              <div className="flex flex-col h-full pt-12 px-6 space-y-6">
                <div className="flex items-center gap-3 pb-8 border-b-2 border-white/10">
                  <Shield className="size-8 text-white" />
                  <p className="font-headline text-xl font-black italic uppercase">GUARD_OS</p>
                </div>
                {links.map((link) => (
                  <Link
                    key={link.label}
                    onClick={() => setOpen(false)}
                    href={link.href}
                    className="flex items-center gap-4 font-black uppercase text-xs tracking-[0.2em] py-3 border-b border-white/5 hover:text-gray-400"
                  >
                    <link.icon className="size-4" /> {link.label}
                  </Link>
                ))}
                <div className="pt-6">
                  <Link href="/analyzer" onClick={() => setOpen(false)}>
                    <Button className="w-full bg-white text-black font-black uppercase text-xs rounded-none h-14 border-4 border-white">
                      INITIATE_AUDIT
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
