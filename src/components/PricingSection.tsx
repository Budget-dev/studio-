
'use client';

import { motion, useSpring } from "framer-motion";
import React, {
  useState,
  useRef,
  useEffect,
  createContext,
  useContext,
} from "react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { Check, Star as LucideStar, Zap } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// --- INTERACTIVE STARFIELD ---

function Star({
  mousePosition,
  containerRef,
}: {
  mousePosition: { x: number | null; y: number | null };
  containerRef: React.RefObject<HTMLDivElement>;
}) {
  const [initialPos] = useState({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
  });

  const springConfig = { stiffness: 100, damping: 15, mass: 0.1 };
  const springX = useSpring(0, springConfig);
  const springY = useSpring(0, springConfig);

  useEffect(() => {
    if (
      !containerRef.current ||
      mousePosition.x === null ||
      mousePosition.y === null
    ) {
      springX.set(0);
      springY.set(0);
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const starX =
      containerRect.left +
      (parseFloat(initialPos.left) / 100) * containerRect.width;
    const starY =
      containerRect.top +
      (parseFloat(initialPos.top) / 100) * containerRect.height;

    const deltaX = mousePosition.x - starX;
    const deltaY = mousePosition.y - starY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    const radius = 600;

    if (distance < radius) {
      const force = 1 - distance / radius;
      const pullX = deltaX * force * 0.5;
      const pullY = deltaY * force * 0.5;
      springX.set(pullX);
      springY.set(pullY);
    } else {
      springX.set(0);
      springY.set(0);
    }
  }, [mousePosition, initialPos, containerRef, springX, springY]);

  return (
    <motion.div
      className="absolute bg-foreground rounded-full"
      style={{
        top: initialPos.top,
        left: initialPos.left,
        width: `${1 + Math.random() * 2}px`,
        height: `${1 + Math.random() * 2}px`,
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{
        duration: 2 + Math.random() * 3,
        repeat: Infinity,
        delay: Math.random() * 5,
      }}
    />
  );
}

function InteractiveStarfield({
  mousePosition,
  containerRef,
}: {
  mousePosition: { x: number | null; y: number | null };
  containerRef: React.RefObject<HTMLDivElement>;
}) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      {Array.from({ length: 150 }).map((_, i) => (
        <Star
          key={`star-${i}`}
          mousePosition={mousePosition}
          containerRef={containerRef}
        />
      ))}
    </div>
  );
}

// --- PRICING COMPONENT LOGIC ---

interface PricingPlan {
  name: string;
  price: number;
  period: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular?: boolean;
}

interface PricingSectionProps {
  title?: string;
  description?: string;
}

export function PricingSection({
  title = "HARDWARE_AUDIT_PRICING",
  description = "Choose your diagnostic protocol level. High-precision analysis for every budget.",
}: PricingSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{
    x: number | null;
    y: number | null;
  }>({ x: null, y: null });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = event;
    setMousePosition({ x: clientX, y: clientY });
  };

  const plans: PricingPlan[] = [
    {
      name: "Daily_Audit",
      price: 50,
      period: "day",
      description: "Perfect for a single hardware session.",
      features: ["3 AI Audits", "Basic Telemetry", "1 Game Analysis", "Instant Verdict"],
      buttonText: "INITIATE_DAILY",
      href: "/analyzer",
    },
    {
      name: "Weekly_Protocol",
      price: 500,
      period: "week",
      isPopular: true,
      description: "Ideal for system optimization weeks.",
      features: ["Unlimited Audits", "Advanced GPU Sync", "Priority Node Queue", "PDF Report Dump", "24/7 Node Access"],
      buttonText: "ACTIVATE_WEEKLY",
      href: "/analyzer",
    },
    {
      name: "Monthly_Guard",
      price: 1000,
      period: "month",
      description: "Maximum hardware oversight.",
      features: ["World #1 Cloud Access", "Custom Spec Mapping", "Multi-Game Benchmarking", "Bypass Security Protocol", "Hardware Evolution Alerts"],
      buttonText: "DEPLOY_MONTHLY",
      href: "/analyzer",
    },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: null, y: null })}
      className="relative w-full bg-background py-24 sm:py-32 border-t-8 border-foreground"
    >
      {isMounted && (
        <InteractiveStarfield
          mousePosition={mousePosition}
          containerRef={containerRef}
        />
      )}
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-20">
          <div className="inline-flex items-center border-2 border-foreground bg-foreground text-background px-4 py-1 text-[10px] font-black uppercase tracking-[0.4em] italic font-headline">
            <Zap className="mr-2 h-4 w-4 fill-current" /> PRICING_PROTOCOLS
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.85] text-foreground">
            {title}
          </h2>
          <p className="text-muted-foreground text-xl font-bold border-l-8 border-foreground pl-8 max-w-2xl mx-auto italic">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: index * 0.1,
              }}
              className={cn(
                "p-8 flex flex-col relative border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-2",
                plan.isPopular ? "bg-foreground text-background" : "bg-background text-foreground"
              )}
            >
              {plan.isPopular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <div className="bg-background text-foreground border-2 border-foreground py-1.5 px-6 font-black uppercase tracking-widest text-[10px] italic shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    RECOMMENDED_PROTOCOL
                  </div>
                </div>
              )}
              
              <div className="flex-1 flex flex-col">
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">{plan.name}</h3>
                <p className={cn("mt-4 text-xs font-bold uppercase tracking-widest opacity-60", plan.isPopular ? "text-background" : "text-foreground")}>
                  {plan.description}
                </p>
                
                <div className="mt-8 flex items-baseline gap-x-2">
                  <span className="text-6xl font-black italic tracking-tighter">
                    <NumberFlow
                      value={plan.price}
                      format={{
                        style: "currency",
                        currency: "INR",
                        minimumFractionDigits: 0,
                      }}
                    />
                  </span>
                  <span className="text-xs font-black uppercase tracking-[0.2em] opacity-40">/ {plan.period}</span>
                </div>

                <ul role="list" className="mt-12 space-y-4 text-sm font-bold uppercase tracking-tight">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3 items-center">
                      <div className={cn("p-1 border-2", plan.isPopular ? "border-background" : "border-foreground")}>
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="opacity-80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-12">
                  <Link href={plan.href} className="w-full">
                    <Button 
                      className={cn(
                        "w-full h-16 rounded-none font-black text-xl italic uppercase tracking-tighter border-4 border-foreground shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] transition-all active:translate-x-1 active:translate-y-1 active:shadow-none",
                        plan.isPopular ? "bg-background text-foreground hover:invert" : "bg-foreground text-background hover:bg-foreground/90"
                      )}
                    >
                      {plan.buttonText}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
