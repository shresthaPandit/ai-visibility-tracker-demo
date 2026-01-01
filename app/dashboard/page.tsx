'use client';

import { useState, useEffect } from 'react';
import { InputForm } from '@/components/dashboard/InputForm';
import { LoadingState } from '@/components/dashboard/LoadingState';
import { MetricCards } from '@/components/dashboard/MetricCards';
import { BrandLeaderboard } from '@/components/dashboard/BrandLeaderboard';
import { PromptExplorer } from '@/components/dashboard/PromptExplorer';
import { ExportButton } from '@/components/dashboard/ExportButton';
import { HistorySidebar } from '@/components/dashboard/HistorySidebar';
import { AnalysisResult } from '@/lib/types';
import { toast } from 'sonner';
import { RefreshCw, BarChart2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

import { saveAnalysis } from '@/lib/storage'; // Import saveAnalysis

export default function Dashboard() {
  const [analysisStatus, setAnalysisStatus] = useState<'idle' | 'analyzing' | 'completed'>('idle');
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [category, setCategory] = useState('');
  const [brands, setBrands] = useState<string[]>([]);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0); // Add refresh key

  const handleAnalyze = async (cat: string, b: string[]) => {
    setCategory(cat);
    setBrands(b);
    setAnalysisStatus('analyzing');
    setResults(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: cat, brands: b }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze visibility');
      }

      setResults(data);
      setAnalysisStatus('completed');

      // Save to history and refresh sidebar
      const historyItem = {
        id: Date.now().toString(),
        category: cat,
        brands: b,
        timestamp: new Date().toISOString(),
        results: data
      };
      saveAnalysis(historyItem);
      setHistoryRefreshKey(prev => prev + 1);

      toast.success("Analysis Complete", {
        description: "Successfully retrieved and analyzed brand visibility data.",
      });
    } catch (error: any) {
      setAnalysisStatus('idle');
      toast.error("Analysis Failed", {
        description: error.message || 'An unexpected error occurred',
      });
    }
  };

  const handleRunAnother = () => {
    setAnalysisStatus('idle');
    setResults(null);
    setCategory('');
    setBrands([]);
  };

  const handleSelectHistory = (historyItem: any) => {
    setResults(historyItem.results);
    setCategory(historyItem.category);
    setBrands(historyItem.brands);
    setAnalysisStatus('completed');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-16">
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden lg:block w-80 sticky top-16 h-[calc(100vh-64px)] overflow-hidden border-r border-white/5 bg-slate-950/20">
          <HistorySidebar key={historyRefreshKey} onLoadHistory={handleSelectHistory} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-[calc(100vh-64px)] overflow-y-auto">
          <div className="container max-w-7xl mx-auto p-8 space-y-8 pb-20">

            {/* Header */}
            <div className="flex flex-col space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">
                Analytics <span className="text-teal-400">Dashboard</span>
              </h1>
              <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.2em]">
                Intelligence Pulse • Real-time AI Visibility Tracking
              </p>
            </div>

            <Separator className="bg-white/5" />

            {/* Analysis Input State */}
            {analysisStatus === 'idle' && (
              <div className="max-w-2xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <InputForm
                  onAnalyze={handleAnalyze}
                  isAnalyzing={false}
                />
              </div>
            )}

            {/* Loading State */}
            {analysisStatus === 'analyzing' && (
              <div className="max-w-3xl mx-auto py-12">
                <LoadingState />
              </div>
            )}

            {/* Results State */}
            {analysisStatus === 'completed' && results && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                {/* Results Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 glass-premium border-white/5 rounded-2xl glow-teal">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-teal-400 font-mono text-xs uppercase tracking-widest">
                      <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
                      Analysis Active
                    </div>
                    <h2 className="text-3xl font-bold text-white break-words">
                      {category}
                    </h2>
                    <p className="text-sm text-slate-400">
                      Tracking: <span className="text-slate-200 font-medium">{brands.join(', ')}</span>
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <ExportButton results={results} category={category} brands={brands} />
                    <Button
                      onClick={handleRunAnother}
                      className="gap-2 bg-white/5 hover:bg-white/10 text-white border-white/10 h-11 px-6 transition-all"
                    >
                      <RefreshCw className="h-4 w-4" />
                      New Search
                    </Button>
                  </div>
                </div>

                {/* Main Results Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <MetricCards metrics={results.metrics} />
                    <BrandLeaderboard leaderboard={results.leaderboard} />
                  </div>
                  <div className="lg:col-span-1">
                    <PromptExplorer prompts={results.prompts} trackedBrands={brands} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
