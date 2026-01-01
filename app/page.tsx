'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, BarChart3, Search, ShieldCheck } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <main className="relative z-10 w-full max-w-6xl px-6 py-20 flex flex-col items-center text-center space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center px-3 py-1 bg-teal-500/5 border border-teal-500/20 rounded-full text-xs font-mono text-teal-400 animate-in fade-in slide-in-from-top-4 duration-500">
            <span className="flex h-1.5 w-1.5 rounded-full bg-teal-500 mr-2 animate-pulse"></span>
            NEXT GENERATION VISIBILITY
          </div>

          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700">
            Track your brand across <br />
            <span className="text-gradient-teal">the AI landscape</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed animate-in fade-in duration-1000">
            Gain actionable insights into how LLMs and AI search engines perceive and recommend your brand. Optimized for the future of search.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          <Link href="/dashboard">
            <Button size="lg" className="h-14 px-10 text-lg font-semibold bg-teal-500 hover:bg-teal-600 text-slate-950 rounded-full glow-teal transition-all hover:scale-105 active:scale-95">
              Launch Dashboard <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="lg" className="h-14 px-10 text-lg font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full border border-white/5">
            Documentation
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-16 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <div className="glass-premium p-8 text-left space-y-4 glow-teal">
            <div className="h-10 w-10 bg-teal-500/10 flex items-center justify-center rounded-lg border border-teal-500/20 text-teal-400">
              <Search className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold">Smart Extraction</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Analyze hundreds of prompts to understand brand positioning in real-time.
            </p>
          </div>

          <div className="glass-premium p-8 text-left space-y-4">
            <div className="h-10 w-10 bg-violet-500/10 flex items-center justify-center rounded-lg border border-violet-500/20 text-violet-400">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold">Deep Analytics</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Visualize visibility percentage and citation share with high-fidelity charts.
            </p>
          </div>

          <div className="glass-premium p-8 text-left space-y-4">
            <div className="h-10 w-10 bg-indigo-500/10 flex items-center justify-center rounded-lg border border-indigo-500/20 text-indigo-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold">Brand Defense</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Identify missing mentions and optimize your content for tomorrow's AI.
            </p>
          </div>
        </div>
      </main>

      <footer className="w-full py-8 border-t border-white/5 text-center text-xs text-muted-foreground mt-20">
        &copy; {new Date().getFullYear()} AI Visibility Tracker. Sophisticated Data for the AI Era.
      </footer>
    </div>
  );
}
