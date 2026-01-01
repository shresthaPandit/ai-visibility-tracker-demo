'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { AnalysisResult } from '@/lib/types';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

interface ExportButtonProps {
    results: AnalysisResult;
    category: string;
    brands: string[];
}

export function ExportButton({ results, category, brands }: ExportButtonProps) {
    const exportAsJSON = () => {
        const data = {
            category,
            brands,
            results,
            exportedAt: new Date().toISOString(),
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-visibility-${category.replace(/\s+/g, '-')}-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        toast.success('Exported as JSON successfully!');
    };

    const exportAsCSV = () => {
        // Create CSV header
        const headers = ['Rank', 'Brand', 'Mentions', 'Visibility %', 'Citation Share %'];

        // Create CSV rows
        const rows = results.leaderboard.map((brand) => [
            brand.rank,
            brand.brand,
            brand.mentions,
            brand.visibilityPercent.toFixed(2),
            brand.citationSharePercent.toFixed(2),
        ]);

        // Combine header and rows
        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(',')),
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-visibility-${category.replace(/\s+/g, '-')}-${Date.now()}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        toast.success('Exported as CSV successfully!');
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export Results
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={exportAsCSV}>
                    Export as CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportAsJSON}>
                    Export as JSON
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
