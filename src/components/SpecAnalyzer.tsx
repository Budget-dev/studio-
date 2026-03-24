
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
  Globe as GlobeIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Globe } from '@/components/Globe';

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

  const CompatibilityIcon = ({ verdict }: { verdict: string }) => {
    if (verdict === 'Fully Compatible') return <CheckCircle2 className="w-12 h-12 text-foreground" />;
    if (verdict === 'Borderline') return <AlertTriangle className="w-12 h-12 text-foreground" />;
    return <XCircle className="w-12 h-12 text-foreground" />;
  };

  return (
    <div className="space-y-12">
      <section className="grid lg:grid-cols-2 gap-8 items-start text-foreground">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-black tracking-tighter flex items-center gap-3">
              <Terminal className="w-8 h-8" />
              DIAGNOSTIC_INPUT
            </h2>
            <p className="text-muted-foreground font-medium uppercase text-xs tracking-[0.2em] opacity-60">System Ready for Hardware Analysis</p>
          </div>
          
          <div className="space-y-6 bg-secondary p-8 border-l-8 border-foreground shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.05)]">
            <div className="space-y-2">
              <label className="text-[10px] font-headline uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
                <Search className="w-3 h-3" /> TARGET_SOFTWARE_ID
              </label>
              <Input 
                placeholder="e.g., BLACK MYTH: WUKONG..." 
                className="bg-background border-2 border-foreground/20 rounded-none focus-visible:ring-0 focus-visible:border-foreground transition-all font-headline text-lg placeholder:opacity-20 h-14"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-headline uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
                <Cpu className="w-3 h-3" /> HARDWARE_SPEC_DUMP
              </label>
              <Textarea 
                placeholder="PASTE DXDIAG OR SYSTEM LOGS HERE..." 
                className="min-h-[220px] bg-background border-2 border-foreground/20 rounded-none focus-visible:ring-0 focus-visible:border-foreground transition-all resize-none font-code text-xs placeholder:opacity-20 leading-relaxed"
                value={pcSpecs}
                onChange={(e) => setPcSpecs(e.target.value)}
              />
            </div>
            <Button 
              onClick={handleAnalyze} 
              disabled={isAnalyzing || !pcSpecs || !gameName}
              className="w-full h-16 font-headline text-2xl uppercase tracking-tighter rounded-none hover:invert transition-all bg-foreground text-background font-black italic"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-3 h-8 w-8 animate-spin" />
                  SCANNING_SYSTEM...
                </>
              ) : (
                <>
                  <Zap className="mr-3 h-8 w-8 fill-current" />
                  INITIATE_GUARD_SCAN
                </>
              )}
            </Button>
          </div>

          {/* Global Network Section */}
          <div className="mt-8 p-8 border-4 border-foreground bg-foreground text-background space-y-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between border-b border-background/20 pb-4">
              <div className="space-y-1">
                <h3 className="font-headline text-2xl font-black italic uppercase leading-none">Global_Network_Active</h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">1,000,000+ USER_NODES VERIFIED</p>
              </div>
              <GlobeIcon className="w-10 h-10 animate-pulse" />
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full max-w-[220px] aspect-square relative group">
                <div className="absolute inset-0 bg-background/5 rounded-full animate-ping" />
                <Globe 
                  className="w-full h-full relative z-10"
                  markers={[
                    { id: '1', location: [37.7749, -122.4194], label: 'SF_NODE' },
                    { id: '2', location: [51.5074, -0.1278], label: 'LDN_NODE' },
                    { id: '3', location: [35.6762, 139.6503], label: 'TKY_NODE' },
                    { id: '4', location: [28.6139, 77.2090], label: 'NDL_NODE' }
                  ]}
                />
              </div>
              <div className="flex-1 space-y-4">
                <p className="font-headline text-sm font-black uppercase leading-tight tracking-tight">
                  We have 1 million users to check the pc and using cloud consoles and we are worlds no 1 cloud console provided with less prices.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-background/20 p-3 bg-background/5">
                    <p className="text-[8px] uppercase font-bold opacity-50 mb-1">Status</p>
                    <p className="text-xs font-black uppercase italic">Leaderboard_#1</p>
                  </div>
                  <div className="border border-background/20 p-3 bg-background/5">
                    <p className="text-[8px] uppercase font-bold opacity-50 mb-1">Pricing</p>
                    <p className="text-xs font-black uppercase italic">Min_Override</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-h-[580px] flex flex-col items-center justify-center border-4 border-foreground bg-muted/5 p-8 overflow-hidden group">
          {/* Grid Background Effect */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
          
          {!results && !isAnalyzing && (
            <div className="text-center space-y-6 relative z-10">
              <div className="relative">
                <Shield className="w-40 h-40 mx-auto text-foreground/10" strokeWidth={0.5} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-headline font-black text-5xl opacity-5 uppercase tracking-tighter italic">IDLE</span>
                </div>
              </div>
              <p className="font-headline uppercase tracking-[0.4em] text-xs font-bold opacity-30">Diagnostic Protocol Standby</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="space-y-8 text-center relative z-10">
              <div className="relative inline-block">
                <Shield className="w-48 h-48 animate-pulse text-foreground" strokeWidth={0.5} />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-20 h-20 border-4 border-foreground border-t-transparent rounded-full animate-spin"></div>
                </div>
              </div>
              <div className="space-y-3">
                <p className="font-headline text-4xl font-black uppercase italic tracking-tighter animate-pulse">Scanning_Nodes</p>
                <p className="font-code text-[10px] uppercase tracking-widest opacity-40">Verifying vertex shaders and core clock speeds...</p>
              </div>
            </div>
          )}

          {results && (
            <div className="w-full space-y-8 relative z-10 mono-reveal-item">
              <div className="flex items-center gap-6 p-6 border-4 border-foreground bg-foreground text-background shadow-[10px_10px_0px_0px_rgba(0,0,0,0.25)]">
                <CompatibilityIcon verdict={results.compatibilityVerdict} />
                <div>
                  <h3 className="font-headline text-5xl font-black leading-none uppercase italic tracking-tighter">{results.compatibilityVerdict}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] mt-3 opacity-60">Verification_Timestamp: {new Date().toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: Cpu, label: 'CENTRAL_PROCESSING_UNIT', data: results.cpuCompatibility },
                  { icon: Monitor, label: 'GRAPHICS_ACCELERATOR', data: results.gpuCompatibility },
                  { icon: Database, label: 'VOLATILE_MEMORY_BUFFER', data: results.ramCompatibility }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-5 p-6 border-2 border-foreground hover:bg-foreground hover:text-background transition-all group cursor-default" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="p-3 border-2 border-current rounded-none">
                      <item.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] uppercase font-headline font-black tracking-[0.25em] opacity-40 group-hover:opacity-100 mb-1">{item.label}</p>
                      <p className="font-bold text-sm leading-tight uppercase truncate">{item.data?.reason || 'Protocol Verified.'}</p>
                    </div>
                    <div className={cn(
                      "w-12 h-12 flex items-center justify-center border-2 border-current flex-shrink-0",
                      item.data?.meetsRequirement ? "bg-foreground/5" : "bg-destructive/10"
                    )}>
                      {item.data?.meetsRequirement ? (
                        <CheckCircle2 className="w-7 h-7" />
                      ) : (
                        <XCircle className="w-7 h-7" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 border-2 border-foreground bg-secondary/40 relative">
                <div className="absolute -top-3 left-4 bg-foreground text-background text-[9px] px-3 py-0.5 font-black uppercase tracking-widest">GUARD_FEEDBACK</div>
                <p className="italic text-xl font-bold leading-tight">"{supportMessage}"</p>
              </div>

              {results.compatibilityVerdict === 'Not Compatible' && (
                <div className="p-8 bg-foreground text-background space-y-6 border-4 border-double border-background">
                  <div className="flex items-center gap-4">
                    <Cloud className="w-10 h-10 animate-bounce" />
                    <h4 className="font-headline text-3xl font-black italic tracking-tighter uppercase leading-none">Cloud_Override_Active</h4>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.1em] leading-relaxed opacity-80">
                    Local hardware failure detected. Activating cloud bypass sequence. Stream {gameName} at max settings via our high-latency optimized server nodes.
                  </p>
                  <Button variant="secondary" className="w-full bg-background text-foreground hover:bg-muted font-black text-2xl uppercase rounded-none h-16 border-4 border-foreground shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all">
                    START_STREAM - ₹1,000 / MO
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {recommendations && (
        <section className="space-y-10 mono-reveal-item pt-12 text-foreground" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between border-b-8 border-foreground pb-6">
            <div className="flex items-center gap-4">
              <Gamepad2 className="w-12 h-12" />
              <h2 className="font-headline text-5xl font-black uppercase tracking-tighter italic leading-none">Optimized_Deployments</h2>
            </div>
            <div className="hidden md:block h-3 w-48 bg-foreground/10" />
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {recommendations.recommendedGames.map((game, idx) => (
              <Card key={idx} className="rounded-none border-4 border-foreground hover:translate-x-3 hover:-translate-y-3 transition-transform duration-300 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] dark:shadow-[10px_10px_0px_0px_rgba(255,255,255,0.05)] bg-card overflow-hidden group/card">
                <CardHeader className="bg-foreground text-background p-5 border-b-4 border-foreground group-hover/card:bg-muted-foreground transition-colors">
                  <CardTitle className="font-headline text-2xl font-black uppercase italic leading-none tracking-tighter">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <p className="text-sm font-bold leading-relaxed opacity-70 uppercase tracking-tight">{game.reason}</p>
                  <Button className="w-full uppercase font-headline font-black tracking-[0.2em] border-2 border-foreground rounded-none bg-background text-foreground hover:bg-foreground hover:text-background transition-all h-14 text-xs">
                    INITIATE_REFERRAL
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
