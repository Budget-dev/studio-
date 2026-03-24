'use client';

import React from 'react';
import Link from 'next/link';
import { MessageSquareText, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export function ChatFloatingButton() {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="fixed bottom-8 right-8 z-[100]"
    >
      <Link href="/chat">
        <button className="group relative flex h-14 w-14 items-center justify-center border-4 border-foreground bg-background shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0 active:shadow-none">
          <MessageSquareText className="h-6 w-6 text-foreground" />
          <div className="absolute -right-2 -top-2 flex h-5 w-5 animate-bounce items-center justify-center bg-foreground text-background">
            <Zap className="h-3 w-3 fill-current" />
          </div>
          <div className="absolute right-full mr-4 hidden whitespace-nowrap border-2 border-foreground bg-background px-3 py-1 text-[10px] font-black uppercase italic tracking-tighter group-hover:block">
            CHAT_WITH_GUARD_AI
          </div>
        </button>
      </Link>
    </motion.div>
  );
}
