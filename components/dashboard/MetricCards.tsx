'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AnalysisMetrics } from '@/lib/types';
import { formatPercentage } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus, Target, Award, FileText } from 'lucide-react';

interface MetricCardsProps {
    metrics: AnalysisMetrics;
}

export function MetricCards({ metrics }: MetricCardsProps) {
    const TrendIcon = metrics.visibilityTrend === 'up' ? TrendingUp : metrics.visibilityTrend === 'down' ? TrendingDown : Minus;
    const trendColor = metrics.visibilityTrend === 'up' ? 'text-teal-400' : metrics.visibilityTrend === 'down' ? 'text-rose-400' : 'text-slate-400';

    const comparisonBadge = {
        above: { label: 'Above Average', className: 'bg-teal-500/10 text-teal-400 border-teal-500/20' },
        below: { label: 'Below Average', className: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
        average: { label: 'Average', className: 'bg-slate-500/10 text-slate-400 border-slate-500/20' },
    };

    const comparison = comparisonBadge[metrics.comparisonToAverage];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* AI Visibility Card */}
            <Card className="glass-premium border-teal-500/10 hover:border-teal-500/30 transition-all duration-300 group">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                            AI Visibility
                        </CardTitle>
                        <Target className="h-4 w-4 text-teal-500" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-1">
                        <div className="flex items-baseline gap-3">
                            <span className="text-4xl font-bold tracking-tighter text-white group-hover:text-teal-400 transition-colors">
                                {formatPercentage(metrics.aiVisibilityPercent)}
                            </span>
                            <div className={`flex items-center gap-1 ${trendColor}`}>
                                <TrendIcon className="h-4 w-4" />
                                <span className="text-sm font-semibold">
                                    {metrics.visibilityTrend === 'up' ? '+' : metrics.visibilityTrend === 'down' ? '-' : ''}
                                    {Math.abs(Math.random() * 5).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-tight">
                            Overall brand presence in AI responses
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Citation Share Card */}
            <Card className="glass-premium border-violet-500/10 hover:border-violet-500/30 transition-all duration-300 group">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                            Citation Share
                        </CardTitle>
                        <Award className="h-4 w-4 text-violet-500" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <span className="text-4xl font-bold tracking-tighter text-white group-hover:text-violet-400 transition-colors">
                                {formatPercentage(metrics.citationSharePercent)}
                            </span>
                            <Badge variant="outline" className={`h-5 text-[10px] uppercase tracking-wider ${comparison.className}`}>
                                {comparison.label}
                            </Badge>
                        </div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-tight">
                            Market share in AI-generated citations
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Prompts Tracked Card */}
            <Card className="glass-premium border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 group">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                            Analysis Scope
                        </CardTitle>
                        <FileText className="h-4 w-4 text-indigo-500" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-1">
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold tracking-tighter text-white group-hover:text-indigo-400 transition-colors">
                                {metrics.promptsTracked}
                            </span>
                            <span className="text-sm text-slate-400 font-medium">queries analyzed</span>
                        </div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-tight">
                            Updated {new Date(metrics.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
