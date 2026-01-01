'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { getRandomFact } from '@/lib/fun-facts';
import { Loader2, Sparkles, Brain, Cpu, Database } from 'lucide-react';

interface LoadingStateProps {
    totalPrompts?: number;
}

export function LoadingState({ totalPrompts = 10 }: LoadingStateProps) {
    const [progress, setProgress] = useState(0);
    const [stage, setStage] = useState<'generating' | 'querying' | 'analyzing'>('generating');
    const [currentPrompt, setCurrentPrompt] = useState(0);
    const [funFact, setFunFact] = useState(getRandomFact());
    const [timeRemaining, setTimeRemaining] = useState(90);

    useEffect(() => {
        // Generating stage (0-20%)
        const generatingTimer = setTimeout(() => {
            setProgress(20);
            setStage('querying');
            setCurrentPrompt(1);
        }, 2000);

        return () => clearTimeout(generatingTimer);
    }, []);

    useEffect(() => {
        if (stage === 'querying') {
            const interval = setInterval(() => {
                setCurrentPrompt(prev => {
                    if (prev < totalPrompts) {
                        const newPrompt = prev + 1;
                        setProgress(Math.min(95, 20 + (newPrompt / totalPrompts) * 75));
                        return newPrompt;
                    }
                    if (prev === totalPrompts) {
                        setStage('analyzing');
                    }
                    return prev;
                });
            }, 2500);

            return () => clearInterval(interval);
        }
    }, [stage, totalPrompts]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeRemaining(prev => Math.max(0, prev - 1));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const factInterval = setInterval(() => {
            setFunFact(getRandomFact());
        }, 6000);
        return () => clearInterval(factInterval);
    }, []);

    const getStageIcon = () => {
        switch (stage) {
            case 'generating': return <Brain className="h-6 w-6 text-teal-400" />;
            case 'querying': return <Cpu className="h-6 w-6 text-indigo-400" />;
            case 'analyzing': return <Database className="h-6 w-6 text-violet-400" />;
        }
    };

    const getStageText = () => {
        switch (stage) {
            case 'generating': return `Initializing Analysis Engines...`;
            case 'querying': return `Querying LLMs (${currentPrompt}/${totalPrompts})`;
            case 'analyzing': return `Synthesizing Brand Metrics...`;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/90 backdrop-blur-xl">
            <Card className="w-full max-w-2xl mx-4 p-10 space-y-10 glass-premium border-white/5 glow-teal relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-indigo-500 to-violet-600 animate-shimmer" />

                {/* Animated Central Node */}
                <div className="flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-teal-500/20 blur-3xl rounded-full animate-pulse" />
                        <div className="relative h-24 w-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center rotate-45 group">
                            <div className="-rotate-45 flex items-center justify-center relative">
                                <Loader2 className="h-12 w-12 text-teal-500 animate-spin-slow" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Message */}
                <div className="text-center space-y-3">
                    <div className="flex items-center justify-center gap-2 mb-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        {getStageIcon()}
                        <span className="font-mono text-xs uppercase tracking-[0.3em] text-slate-400">Processing Stage</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">
                        {getStageText()}
                    </h2>
                    <p className="text-sm font-mono text-slate-500">
                        ESTIMATED COMPLETION: <span className="text-teal-400">{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
                    </p>
                </div>

                {/* Progress Bar Container */}
                <div className="space-y-4">
                    <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-500 to-indigo-600 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(45,212,191,0.5)]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="flex justify-between font-mono text-[10px] tracking-widest text-slate-500 uppercase">
                        <span>Systems Integrity: Nominal</span>
                        <span>Load: {Math.round(progress)}%</span>
                    </div>
                </div>

                {/* Fun Fact / Intel Card */}
                <Card className="p-6 bg-white/[0.02] border-white/5 rounded-2xl relative group hover:bg-white/[0.03] transition-colors">
                    <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                            <Brain className="h-5 w-5 text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-1">AI Intelligence Brief</p>
                            <p className="text-sm text-slate-300 leading-relaxed italic">
                                "{funFact}"
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Signal Indicators */}
                <div className="flex justify-center gap-3">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className={`h-1.5 w-12 rounded-full transition-all duration-700 ${(stage === 'generating' && i === 0) ||
                                    (stage === 'querying' && i === 1) ||
                                    (stage === 'analyzing' && i === 2)
                                    ? 'bg-teal-500 shadow-[0_0_10px_rgba(45,212,191,0.5)]'
                                    : 'bg-white/5'
                                }`}
                        />
                    ))}
                </div>
            </Card>
        </div>
    );
}
