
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
    
    if (res.success) {
      toast({
        title: "CONNECTION_SECURED",
        description: res.message,
      });
    } else {
      toast({
        variant: "destructive",
        title: "PROTOCOL_FAILURE",
        description: res.message,
      });
    }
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
        title: "ANALYSIS_ABORTED",
        description: "Hardware telemetry failed to sync.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const CompatibilityVerdict = ({ verdict }: { verdict: string }) => {
    const isGood = verdict === 'Fully Compatible';
    const isMeh = verdict === 'Borderline';
    
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={cn(
          "p-8 border-4 border-white shadow-[12px_12px_0px_0px_rgba(255,255,255,0.1)] flex items-center gap-6",
          isGood ? "bg-white text-black" : "bg-black text-white"
        )}
      >
        {isGood ? <CheckCircle2 className="w-16 h-16" /> : isMeh ? <AlertTriangle className="w-16 h-16" /> : <XCircle className="w-16 h-16 text-red-500" />}
        <div>
          <h3 className="text-5xl font-black italic tracking-tighter uppercase leading-none">{verdict}</h3>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] mt-2 opacity-60 italic">Hardware_Verdict_Confirmed</p>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Test API Protocol Button - Top Right */}
      <div className="flex justify-end">
        <Button 
          variant="outline" 
          size="sm"
          onClick={handleTestAPI}
          disabled={isTesting}
          className="rounded-none border-2 border-white/20 font-black text-[10px] uppercase tracking-widest px-4 h-8 hover:bg-white hover:text-black transition-all"
        >
          {isTesting ? (
            <Loader2 className="w-3 h-3 animate-spin mr-2" />
          ) : (
            <ShieldCheck className="w-3 h-3 mr-2" />
          )}
          TEST_API_PROTOCOL
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* INPUT PANEL */}
        <div className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-white text-black p-1.5">
                <Terminal className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase">DIAGNOSTIC_ENTRY</h2>
            </div>
          </div>

          <div className="p-8 border-4 border-white bg-black/40 backdrop-blur-md space-y-6 relative overflow-hidden min-h-[550px] flex flex-col justify-between shadow-2xl">
            <div className="scanline opacity-10" />
            
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 flex items-center gap-2">
                  <Search className="w-3 h-3" /> TARGET_APPLICATION
                </label>
                <Input 
                  placeholder="e.g., BLACK MYTH: WUKONG" 
                  className="rounded-none border-4 border-white bg-black h-16 font-headline text-2xl font-black italic placeholder:opacity-20 focus-visible:ring-0 uppercase tracking-tighter"
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 flex items-center gap-2">
                  <Activity className="w-3 h-3" /> RAW_SPEC_DUMP
                </label>
                <Textarea 
                  placeholder="PASTE YOUR SYSTEM SPECS OR DXDIAG OUTPUT..." 
                  className="rounded-none border-4 border-white bg-black min-h-[250px] font-mono text-xs placeholder:opacity-20 leading-relaxed focus-visible:ring-0 resize-none uppercase p-6"
                  value={pcSpecs}
                  onChange={(e) => setPcSpecs(e.target.value)}
                />
              </div>
            </div>

            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !pcSpecs || !gameName}
              className="w-full h-20 rounded-none bg-white text-black border-4 border-white font-black text-2xl italic uppercase tracking-tighter hover:invert transition-all active:translate-x-1 active:translate-y-1 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]"
            >
              {isAnalyzing ? (
                <div className="flex items-center gap-4">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  ANALYZING...
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Zap className="w-8 h-8 fill-current" />
                  INITIATE_AUDIT
                </div>
              )}
            </Button>
          </div>
        </div>

        {/* RESULTS PANEL */}
        <div className="relative min-h-[550px] border-4 border-white bg-black/40 backdrop-blur-md p-10 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
          {!results && !isAnalyzing && (
            <IdleEmblem />
          )}

          <AnimatePresence>
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full space-y-12"
              >
                <RadarScanning />
                <div className="text-center space-y-2">
                  <h3 className="text-4xl font-black italic tracking-tighter uppercase animate-pulse">Scanning_Architecture</h3>
                  <p className="font-mono text-[8px] uppercase tracking-widest opacity-40">Cross-referencing telemetry with node-84920...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {results && (
            <div className="w-full space-y-8 mono-reveal-item">
              <CompatibilityVerdict verdict={results.compatibilityVerdict} />

              <div className="grid grid-cols-1 gap-3">
                {[
                  { icon: Cpu, label: 'CPU', data: results.cpuCompatibility },
                  { icon: Monitor, label: 'GPU', data: results.gpuCompatibility },
                  { icon: Database, label: 'RAM', data: results.ramCompatibility }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-6 p-5 border-2 border-white/20 bg-white/5 hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-3 border-2 border-white group-hover:bg-white group-hover:text-black transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-1">{item.label}_AUDIT</p>
                      <p className="font-bold text-xs uppercase leading-tight tracking-tight">{item.data?.reason || 'Verified.'}</p>
                    </div>
                    <div className={cn(
                      "w-10 h-10 border-2 border-white flex items-center justify-center",
                      item.data?.meetsRequirement ? "bg-white text-black" : "bg-red-500/20 text-red-500 border-red-500"
                    )}>
                      {item.data?.meetsRequirement ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-6 border-l-8 border-white bg-white/5 italic text-lg relative overflow-hidden">
                <Heart className="absolute -right-4 -bottom-4 w-16 h-16 opacity-10 text-white" />
                <p className="font-black tracking-tighter leading-none uppercase">"{supportMessage}"</p>
                <p className="text-[8px] font-black uppercase tracking-widest mt-2 opacity-40">— GUARD_AI_SUPPORT_BOT</p>
              </div>

              {results.compatibilityVerdict === 'Not Compatible' && (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="p-6 bg-white text-black border-4 border-white animate-pulse">
                    <h4 className="text-2xl font-black uppercase italic tracking-tighter">PLAY INSTANTLY</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-80 italic">Don't worry about specs. Use our nodes.</p>
                  </div>
                  <Button className="w-full h-20 rounded-none bg-white text-black font-black text-2xl uppercase italic tracking-tighter hover:invert transition-all border-4 border-white shadow-[10px_10px_0px_0px_rgba(255,255,255,0.1)]">
                    <Cloud className="mr-4 h-8 w-8" />
                    ACTIVATE_CLOUD_NODE
                  </Button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RECOMMENDATIONS */}
      {recommendations && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-10 pt-20 border-t-8 border-white"
        >
          <div className="flex items-center gap-6">
            <Gamepad2 className="w-12 h-12" />
            <h2 className="text-5xl font-black italic tracking-tighter uppercase leading-none">COMPATIBLE_GAMES</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {recommendations.recommendedGames.map((game, idx) => (
              <Card key={idx} className="rounded-none border-4 border-white bg-black hover:translate-x-2 hover:-translate-y-2 transition-all group shadow-[10px_10px_0px_0px_rgba(255,255,255,0.05)]">
                <CardHeader className="bg-white text-black p-6 border-b-4 border-white">
                  <CardTitle className="text-2xl font-black italic uppercase tracking-tighter leading-none">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <p className="text-xs font-bold uppercase tracking-tight opacity-60 leading-relaxed italic">{game.reason}</p>
                  <Button variant="outline" className="w-full h-14 rounded-none border-4 border-white font-black text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all group-hover:invert">
                    INITIATE_PLAY
                    <ChevronRight className="ml-3 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
