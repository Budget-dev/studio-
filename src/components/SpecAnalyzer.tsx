'use client';

import { useState } from 'react';
import { analyzePcSpecs, type PcSpecAnalyzerOutput } from '@/ai/flows/ai-pc-spec-analyzer-flow';
import { recommendGames, type RecommendGamesOutput } from '@/ai/flows/intelligent-game-recommendations';
import { personalizeSupportMessage } from '@/ai/flows/personalized-support-messaging';
import { testOpenRouter } from '@/ai/flows/test-api-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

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
      console.error('Analysis failed', error);
      toast({
        variant: "destructive",
        title: "ANALYSIS_ABORTED",
        description: "Hardware telemetry failed to sync. Please verify spec format.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const CompatibilityVerdict = ({ verdict }: { verdict: string }) => {
    const isGood = verdict === 'Fully Compatible';
    const isMeh = verdict === 'Borderline';
    
    return (
      <div className={cn(
        "p-8 border-4 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6",
        isGood ? "bg-foreground text-background" : "bg-background text-foreground"
      )}>
        {isGood ? <CheckCircle2 className="w-16 h-16" /> : isMeh ? <AlertTriangle className="w-16 h-16" /> : <XCircle className="w-16 h-16" />}
        <div>
          <h3 className="text-5xl font-black italic tracking-tighter uppercase leading-none">{verdict}</h3>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] mt-2 opacity-60 italic">Hardware_Verdict_Confirmed</p>
        </div>
      </div>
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
          className="rounded-none border-2 border-foreground font-black text-[10px] uppercase tracking-widest px-4 h-8"
        >
          {isTesting ? (
            <Loader2 className="w-3 h-3 animate-spin mr-2" />
          ) : (
            <ShieldCheck className="w-3 h-3 mr-2" />
          )}
          TEST_API_PROTOCOL
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* INPUT PANEL */}
        <div className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-foreground text-background p-1.5">
                <Terminal className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black italic tracking-tighter uppercase">DIAGNOSTIC_ENTRY</h2>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">AWAITING HARDWARE SPECIFICATION STREAM...</p>
          </div>

          <div className="p-8 border-4 border-foreground bg-background space-y-6 relative overflow-hidden min-h-[500px] flex flex-col justify-between">
            <div className="scanline opacity-10" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase tracking-[0.4em] opacity-60 flex items-center gap-2">
                  <Search className="w-3 h-3" /> TARGET_APPLICATION_ID
                </label>
                <Input 
                  placeholder="e.g., BLACK MYTH: WUKONG" 
                  className="rounded-none border-2 border-foreground bg-background h-12 font-headline text-lg font-bold italic placeholder:opacity-20 focus-visible:ring-0"
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase tracking-[0.4em] opacity-60 flex items-center gap-2">
                  <Activity className="w-3 h-3" /> RAW_SPEC_DATA_DUMP
                </label>
                <Textarea 
                  placeholder="PASTE YOUR SYSTEM SPECS OR DXDIAG OUTPUT..." 
                  className="rounded-none border-2 border-foreground bg-background min-h-[220px] font-mono text-[10px] placeholder:opacity-20 leading-relaxed focus-visible:ring-0 resize-none"
                  value={pcSpecs}
                  onChange={(e) => setPcSpecs(e.target.value)}
                />
              </div>
            </div>

            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !pcSpecs || !gameName}
              className="w-full h-16 rounded-none bg-foreground/10 text-foreground border-4 border-foreground font-black text-xl italic uppercase tracking-tighter hover:bg-foreground hover:text-background transition-all active:translate-x-1 active:translate-y-1"
            >
              {isAnalyzing ? (
                <div className="flex items-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  ANALYZING_NODES...
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 fill-current" />
                  INITIATE_GUARD_AUDIT
                </div>
              )}
            </Button>
          </div>
        </div>

        {/* RESULTS PANEL */}
        <div className="relative min-h-[500px] border-4 border-foreground bg-background p-8 flex flex-col items-center justify-center overflow-hidden">
          {!results && !isAnalyzing && (
            <IdleEmblem />
          )}

          {isAnalyzing && (
            <div className="w-full space-y-12">
              <RadarScanning />
              <div className="text-center space-y-2">
                <h3 className="text-3xl font-black italic tracking-tighter uppercase animate-pulse">Scanning_Architecture</h3>
                <p className="font-mono text-[8px] uppercase tracking-widest opacity-40">Cross-referencing hardware telemetry...</p>
              </div>
            </div>
          )}

          {results && (
            <div className="w-full space-y-6 mono-reveal-item">
              <CompatibilityVerdict verdict={results.compatibilityVerdict} />

              <div className="grid grid-cols-1 gap-2">
                {[
                  { icon: Cpu, label: 'CPU_AUDIT', data: results.cpuCompatibility },
                  { icon: Monitor, label: 'GPU_AUDIT', data: results.gpuCompatibility },
                  { icon: Database, label: 'RAM_AUDIT', data: results.ramCompatibility }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border-2 border-foreground bg-background hover:bg-secondary/10 transition-colors group">
                    <div className="p-2 border-2 border-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40 mb-0.5">{item.label}</p>
                      <p className="font-bold text-[10px] uppercase leading-tight">{item.data?.reason || 'Verified.'}</p>
                    </div>
                    <div className={cn(
                      "w-8 h-8 border-2 border-foreground flex items-center justify-center",
                      item.data?.meetsRequirement ? "bg-foreground text-background" : "bg-destructive/10 text-foreground"
                    )}>
                      {item.data?.meetsRequirement ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-l-4 border-foreground bg-secondary/10 italic text-sm">
                <p className="font-black tracking-tight leading-tight uppercase">"{supportMessage}"</p>
              </div>

              {results.compatibilityVerdict === 'Not Compatible' && (
                <div className="space-y-4">
                  <div className="p-4 bg-foreground text-background border-4 border-foreground animate-pulse">
                    <h4 className="text-xl font-black uppercase italic tracking-tighter">PLAY ANY GAME ANYWHERE</h4>
                    <p className="text-[8px] font-bold uppercase tracking-widest mt-0.5">BYPASS_HARDWARE_LIMITATIONS_PROTOCOL</p>
                  </div>
                  <Button className="w-full h-16 rounded-none bg-foreground text-background font-black text-xl uppercase italic tracking-tighter hover:invert transition-all border-4 border-foreground">
                    <Cloud className="mr-3 h-6 w-6" />
                    ACTIVATE_CLOUD_NODE - ₹1,000/MO
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RECOMMENDATIONS */}
      {recommendations && (
        <div className="space-y-8 pt-12 border-t-8 border-foreground">
          <div className="flex items-center gap-4">
            <Gamepad2 className="w-8 h-8" />
            <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none">COMPATIBLE_GAMES</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {recommendations.recommendedGames.map((game, idx) => (
              <Card key={idx} className="rounded-none border-4 border-foreground bg-background hover:translate-x-1 hover:-translate-y-1 transition-all group">
                <CardHeader className="bg-foreground text-background p-4 border-b-4 border-foreground">
                  <CardTitle className="text-lg font-black italic uppercase tracking-tighter leading-none">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-tight opacity-70 leading-relaxed">{game.reason}</p>
                  <Button variant="outline" className="w-full h-10 rounded-none border-2 border-foreground font-black text-[10px] uppercase tracking-widest hover:bg-foreground hover:text-background transition-all">
                    PURCHASE_PROTOCOL
                    <ChevronRight className="ml-2 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
