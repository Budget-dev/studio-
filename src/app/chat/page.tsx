'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot,
  User as UserIcon,
  Loader2,
  ShoppingCart,
  Cloud,
  CheckCircle2,
  XCircle,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { chatWithSupport, type ChatSupportOutput } from '@/ai/flows/chat-support-flow';
import { cn } from '@/lib/utils';
import { BeamsBackground } from '@/components/BeamsBackground';
import { motion, AnimatePresence } from 'framer-motion';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  data?: ChatSupportOutput;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'SYSTEM_READY: I am your GameSpec Guard guide. Paste your specs, mention a game, or ask about our Cloud Nodes. We got you, bro.' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const result = await chatWithSupport({
        message: userMsg,
        history: messages.map(m => ({ role: m.role, content: m.content }))
      });
      setMessages(prev => [...prev, { role: 'assistant', content: result.reply, data: result }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'SYSTEM_ERROR: Uplink disrupted, bro.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-black text-white font-body overflow-hidden relative">
      <BeamsBackground />
      <main className="relative z-10 flex-1 flex flex-col max-w-4xl mx-auto w-full border-x-2 md:border-x-4 border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl">
        <div className="p-3 border-b-2 border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-widest">GUARD_AI: LIVE_UPLINK</span>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest opacity-40">BRO_PROTOCOL_V3</span>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth">
          <AnimatePresence mode="popLayout">
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cn("flex gap-4", msg.role === 'user' ? "flex-row-reverse" : "")}>
                <div className={cn("h-10 w-10 flex-shrink-0 border-2 border-white flex items-center justify-center", msg.role === 'assistant' ? "bg-white text-black" : "bg-black text-white")}>
                  {msg.role === 'assistant' ? <Bot className="h-5 w-5" /> : <UserIcon className="h-5 w-5" />}
                </div>
                <div className={cn("space-y-4 max-w-[85%]", msg.role === 'user' ? "text-right" : "")}>
                  <div className={cn("p-4 border-2 md:border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]", msg.role === 'assistant' ? "bg-black/90" : "bg-white/5 italic")}>
                    <p className="text-xs md:text-sm font-bold uppercase tracking-tight leading-relaxed">{msg.content}</p>
                  </div>

                  {msg.data?.verdict && (
                    <div className={cn("p-4 border-4 flex items-center gap-4", msg.data.verdict.isCompatible ? "border-green-500 bg-green-500/10" : "border-red-500 bg-red-500/10")}>
                      {msg.data.verdict.isCompatible ? <CheckCircle2 className="w-8 h-8 text-green-500" /> : <XCircle className="w-8 h-8 text-red-500" />}
                      <div><h4 className="font-black italic uppercase text-lg">{msg.data.verdict.status}</h4><p className="text-[8px] font-bold opacity-60 uppercase">{msg.data.verdict.message}</p></div>
                    </div>
                  )}

                  {msg.data?.recommendedProducts && msg.data.recommendedProducts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {msg.data.recommendedProducts.map((prod, pi) => (
                        <div key={pi} className="p-3 border-2 border-white bg-white text-black">
                          <h4 className="font-black uppercase italic text-[10px]">{prod.name}</h4>
                          <p className="text-[9px] font-bold opacity-70 mb-2">{prod.reason}</p>
                          <Button size="sm" className="w-full rounded-none bg-black text-white h-7 font-black text-[8px] uppercase">BUY_UPGRADE</Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.data?.verdict && !msg.data.verdict.isCompatible && (
                    <div className="p-4 border-4 border-white bg-white text-black space-y-2">
                      <div className="flex items-center gap-2"><Cloud className="w-6 h-6 animate-bounce" /><h3 className="text-xl font-black italic uppercase">BYPASS_LOCAL</h3></div>
                      <p className="text-[9px] font-black uppercase">Switch to Cloud Nodes and dominate. No hardware needed.</p>
                      <Button className="w-full h-10 bg-black text-white font-black uppercase tracking-widest text-[9px] rounded-none">ACTIVATE_CLOUDNODE</Button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && <div className="p-3 border-2 border-white italic text-[10px] font-black uppercase animate-pulse w-fit">SYNCING_BRO_SERVER...</div>}
        </div>

        <div className="p-4 md:p-6 border-t-2 border-white/10 bg-black">
          <div className="flex gap-2">
            <Input 
              placeholder="ASK_ANYTHING_OR_PASTE_SPECS..." 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && handleSend()} 
              className="h-12 md:h-14 rounded-none border-2 md:border-4 border-white bg-black font-black text-sm md:text-lg italic uppercase tracking-tighter"
            />
            <Button onClick={handleSend} disabled={isLoading} className="h-12 md:h-14 w-12 md:w-16 rounded-none bg-white text-black border-2 md:border-4 border-white"><Send className="h-6 w-6" /></Button>
          </div>
        </div>
      </main>
    </div>
  );
}
