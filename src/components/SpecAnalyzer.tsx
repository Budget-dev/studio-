'use client';

import { useState } from 'react';
import { analyzePcSpecs, type PcSpecAnalyzerOutput } from '@/ai/flows/ai-pc-spec-analyzer-flow';
import { recommendGames, type RecommendGamesOutput } from '@/ai/flows/intelligent-game-recommendations';
import { personalizeSupportMessage } from '@/ai/flows/personalized-support-messaging';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, AlertTriangle, XCircle, Cpu, Monitor, Database, Loader2, Gamepad2, Sparkles, Cloud, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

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
      <section className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-black tracking-tighter">System Input</h2>
            <p className="text-muted-foreground font-medium">Input your PC specifications and target game for a precision analysis.</p>
          </div>
          
          <div className="space-y-4 bg-secondary p-8 rounded-none border-l-8 border-foreground">
            <div className="space-y-2">
              <label className="text-xs font-headline uppercase tracking-widest text-muted-foreground">Target Game</label>
              <Input 
                placeholder="e.g., Cyberpunk 2077, Elden Ring..." 
                className="bg-background border-2 rounded-none focus-visible:ring-0 focus-visible:border-foreground transition-all font-headline text-lg"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-headline uppercase tracking-widest text-muted-foreground">PC Specifications (Copy/Paste)</label>
              <Textarea 
                placeholder="CPU: i7-12700K, GPU: RTX 3080, RAM: 32GB..." 
                className="min-h-[200px] bg-background border-2 rounded-none focus-visible:ring-0 focus-visible:border-foreground transition-all resize-none font-code text-sm"
                value={pcSpecs}
                onChange={(e) => setPcSpecs(e.target.value)}
              />
            </div>
            <Button 
              onClick={handleAnalyze} 
              disabled={isAnalyzing || !pcSpecs || !gameName}
              className="w-full h-14 font-headline text-xl uppercase tracking-tighter rounded-none hover:bg-muted-foreground transition-all"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                  Analyzing Hardware...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-6 w-6" />
                  Run Guard Analysis
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="relative min-h-[500px] flex items-center justify-center border-4 border-dashed border-border p-8">
          {!results && !isAnalyzing && (
            <div className="text-center space-y-4 opacity-30">
              <Shield className="w-24 h-24 mx-auto" strokeWidth={1} />
              <p className="font-headline uppercase tracking-widest">Waiting for Data Entry</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="space-y-6 text-center">
              <div className="relative inline-block">
                <Shield className="w-32 h-32 animate-pulse text-foreground" strokeWidth={1.5} />
                <div className="scanline"></div>
              </div>
              <p className="font-headline text-2xl uppercase animate-bounce">Scanning Nodes</p>
            </div>
          )}

          {results && (
            <div className="w-full space-y-8 mono-reveal-item">
              <div className="flex items-center gap-6 p-6 border-4 border-foreground bg-foreground text-background">
                <CompatibilityIcon verdict={results.compatibilityVerdict} />
                <div>
                  <h3 className="font-headline text-3xl font-black leading-none uppercase">{results.compatibilityVerdict}</h3>
                  <p className="text-sm font-bold uppercase tracking-widest mt-2">{gameName} Analysis Complete</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: Cpu, label: 'Processor', data: results.cpuCompatibility },
                  { icon: Monitor, label: 'Graphics', data: results.gpuCompatibility },
                  { icon: Database, label: 'Memory', data: results.ramCompatibility }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border-2 border-foreground hover:bg-foreground hover:text-background transition-colors group" style={{ animationDelay: `${idx * 0.2}s` }}>
                    <div className="p-2 border-2 border-current rounded-none">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase font-headline tracking-widest opacity-60 group-hover:opacity-100">{item.label}</p>
                      <p className="font-bold text-sm">{item.data?.reason || 'Component verified.'}</p>
                    </div>
                    {item.data?.meetsRequirement ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <XCircle className="w-6 h-6" />
                    )}
                  </div>
                ))}
              </div>

              <div className="p-6 border-2 border-foreground bg-secondary/50 font-medium">
                <p className="italic text-lg">"{supportMessage}"</p>
              </div>

              {results.compatibilityVerdict === 'Not Compatible' && (
                <div className="p-6 bg-foreground text-background space-y-4 border-4 border-double border-background">
                  <div className="flex items-center gap-3">
                    <Cloud className="w-8 h-8" />
                    <h4 className="font-headline text-2xl font-black italic tracking-tighter">CLOUD CONSOLE ACTIVE</h4>
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest">
                    Your hardware might struggle, but our servers won't. Stream {gameName} at Ultra settings today.
                  </p>
                  <Button variant="secondary" className="w-full bg-background text-foreground hover:bg-muted font-black text-lg uppercase rounded-none h-14">
                    SUBSCRIBE - ₹1,000 / MO
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {recommendations && (
        <section className="space-y-6 mono-reveal-item" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center gap-3 border-b-4 border-foreground pb-4">
            <Gamepad2 className="w-8 h-8" />
            <h2 className="font-headline text-3xl font-black uppercase tracking-tighter">Recommended Deployment</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendations.recommendedGames.map((game, idx) => (
              <Card key={idx} className="rounded-none border-2 border-foreground hover:-translate-y-2 transition-transform duration-300">
                <CardHeader className="bg-foreground text-background p-4">
                  <CardTitle className="font-headline text-lg uppercase leading-none">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <p className="text-sm font-medium leading-relaxed">{game.reason}</p>
                  <Button className="w-full uppercase font-headline tracking-tighter border-2 rounded-none hover:bg-secondary transition-all">
                    Direct Referral Link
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