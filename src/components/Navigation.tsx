
'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Menu, Terminal, MessageSquare, LayoutDashboard, Zap, Info, Mail, CreditCard, Cloud } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navigation() {
  const [open, setOpen] = React.useState(false);

  const links = [
    {
      label: 'Analyzer',
      href: '/analyzer',
      icon: Terminal,
    },
    {
      label: 'Cloud_Nodes',
      href: '/cloud',
      icon: Cloud,
    },
    {
      label: 'Pricing',
      href: '/#pricing',
      icon: CreditCard,
    },
    {
      label: 'Chat_Guide',
      href: '/chat',
      icon: MessageSquare,
    },
    {
      label: 'About_Us',
      href: '/about',
      icon: Info,
    },
    {
      label: 'Contact',
      href: '/contact',
      icon: Mail,
    },
  ];

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50 w-full border-b-4 border-foreground backdrop-blur-lg">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3 group cursor-pointer">
          <Link href="/" className="flex items-center gap-3">
            <Shield className="size-8 text-foreground group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
            <p className="font-headline text-xl font-black tracking-tighter italic uppercase">GUARD_OS</p>
          </Link>
        </div>
        
        <div className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                "font-black uppercase text-[10px] tracking-widest hover:bg-foreground hover:text-background rounded-none transition-all px-3"
              )}
              href={link.href}
            >
              <link.icon className="mr-2 size-3" />
              {link.label}
            </Link>
          ))}
          <Link href="/analyzer" className="ml-2">
            <Button className="bg-foreground text-background font-black text-[10px] uppercase tracking-widest rounded-none border-2 border-foreground hover:invert transition-all">
              <Zap className="mr-2 size-3 fill-current" />
              INITIATE_AUDIT
            </Button>
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <Button 
              size="icon" 
              variant="outline" 
              onClick={() => setOpen(true)}
              className="border-2 border-foreground rounded-none bg-background text-foreground"
            >
              <Menu className="size-6" />
            </Button>
            <SheetContent
              className="bg-background border-r-4 border-foreground gap-0 backdrop-blur-lg w-[300px]"
              side="left"
            >
              <div className="flex flex-col gap-y-4 pt-12 px-4">
                <div className="flex items-center gap-3 mb-8">
                  <Shield className="size-8 text-foreground" strokeWidth={2.5} />
                  <p className="font-headline text-xl font-black tracking-tighter italic uppercase">GUARD_OS</p>
                </div>
                {links.map((link) => (
                  <Link
                    key={link.label}
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({
                        variant: 'ghost',
                        className: 'justify-start rounded-none font-black uppercase text-xs tracking-widest border-2 border-transparent hover:border-foreground',
                      }),
                    )}
                    href={link.href}
                  >
                    <link.icon className="mr-3 size-4" />
                    {link.label}
                  </Link>
                ))}
                <div className="pt-8">
                  <Link href="/analyzer" onClick={() => setOpen(false)}>
                    <Button className="w-full bg-foreground text-background font-black text-xs uppercase tracking-widest rounded-none border-2 border-foreground hover:invert transition-all h-12">
                      <Zap className="mr-2 size-4 fill-current" />
                      SYSTEM_DASHBOARD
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
