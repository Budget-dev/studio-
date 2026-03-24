'use client';

import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import React from "react";
import { Cpu, Monitor, Zap, Gamepad2, Database, Shield, Activity } from "lucide-react";

export const Circle = ({ className, children, idx, ...rest }: any) => {
  return (
    <motion.div
      {...rest}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: idx * 0.1, duration: 0.2 }}
      className={twMerge(
        "absolute inset-0 left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 transform rounded-full border border-foreground/20",
        className
      )}
    />
  );
};

export const Radar = ({ className }: { className?: string }) => {
  const circles = new Array(8).fill(1);
  return (
    <div
      className={twMerge(
        "relative flex h-20 w-20 items-center justify-center rounded-full",
        className
      )}
    >
      <style>{`
        @keyframes radar-spin {
          from { transform: rotate(20deg); }
          to   { transform: rotate(380deg); }
        }
        .animate-radar-spin {
          animation: radar-spin 10s linear infinite;
        }
      `}</style>
      {/* Rotating sweep line */}
      <div
        style={{ transformOrigin: "right center" }}
        className="animate-radar-spin absolute right-1/2 top-1/2 z-40 flex h-[5px] w-[300px] items-end justify-center overflow-hidden bg-transparent"
      >
        <div className="relative z-40 h-[2px] w-full bg-gradient-to-r from-transparent via-foreground/50 to-transparent" />
      </div>
      {/* Concentric circles */}
      {circles.map((_, idx) => (
        <Circle
          style={{
            height: `${(idx + 1) * 4}rem`,
            width: `${(idx + 1) * 4}rem`,
            border: `1px solid rgba(0, 0, 0, ${1 - (idx + 1) * 0.1})`,
          }}
          key={`circle-${idx}`}
          idx={idx}
        />
      ))}
    </div>
  );
};

export const IconContainer = ({
  icon,
  text,
  delay,
  className,
}: {
  icon?: React.ReactNode;
  text?: string;
  delay?: number;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: delay ?? 0 }}
      className={twMerge("absolute z-50 flex flex-col items-center justify-center space-y-2", className)}
    >
      <div className="flex h-12 w-12 items-center justify-center border-2 border-foreground bg-background shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        {icon || (
          <Database className="h-6 w-6" />
        )}
      </div>
      <div className="rounded-none bg-foreground px-2 py-0.5 whitespace-nowrap">
        <div className="text-center text-[8px] font-black uppercase tracking-tighter text-background">
          {text || "SCANNING..."}
        </div>
      </div>
    </motion.div>
  );
};

export function RadarScanning() {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
      <Radar className="scale-150" />
      
      {/* Gaming hardware telemetry icons */}
      <IconContainer 
        icon={<Cpu className="w-6 h-6" />} 
        text="CPU_SCAN" 
        delay={0.2}
        className="-translate-x-32 -translate-y-20"
      />
      <IconContainer 
        icon={<Monitor className="w-6 h-6" />} 
        text="GPU_SYNC" 
        delay={0.4}
        className="translate-x-32 -translate-y-16"
      />
      <IconContainer 
        icon={<Activity className="w-6 h-6" />} 
        text="HW_TELEMETRY" 
        delay={0.6}
        className="-translate-x-24 translate-y-24"
      />
      <IconContainer 
        icon={<Gamepad2 className="w-6 h-6" />} 
        text="SPEC_MAPPING" 
        delay={0.8}
        className="translate-x-28 translate-y-20"
      />
    </div>
  );
}

export function IdleEmblem() {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-10">
      <div className="relative">
        <Shield className="w-40 h-40 opacity-10" strokeWidth={1} />
        <div className="absolute inset-0 flex items-center justify-center">
          <Shield className="w-24 h-24 opacity-40" strokeWidth={2} />
        </div>
      </div>
      <div className="text-center space-y-2">
        <p className="text-4xl font-black italic tracking-tighter uppercase opacity-80">GUARD_STANDBY</p>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">AWAITING DIAGNOSTIC COMMAND</p>
      </div>
    </div>
  );
}
