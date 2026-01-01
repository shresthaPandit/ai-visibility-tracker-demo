'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BrandMetric } from '@/lib/types';
import { formatPercentage } from '@/lib/utils';
import { ChevronDown, ChevronUp, ArrowUpDown, Trophy } from 'lucide-react';

interface BrandLeaderboardProps {
    leaderboard: BrandMetric[];
}

type SortColumn = 'rank' | 'mentions' | 'visibilityPercent' | 'citationSharePercent';

export function BrandLeaderboard({ leaderboard }: BrandLeaderboardProps) {
    const [sortColumn, setSortColumn] = useState<SortColumn>('rank');
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [expandedRow, setExpandedRow] = useState<string | null>(null);

    const handleSort = (column: SortColumn) => {
        if (sortColumn === column) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('desc');
        }
    };

    const sortedLeaderboard = [...leaderboard].sort((a, b) => {
        const multiplier = sortDirection === 'asc' ? 1 : -1;
        return (a[sortColumn] - b[sortColumn]) * multiplier;
    });

    const toggleExpand = (brand: string) => {
        setExpandedRow(expandedRow === brand ? null : brand);
    };

    return (
        <Card className="glass-premium border-white/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="space-y-1">
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-teal-500" />
                        Brand Performance
                    </CardTitle>
                    <p className="text-xs text-slate-500 font-mono tracking-tight uppercase">Ranking based on AI visibility and mentions</p>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-xl border border-white/5 overflow-hidden bg-slate-950/20">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-white/5 hover:bg-white/5 border-b border-white/5">
                                <TableHead className="w-20">
                                    <button
                                        onClick={() => handleSort('rank')}
                                        className="flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase text-slate-400 hover:text-teal-400 transition-colors"
                                    >
                                        Rank
                                        <ArrowUpDown className="h-3 w-3" />
                                    </button>
                                </TableHead>
                                <TableHead className="text-[10px] font-mono tracking-widest uppercase text-slate-400">Brand</TableHead>
                                <TableHead className="text-center">
                                    <button
                                        onClick={() => handleSort('mentions')}
                                        className="flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase text-slate-400 hover:text-teal-400 transition-colors mx-auto"
                                    >
                                        Mentions
                                        <ArrowUpDown className="h-3 w-3" />
                                    </button>
                                </TableHead>
                                <TableHead>
                                    <button
                                        onClick={() => handleSort('visibilityPercent')}
                                        className="flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase text-slate-400 hover:text-teal-400 transition-colors"
                                    >
                                        Visibility
                                        <ArrowUpDown className="h-3 w-3" />
                                    </button>
                                </TableHead>
                                <TableHead>
                                    <button
                                        onClick={() => handleSort('citationSharePercent')}
                                        className="flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase text-slate-400 hover:text-teal-400 transition-colors"
                                    >
                                        Share
                                        <ArrowUpDown className="h-3 w-3" />
                                    </button>
                                </TableHead>
                                <TableHead className="w-12"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedLeaderboard.map((brand) => (
                                <div key={brand.brand} className="contents">
                                    <TableRow
                                        className={`group cursor-pointer border-b border-white/5 hover:bg-white/[0.02] transition-colors ${expandedRow === brand.brand ? 'bg-white/[0.03]' : ''}`}
                                        onClick={() => toggleExpand(brand.brand)}
                                    >
                                        <TableCell className="font-mono text-sm">
                                            {brand.rank === 1 ? (
                                                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-teal-500 text-slate-950 font-bold">1</span>
                                            ) : (
                                                <span className="text-slate-500">#{brand.rank}</span>
                                            )}
                                        </TableCell>
                                        <TableCell className="font-semibold text-white tracking-tight">{brand.brand}</TableCell>
                                        <TableCell className="text-center">
                                            <Badge variant="secondary" className="bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 transition-colors">
                                                {brand.mentions}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="w-full max-w-[120px] space-y-1.5">
                                                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                                                    <span>{formatPercentage(brand.visibilityPercent)}</span>
                                                </div>
                                                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-teal-500 shadow-[0_0_8px_rgba(45,212,191,0.4)] transition-all duration-500"
                                                        style={{ width: `${brand.visibilityPercent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="w-full max-w-[120px] space-y-1.5">
                                                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                                                    <span>{formatPercentage(brand.citationSharePercent)}</span>
                                                </div>
                                                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.4)] transition-all duration-500"
                                                        style={{ width: `${brand.citationSharePercent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {expandedRow === brand.brand ? (
                                                <ChevronUp className="h-4 w-4 text-teal-400" />
                                            ) : (
                                                <ChevronDown className="h-4 w-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
                                            )}
                                        </TableCell>
                                    </TableRow>
                                    {expandedRow === brand.brand && brand.contextSnippets.length > 0 && (
                                        <TableRow className="bg-white/[0.02] hover:bg-white/[0.02] border-b border-white/5">
                                            <TableCell colSpan={6} className="py-6 px-8">
                                                <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                    <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-teal-400 uppercase">
                                                        <div className="h-px w-8 bg-teal-500/30" />
                                                        Context Extracts
                                                    </div>
                                                    <div className="grid gap-3">
                                                        {brand.contextSnippets.map((snippet, idx) => (
                                                            <div key={idx} className="relative group/snippet">
                                                                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal-500/20 group-hover/snippet:bg-teal-500/50 transition-colors" />
                                                                <p className="text-sm text-slate-300 leading-relaxed pl-4 italic">
                                                                    "{snippet}"
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </div>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
