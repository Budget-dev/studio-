
import { Navigation } from '@/components/Navigation';
import { SpecAnalyzer } from '@/components/SpecAnalyzer';
import { Shield, ShieldAlert, ShieldCheck, Zap, Activity, HardDrive } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col pt-16">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-12 space-y-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 border-b-8 border-foreground">
          <div className="relative z-10 max-w-4xl space-y-8">
            <div className="inline-block bg-foreground text-background px-4 py-1 font-headline font-black text-sm uppercase tracking-[0.2em]">
              Hardware Intelligence V1.0
            </div>
            <h1 className="font-headline text-7xl md:text-9xl font-black leading-[0.8] tracking-tighter uppercase italic">
              GameSpec <br />
              <span className="text-stroke-1 opacity-20">Guard.</span>
            </h1>
            <p className="font-body text-xl md:text-2xl font-bold max-w-2xl leading-tight border-l-4 border-foreground pl-6">
              AI-driven diagnostic protocol for hardware compatibility. Don't guess. Analyze with Gemini 1.5 Flash precision.
            </p>
            <div className="flex flex-wrap gap-8 pt-8">
              {[
                { icon: Zap, label: 'Instant Scan' },
                { icon: Activity, label: 'Real-time Data' },
                { icon: HardDrive, label: 'Spec Mapping' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <item.icon className="w-5 h-5" />
                  <span className="font-headline uppercase text-sm font-bold tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none hidden lg:block">
            <Shield className="w-full h-full" strokeWidth={0.5} />
          </div>
        </section>

        {/* Core Feature Area */}
        <SpecAnalyzer />

        {/* Stats / Info Footer */}
        <section className="grid md:grid-cols-3 gap-0 border-4 border-foreground">
          {[
            { 
              title: "60 FREE CHECKS", 
              desc: "Manage your remaining trial balance in your dashboard. Powered by Supabase integration.",
              icon: ShieldCheck
            },
            { 
              title: "AI PRECISION", 
              desc: "Gemini 1.5 Flash analyzes raw tech logs to give you a 99.9% accurate compatibility verdict.",
              icon: Zap
            },
            { 
              title: "CLOUD STREAMING", 
              desc: "Subscription-based streaming at ₹1,000/mo. Play any game regardless of your local hardware.",
              icon: Activity
            }
          ].map((item, idx) => (
            <div key={idx} className={`p-10 space-y-4 ${idx !== 2 ? 'border-r-4 border-foreground' : ''} hover:bg-foreground hover:text-background transition-all group`}>
              <item.icon className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
              <h3 className="font-headline text-2xl font-black tracking-tighter">{item.title}</h3>
              <p className="font-medium text-sm leading-relaxed opacity-70 group-hover:opacity-100">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t-8 border-foreground py-12 mt-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="font-headline text-xl font-bold tracking-tighter">GAMESPEC GUARD</h4>
            <p className="text-xs font-bold opacity-50 uppercase tracking-widest">© 2024 Terminal Hardware Systems. All rights reserved.</p>
          </div>
          <div className="flex gap-12 font-headline uppercase text-xs font-bold tracking-widest">
            <a href="#" className="hover:underline">Documentation</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Affiliate Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
