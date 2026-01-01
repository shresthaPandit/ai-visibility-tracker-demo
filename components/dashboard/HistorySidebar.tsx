'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AnalysisHistory } from '@/lib/types';
import { getHistory, clearHistory } from '@/lib/storage';
import { History, Trash2, Clock, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';

interface HistorySidebarProps {
    onLoadHistory: (history: any) => void;
}

export function HistorySidebar({ onLoadHistory }: HistorySidebarProps) {
    const [history, setHistory] = useState<AnalysisHistory[]>([]);

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    const handleClearHistory = () => {
        clearHistory();
        setHistory([]);
        toast.success('History cleared successfully!');
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString();
    };

    return (
        <div className="flex flex-col h-full">
            <div className="p-6 border-b border-white/5">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-white">
                        <History className="h-4 w-4 text-teal-400" />
                        <span className="font-bold text-sm tracking-tight">Recent Activity</span>
                    </div>
                    {history.length > 0 && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleClearHistory}
                            className="h-8 w-8 text-slate-500 hover:text-rose-400 transition-colors"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    )}
                </div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Historical context logs</p>
            </div>

            <ScrollArea className="flex-1 px-4">
                <div className="py-6 space-y-4">
                    {history.length === 0 ? (
                        <div className="text-center py-12 px-4 space-y-3">
                            <div className="h-12 w-12 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center mx-auto opacity-50">
                                <Clock className="h-6 w-6 text-slate-600" />
                            </div>
                            <p className="text-sm text-slate-500 italic">No analysis history found.</p>
                        </div>
                    ) : (
                        history.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onLoadHistory(item)}
                                className="w-full text-left p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all group relative overflow-hidden"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="font-semibold text-sm text-white truncate group-hover:text-teal-400 transition-colors">
                                            {item.category}
                                        </p>
                                        <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 shrink-0">
                                            <Clock className="h-3 w-3" />
                                            {formatTimestamp(item.timestamp)}
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {item.brands.slice(0, 2).map((brand) => (
                                            <Badge
                                                key={brand}
                                                variant="secondary"
                                                className="bg-slate-900 border-white/5 text-[10px] font-medium text-slate-400"
                                            >
                                                {brand}
                                            </Badge>
                                        ))}
                                        {item.brands.length > 2 && (
                                            <Badge variant="outline" className="border-white/5 text-[10px] text-slate-500">
                                                +{item.brands.length - 2}
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))
                    )}
                </div>
            </ScrollArea>

            <div className="p-4 border-t border-white/5 bg-slate-950/20">
                <div className="p-4 rounded-xl bg-teal-500/5 border border-teal-500/10">
                    <div className="flex items-center gap-2 text-teal-400 mb-1">
                        <BarChart3 className="h-4 w-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Storage Status</span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed">Local browsing session history is kept for persistency.</p>
                </div>
            </div>
        </div>
    );
}
