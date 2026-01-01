'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Plus, Loader2, Sparkles, PlusCircle } from 'lucide-react';

interface InputFormProps {
    onAnalyze: (category: string, brands: string[]) => void;
    isAnalyzing: boolean;
}

export function InputForm({ onAnalyze, isAnalyzing }: InputFormProps) {
    const [category, setCategory] = useState('');
    const [brandInput, setBrandInput] = useState('');
    const [brands, setBrands] = useState<string[]>([]);
    const [error, setError] = useState('');

    const handleAddBrand = () => {
        if (brandInput.trim() && !brands.includes(brandInput.trim())) {
            setBrands([...brands, brandInput.trim()]);
            setBrandInput('');
        }
    };

    const handleRemoveBrand = (brandToRemove: string) => {
        setBrands(brands.filter(b => b !== brandToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!category.trim()) {
            setError('Please enter a category');
            return;
        }

        if (brands.length === 0) {
            setError('Please add at least one brand to track');
            return;
        }

        onAnalyze(category, brands);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && brandInput.trim()) {
            e.preventDefault();
            handleAddBrand();
        }
    };

    return (
        <Card className="glass-premium border-white/5 glow-teal overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-indigo-600" />
            <CardHeader className="pb-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 bg-teal-500/10 rounded-xl flex items-center justify-center border border-teal-500/20">
                        <Sparkles className="h-5 w-5 text-teal-400" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl font-bold tracking-tight text-white">
                            New Analysis
                        </CardTitle>
                        <CardDescription className="text-sm text-slate-400">
                            Track and compare brand mentions across AI outputs.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Category Input */}
                    <div className="space-y-3">
                        <label htmlFor="category" className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                            Market Category
                        </label>
                        <Input
                            id="category"
                            type="text"
                            placeholder="e.g., CRM software, Project management tools"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            disabled={isAnalyzing}
                            className="bg-slate-950/50 border-white/5 h-12 focus:ring-teal-500 focus:border-teal-500 transition-all rounded-lg"
                        />
                    </div>

                    {/* Brands Multi-Input */}
                    <div className="space-y-3">
                        <label htmlFor="brand" className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                            Brands to Track
                        </label>
                        <div className="flex gap-3">
                            <Input
                                id="brand"
                                type="text"
                                placeholder="Add brand and press Enter"
                                value={brandInput}
                                onChange={(e) => setBrandInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                disabled={isAnalyzing}
                                className="bg-slate-950/50 border-white/5 h-12 flex-1 focus:ring-teal-500 rounded-lg"
                            />
                            <Button
                                type="button"
                                onClick={handleAddBrand}
                                disabled={isAnalyzing || !brandInput.trim()}
                                variant="outline"
                                className="h-12 w-12 border-white/5 bg-slate-950/50 hover:bg-teal-500 hover:text-slate-950 transition-all rounded-lg"
                            >
                                <PlusCircle className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Brand Chips */}
                        {brands.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-4 p-4 bg-slate-950/30 rounded-xl border border-white/5">
                                {brands.map((brand) => (
                                    <Badge
                                        key={brand}
                                        variant="secondary"
                                        className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 py-1.5 px-3 rounded-md flex items-center gap-2 group transition-all"
                                    >
                                        {brand}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveBrand(brand)}
                                            disabled={isAnalyzing}
                                            className="hover:text-rose-400 transition-colors"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="text-xs font-medium text-rose-400 bg-rose-500/5 p-4 rounded-xl border border-rose-500/10 animate-in fade-in zoom-in-95 duration-200">
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="pt-4">
                        <Button
                            type="submit"
                            disabled={isAnalyzing}
                            className="w-full h-14 text-base font-bold bg-teal-500 hover:bg-teal-600 text-slate-950 rounded-xl shadow-lg shadow-teal-500/10 transition-all hover:scale-[1.01] active:scale-95 group"
                        >
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Analyzing Visibility...
                                </>
                            ) : (
                                <>
                                    Start AI Analysis
                                    < Sparkles className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
