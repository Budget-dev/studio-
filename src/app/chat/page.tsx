'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal, 
  Send, 
  Cpu, 
  Settings, 
  LogOut, 
  LayoutDashboard, 
  History, 
  Cloud, 
  Activity,
  Bot,
  User as UserIcon,
  Loader2,
  ChevronRight,
  ShoppingCart,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { chatWithSupport, type ChatSupportOutput } from '@/ai/flows/chat-support-flow';
import { cn } from '@/lib/utils';
import { Navigation } from '@/components/Navigation';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  data?: ChatSupportOutput;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'SYSTEM_READY: I am your GameSpec Guard guide. Paste your specs or ask about our services (Daily/Weekly/Monthly plans).' 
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
        content: 'ERROR: Uplink disrupted. Please verify your OpenRouter credentials.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body overflow-hidden">
      <Navigation />
      
      <div className="flex-1 mt-16 overflow-hidden flex flex-col relative max-w-5xl mx-auto w-full border-x-4 border-foreground">
        <div className="scanline" />
        
        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 bg-muted/5"
        >
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={cn(
                "flex gap-4",
                msg.role === 'user' ? "flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "h-10 w-10 flex-shrink-0 border-2 border-foreground flex items-center justify-center",
                msg.role === 'assistant' ? "bg-foreground text-background" : "bg-background text-foreground"
              )}>
                {msg.role === 'assistant' ? <Bot className="h-5 w-5" /> : <UserIcon className="h-5 w-5" />}
              </div>
              
              <div className={cn("space-y-4 max-w-[80%]", msg.role === 'user' ? "text-right" : "")}>
                <div className={cn(
                  "p-6 border-4 border-foreground shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
                  msg.role === 'assistant' ? "bg-background" : "bg-secondary/20"
                )}>
                  <p className={cn(
                    "font-bold uppercase tracking-tight leading-relaxed",
                    msg.role === 'assistant' ? "text-sm" : "text-lg italic"
                  )}>
                    {msg.content}
                  </p>
                </div>

                {/* AI Specific Data: Suggestions & Products */}
                {msg.data?.recommendedProducts && msg.data.recommendedProducts.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {msg.data.recommendedProducts.map((prod, pi) => (
                      <div key={pi} className="p-4 border-2 border-foreground bg-foreground text-background text-left">
                        <div className="flex items-center justify-between mb-2">
                          <ShoppingCart className="h-4 w-4" />
                          <span className="text-[8px] font-black uppercase tracking-widest">UPGRADE_FOUND</span>
                        </div>
                        <h4 className="font-black uppercase italic text-xs mb-1">{prod.name}</h4>
                        <p className="text-[10px] font-bold leading-tight opacity-70 mb-3">{prod.reason}</p>
                        <Button size="sm" className="w-full rounded-none bg-background text-foreground h-8 font-black text-[9px] uppercase tracking-tighter">
                          BUY_NOW_PROTOCOL
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {msg.data?.suggestions && (
                  <div className={cn("flex flex-wrap gap-2", msg.role === 'user' ? "justify-end" : "")}>
                    {msg.data.suggestions.map((sug, si) => (
                      <button 
                        key={si}
                        onClick={() => setInput(sug)}
                        className="text-[9px] font-black uppercase border-2 border-foreground px-3 py-1 bg-background hover:bg-foreground hover:text-background transition-colors"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-4">
              <div className="h-10 w-10 border-2 border-foreground bg-foreground text-background flex items-center justify-center">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
              <div className="p-4 border-2 border-foreground italic text-xs font-black uppercase animate-pulse">
                PROCESSING_TELEMETRY...
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t-4 border-foreground bg-background">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Input 
                placeholder="DESCRIBE_YOUR_PC_OR_ASK_GUIDE..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="h-16 rounded-none border-4 border-foreground font-black text-xl italic uppercase tracking-tighter px-6 focus-visible:ring-0 placeholder:opacity-20"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black uppercase opacity-20 pointer-events-none hidden md:block">
                ENTER_TO_SEND
              </div>
            </div>
            <Button 
              onClick={handleSend}
              disabled={isLoading}
              className="h-16 w-20 rounded-none bg-foreground text-background border-4 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:bg-foreground/90 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <Send className="h-8 w-8" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
