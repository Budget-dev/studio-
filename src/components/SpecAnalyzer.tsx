
'use client';

import { useState } from 'react';
import { analyzePcSpecs, type PcSpecAnalyzerOutput } from '@/ai/flows/ai-pc-spec-analyzer-flow';
import { recommendGames, type RecommendGamesOutput } from '@/ai/flows/intelligent-game-recommendations';
import { personalizeSupportMessage } from '@/ai/flows/personalized-support-messaging';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Cpu, 
  Monitor, 
  Database, 
  Loader2, 
  Gamepad2, 
  Shield,
  Terminal,
  Zap,
  Search,
  Cloud,
  ChevronRight,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function SpecAnalyzer() {
  const [pcSpecs, setPcSpecs] = useState('');
  const [gameName, setGameName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<PcSpecAnalyzerOutput | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendGamesOutput | null>(null);
  const [supportMessage, setSupportMessage] = useState<string>('');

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
    <div className="space-y-16">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* INPUT PANEL */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-foreground text-background p-2">
                <Terminal className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase">Diagnostic_Entry</h2>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-40">Awaiting Hardware Specification Stream...</p>
          </div>

          <div className="p-8 border-4 border-foreground bg-secondary/30 space-y-8 relative overflow-hidden">
            <div className="scanline" />
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60 flex items-center gap-2">
                <Search className="w-3 h-3" /> Target_Application_ID
              </label>
              <Input 
                placeholder="e.g., CYBERPUNK 2077" 
                className="rounded-none border-2 border-foreground bg-background h-14 font-headline text-xl font-bold italic placeholder:opacity-20 focus-visible:ring-0"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
              />
            </div>
            
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Raw_Spec_Data_Dump
              </label>
              <Textarea 
                placeholder="PASTE DXDIAG OR SYSTEM SUMMARY..." 
                className="rounded-none border-2 border-foreground bg-background min-h-[250px] font-mono text-xs placeholder:opacity-20 leading-relaxed focus-visible:ring-0"
                value={pcSpecs}
                onChange={(e) => setPcSpecs(e.target.value)}
              />
            </div>

            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !pcSpecs || !gameName}
              className="w-full h-20 rounded-none bg-foreground text-background font-black text-2xl italic uppercase tracking-tighter hover:bg-foreground/90 transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              {isAnalyzing ? (
                <div className="flex items-center gap-3">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  ANALYZING_NODES...
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Zap className="w-8 h-8 fill-current" />
                  INITIATE_GUARD_AUDIT
                </div>
              )}
            </Button>
          </div>
        </div>

        {/* RESULTS PANEL */}
        <div className="relative min-h-[600px] border-4 border-foreground bg-muted/5 p-10 flex flex-col items-center justify-center overflow-hidden">
          {!results && !isAnalyzing && (
            <div className="text-center space-y-8 opacity-20">
              <Shield className="w-48 h-48 mx-auto" strokeWidth={0.5} />
              <div className="space-y-2">
                <p className="text-4xl font-black italic tracking-tighter uppercase">System_Idle</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em]">Ready for Verification Sequence</p>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <div className="text-center space-y-12">
              <div className="relative w-48 h-48 mx-auto">
                <div className="absolute inset-0 border-4 border-foreground border-t-transparent rounded-full animate-spin" />
                <div className="absolute inset-4 border-4 border-foreground border-b-transparent rounded-full animate-spin [animation-duration:1.5s]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="w-20 h-20" />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-4xl font-black italic tracking-tighter uppercase animate-pulse">Scanning_Architecture</h3>
                <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Cross-referencing vertex shader compatibility...</p>
              </div>
            </div>
          )}

          {results && (
            <div className="w-full space-y-8 mono-reveal-item">
              <CompatibilityVerdict verdict={results.compatibilityVerdict} />

              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: Cpu, label: 'CPU_AUDIT', data: results.cpuCompatibility },
                  { icon: Monitor, label: 'GPU_AUDIT', data: results.gpuCompatibility },
                  { icon: Database, label: 'RAM_AUDIT', data: results.ramCompatibility }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-6 p-6 border-2 border-foreground bg-background hover:bg-secondary transition-colors group">
                    <div className="p-3 border-2 border-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-1">{item.label}</p>
                      <p className="font-bold text-sm uppercase leading-tight">{item.data?.reason || 'Verified.'}</p>
                    </div>
                    <div className={cn(
                      "w-10 h-10 border-2 border-foreground flex items-center justify-center",
                      item.data?.meetsRequirement ? "bg-foreground text-background" : "bg-destructive/10 text-foreground"
                    )}>
                      {item.data?.meetsRequirement ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 border-l-8 border-foreground bg-secondary/30 italic">
                <p className="text-2xl font-black tracking-tight leading-none uppercase">"{supportMessage}"</p>
              </div>

              {results.compatibilityVerdict === 'Not Compatible' && (
                <Button className="w-full h-20 rounded-none bg-foreground text-background font-black text-2xl uppercase italic tracking-tighter hover:invert transition-all border-4 border-foreground">
                  <Cloud className="mr-4 h-8 w-8" />
                  ACTIVATE_CLOUD_NODE - ₹1,000/MO
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RECOMMENDATIONS */}
      {recommendations && (
        <div className="space-y-10 pt-16 border-t-8 border-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Gamepad2 className="w-10 h-10" />
              <h2 className="text-5xl font-black italic tracking-tighter uppercase leading-none">Compatible_Deployments</h2>
            </div>
            <div className="h-2 w-32 bg-foreground/10 hidden md:block" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {recommendations.recommendedGames.map((game, idx) => (
              <Card key={idx} className="rounded-none border-4 border-foreground bg-background shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:translate-x-2 hover:-translate-y-2 transition-all group">
                <CardHeader className="bg-foreground text-background p-6 border-b-4 border-foreground">
                  <CardTitle className="text-2xl font-black italic uppercase tracking-tighter leading-none">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <p className="text-xs font-bold uppercase tracking-tight opacity-70 leading-relaxed">{game.reason}</p>
                  <Button variant="outline" className="w-full h-14 rounded-none border-2 border-foreground font-black text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-all">
                    INITIATE_LINK
                    <ChevronRight className="ml-2 w-4 h-4" />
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
