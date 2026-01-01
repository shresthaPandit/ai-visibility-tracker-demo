'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PromptData } from '@/lib/types';
import { Search, Check, X } from 'lucide-react';

interface PromptExplorerProps {
    prompts: PromptData[];
    trackedBrands: string[];
}

export function PromptExplorer({ prompts, trackedBrands }: PromptExplorerProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<'all' | 'mentioned' | 'missing'>('all');

    const filteredPrompts = prompts.filter((prompt) => {
        // Apply text search
        const matchesSearch = prompt.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            prompt.mentionedBrands.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()));

        if (!matchesSearch) return false;

        // Apply filter
        if (filter === 'mentioned') {
            return prompt.mentionedBrands.length > 0;
        } else if (filter === 'missing') {
            return prompt.missingBrands.length > 0;
        }

        return true;
    });

    return (
        <Card className="border-2">
            <CardHeader>
                <CardTitle className="text-2xl font-bold">Prompt Explorer</CardTitle>
                <div className="flex flex-col md:flex-row lg:flex-col gap-4 mt-4">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search prompts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>

                    {/* Filter Tabs */}
                    <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
                        <TabsList>
                            <TabsTrigger value="all">All Prompts</TabsTrigger>
                            <TabsTrigger value="mentioned">Brand Appeared</TabsTrigger>
                            <TabsTrigger value="missing">Brand Missing</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {filteredPrompts.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>No prompts match your search criteria</p>
                        </div>
                    ) : (
                        <Accordion type="single" collapsible className="space-y-2">
                            {filteredPrompts.map((prompt) => (
                                <AccordionItem
                                    key={prompt.id}
                                    value={prompt.id}
                                    className="border rounded-lg px-4 bg-card hover:bg-accent/50 transition-colors"
                                >
                                    <AccordionTrigger className="hover:no-underline py-4">
                                        <div className="flex flex-col items-start gap-2 text-left w-full pr-4">
                                            <p className="font-medium text-base">{prompt.question}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {prompt.mentionedBrands.length > 0 && (
                                                    <div className="flex flex-wrap gap-1">
                                                        {prompt.mentionedBrands.map((brand) => (
                                                            <Badge
                                                                key={brand}
                                                                className="bg-green-600 hover:bg-green-700 text-white"
                                                            >
                                                                <Check className="h-3 w-3 mr-1" />
                                                                {brand}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                )}
                                                {prompt.missingBrands.length > 0 && (
                                                    <div className="flex flex-wrap gap-1">
                                                        {prompt.missingBrands.map((brand) => (
                                                            <Badge
                                                                key={brand}
                                                                variant="destructive"
                                                                className="bg-red-600 hover:bg-red-700"
                                                            >
                                                                <X className="h-3 w-3 mr-1" />
                                                                {brand}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-4">
                                        <div className="mt-2 p-4 bg-muted/50 rounded-lg">
                                            <p className="text-sm font-semibold mb-2 text-muted-foreground">
                                                AI Response:
                                            </p>
                                            <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                                {prompt.fullResponse}
                                            </p>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    )}
                </div>

                {/* Results Count */}
                <div className="mt-4 text-sm text-muted-foreground text-center">
                    Showing {filteredPrompts.length} of {prompts.length} prompts
                </div>
            </CardContent>
        </Card>
    );
}
