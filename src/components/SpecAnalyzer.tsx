'use client';

import { useState } from 'react';
import { analyzePcSpecs, type PcSpecAnalyzerOutput } from '@/ai/flows/ai-pc-spec-analyzer-flow';
import { recommendGames, type RecommendGamesOutput } from '@/ai/flows/intelligent-game-recommendations';
import { personalizeSupportMessage } from '@/ai/flows/personalized-support-messaging';
import { testOpenRouter } from '@/ai/flows/test-api-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { RadarScanning, IdleEmblem } from '@/components/RadarAnimation';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Cpu, 
  Monitor, 
  Database, 
  Loader2, 
  Gamepad2, 
  Terminal,
  Zap,
  Search,
  Cloud,
  ChevronRight,
  Activity,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export function SpecAnalyzer() {
  const { toast } = useToast();
  const [pcSpecs, setPcSpecs] = useState('');
  const [gameName, setGameName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [results, setResults] = useState<PcSpecAnalyzerOutput | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendGamesOutput | null>(null);
  const [supportMessage, setSupportMessage] = useState<string>('');

  const handleTestAPI = async () => {
    setIsTesting(true);
    const res = await testOpenRouter();
    setIsTesting(false);
    toast({
      variant: res.success ? "default" : "destructive",
      title: res.success ? "UPLINK_STABLE" : "UPLINK_ERROR",
      description: res.message,
    });
  };

  const handleAnalyze = async () => {
    if (!pcSpecs || !gameName) return;
    setIsAnalyzing(true);
    setResults(null);
    setRecommendations(null);

    try {
      const [analysisResult, recsResult] = await Promise.all([
        analyzePcSpecs({ pcSpecs, gameName }),
        recommendGames({ pcSpecs, gamePreferences: 'similar to ' + gameName })
      ]);

      setResults(analysisResult);
      setRecommendations(recsResult);

      const support = await personalizeSupportMessage({
        gameName,
        isCompatible: analysisResult.compatibilityVerdict !== 'Not Compatible'
      });
      setSupportMessage(support.message);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "TELEMETRY_ABORTED",
        description: "Failed to sync hardware database.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button 
          variant="outline" 
          size="sm"
          onClick={handleTestAPI}
          disabled={isTesting}
          className="rounded-none border-2 border-white/20 font-black text-[9px] uppercase tracking-widest px-4 h-7 hover:bg-white hover:text-black"
        >
          {isTesting ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <ShieldCheck className="w-3 h-3 mr-2" />}
          DIAGNOSTIC_SYNC
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* INPUT PANEL */}
        <div className="space-y-4">
          <div className="p-6 md:p-8 border-4 border-white bg-black/60 backdrop-blur-md space-y-6 shadow-2xl relative overflow-hidden">
            <div className="scanline opacity-10" />
            <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 flex items-center gap-2">
                  <Search className="w-3 h-3" /> TARGET_TITLE
                </label>
                <Input 
                  placeholder="e.g., GTA VI | CYBERPUNK 2077" 
                  className="rounded-none border-4 border-white bg-black h-14 md:h-16 font-headline text-xl md:text-2xl font-black italic focus-visible:ring-0 uppercase tracking-tighter"
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 flex items-center gap-2">
                  <Activity className="w-3 h-3" /> HARDWARE_DUMP
                </label>
                <Textarea 
                  placeholder="PASTE SPECS OR DXDIAG LOG..." 
                  className="rounded-none border-4 border-white bg-black min-h-[150px] md:min-h-[220px] font-mono text-[10px] focus-visible:ring-0 resize-none uppercase p-4"
                  value={pcSpecs}
                  onChange={(e) => setPcSpecs(e.target.value)}
                />
              </div>
            </div>
            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !pcSpecs || !gameName}
              className="w-full h-16 md:h-20 rounded-none bg-white text-black border-4 border-white font-black text-xl md:text-2xl italic uppercase tracking-tighter hover:invert transition-all active:translate-x-1 active:translate-y-1"
            >
              {isAnalyzing ? <div className="flex items-center gap-3"><Loader2 className="w-6 h-6 animate-spin" /> ANALYZING...</div> : <div className="flex items-center gap-3"><Zap className="w-6 h-6 fill-current" /> EXECUTE_AUDIT</div>}
            </Button>
          </div>
        </div>

        {/* RESULTS PANEL */}
        <div className="relative min-h-[400px] md:min-h-[500px] border-4 border-white bg-black/60 backdrop-blur-md p-6 md:p-10 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
          {!results && !isAnalyzing && <IdleEmblem />}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full space-y-8">
                <RadarScanning />
                <div className="text-center">
                  <h3 className="text-2xl md:text-4xl font-black italic tracking-tighter uppercase animate-pulse">Syncing_Nodes...</h3>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {results && (
            <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className={cn("p-6 border-4 flex items-center gap-4", results.compatibilityVerdict === 'Fully Compatible' ? "bg-white text-black border-white" : "bg-black text-white border-white")}>
                {results.compatibilityVerdict === 'Fully Compatible' ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10 text-red-500" />}
                <div>
                  <h3 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">{results.compatibilityVerdict}</h3>
                  <p className="text-[8px] font-black uppercase tracking-widest mt-1 opacity-60">AUDIT_CONFIRMED_V3</p>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { icon: Cpu, label: 'CPU', data: results.cpuCompatibility },
                  { icon: Monitor, label: 'GPU', data: results.gpuCompatibility },
                  { icon: Database, label: 'RAM', data: results.ramCompatibility }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border-2 border-white/20 bg-white/5">
                    <div className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 opacity-40" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase text-right max-w-[60%]">{item.data?.reason || 'Verified.'}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 border-l-4 border-white bg-white/5 italic text-sm">
                <p className="font-black uppercase tracking-tight">"{supportMessage}"</p>
              </div>

              {(results.compatibilityVerdict === 'Not Compatible' || results.compatibilityVerdict === 'Borderline') && (
                <Link href="/cloud">
                  <Button className="w-full h-16 rounded-none bg-white text-black font-black text-xl uppercase italic tracking-tighter border-4 border-white hover:invert mt-4 animate-bounce">
                    <Cloud className="mr-3 h-6 w-6" /> DEPLOY_CLOUD_NODE
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
