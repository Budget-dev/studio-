
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal, 
  Send, 
  Cpu, 
  Bot,
  User as UserIcon,
  Loader2,
  ShoppingCart,
  Zap,
  Cloud,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { chatWithSupport, type ChatSupportOutput } from '@/ai/flows/chat-support-flow';
import { cn } from '@/lib/utils';
import { Navigation } from '@/components/Navigation';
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

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: result.reply,
        data: result
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'ERROR: Uplink disrupted. Hardware telemetry failed.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white font-body overflow-hidden">
      <BeamsBackground />
      <Navigation />
      
      <main className="relative z-10 flex-1 mt-16 overflow-hidden flex flex-col max-w-5xl mx-auto w-full border-x-4 border-white/20 bg-black/40 backdrop-blur-md shadow-2xl">
        <div className="scanline opacity-10" />
        
        {/* Chat Header Status */}
        <div className="p-4 border-b-4 border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">GUARD_AI: ONLINE</span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 italic">
            BRO_PROTOCOL_ACTIVE
          </div>
        </div>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 md:p-10 space-y-12 scroll-smooth"
        >
          <AnimatePresence mode="popLayout">
            {messages.map((msg, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex gap-6",
                  msg.role === 'user' ? "flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "h-12 w-12 flex-shrink-0 border-2 border-white flex items-center justify-center",
                  msg.role === 'assistant' ? "bg-white text-black" : "bg-black text-white"
                )}>
                  {msg.role === 'assistant' ? <Bot className="h-6 w-6" /> : <UserIcon className="h-6 w-6" />}
                </div>
                
                <div className={cn("space-y-6 max-w-[85%]", msg.role === 'user' ? "text-right" : "")}>
                  <div className={cn(
                    "p-6 border-4 border-white shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] transition-all",
                    msg.role === 'assistant' ? "bg-black/80" : "bg-white/5 italic"
                  )}>
                    <p className={cn(
                      "font-bold uppercase tracking-tight leading-relaxed",
                      msg.role === 'assistant' ? "text-sm" : "text-lg"
                    )}>
                      {msg.content}
                    </p>
                  </div>

                  {/* Verdict & Cheer Up Animation */}
                  {msg.data?.verdict && (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={cn(
                        "p-6 border-4 flex items-center gap-6",
                        msg.data.verdict.isCompatible ? "border-green-500 bg-green-500/10" : "border-red-500 bg-red-500/10"
                      )}
                    >
                      {msg.data.verdict.isCompatible ? <CheckCircle2 className="w-10 h-10 text-green-500" /> : <XCircle className="w-10 h-10 text-red-500" />}
                      <div>
                        <h4 className="font-black italic uppercase text-2xl tracking-tighter">{msg.data.verdict.status}</h4>
                        <p className="text-[10px] font-bold uppercase opacity-60 tracking-widest">{msg.data.verdict.message}</p>
                      </div>
                    </motion.div>
                  )}

                  {msg.data?.cheerUpMessage && (
                    <motion.div 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="p-4 border-l-8 border-white bg-white/5 flex items-center gap-4 italic"
                    >
                      <Heart className="w-5 h-5 fill-white text-white animate-pulse" />
                      <p className="text-xs font-black uppercase tracking-tight">"{msg.data.cheerUpMessage}"</p>
                    </motion.div>
                  )}

                  {/* AI Specific Data: Suggestions & Products */}
                  {msg.data?.recommendedProducts && msg.data.recommendedProducts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {msg.data.recommendedProducts.map((prod, pi) => (
                        <div key={pi} className="p-4 border-2 border-white bg-white text-black text-left group hover:invert transition-all">
                          <div className="flex items-center justify-between mb-2">
                            <ShoppingCart className="h-4 w-4" />
                            <span className="text-[8px] font-black uppercase tracking-widest">UPGRADE_PROTOCOL</span>
                          </div>
                          <h4 className="font-black uppercase italic text-xs mb-1">{prod.name}</h4>
                          <p className="text-[10px] font-bold leading-tight opacity-70 mb-3">{prod.reason}</p>
                          <Button size="sm" className="w-full rounded-none bg-black text-white h-8 font-black text-[9px] uppercase tracking-tighter">
                            BUY_VIA_GUARD_LINK
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Cloud Node CTA if not compatible */}
                  {msg.data?.verdict && !msg.data.verdict.isCompatible && (
                    <motion.div 
                      animate={{ y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="p-6 border-4 border-white bg-white text-black space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <Cloud className="w-8 h-8 animate-bounce" />
                        <h3 className="text-2xl font-black italic uppercase tracking-tighter leading-none">PLAY ANYWHERE</h3>
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest">DON'T WORRY ABOUT SPECS. USE OUR CLOUD NODES.</p>
                      <Button className="w-full h-12 bg-black text-white font-black uppercase tracking-widest text-[10px] rounded-none hover:invert">
                        ACTIVATE_INSTANT_PLAY
                      </Button>
                    </motion.div>
                  )}

                  {msg.data?.suggestions && (
                    <div className={cn("flex flex-wrap gap-2", msg.role === 'user' ? "justify-end" : "")}>
                      {msg.data.suggestions.map((sug, si) => (
                        <button 
                          key={si}
                          onClick={() => setInput(sug)}
                          className="text-[9px] font-black uppercase border-2 border-white px-3 py-1 bg-black hover:bg-white hover:text-black transition-colors"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <div className="flex gap-6">
              <div className="h-12 w-12 border-2 border-white bg-white text-black flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
              <div className="p-4 border-2 border-white italic text-xs font-black uppercase animate-pulse">
                UPLINKING_TO_BRO_SERVER...
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-8 border-t-4 border-white/10 bg-black">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Input 
                placeholder="DESCRIBE_PC_OR_PASTE_SPECS..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="h-20 rounded-none border-4 border-white bg-black font-black text-2xl italic uppercase tracking-tighter px-8 focus-visible:ring-0 placeholder:opacity-20"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase opacity-20 pointer-events-none hidden md:block">
                SEND_UPLINK
              </div>
            </div>
            <Button 
              onClick={handleSend}
              disabled={isLoading}
              className="h-20 w-24 rounded-none bg-white text-black border-4 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:bg-white/90 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <Send className="h-10 w-10" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
