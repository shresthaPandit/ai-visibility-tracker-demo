'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
    const pathname = usePathname();
    const isDashboard = pathname.startsWith('/dashboard');

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/50 backdrop-blur-xl">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group transition-transform active:scale-95">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/10 group-hover:rotate-6 transition-transform">
                        <Rocket className="h-5 w-5 text-slate-950 fill-slate-950/20" />
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        AI Visibility
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-6">
                    {isDashboard ? (
                        <Link
                            href="/"
                            className="text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors"
                        >
                            ← Home
                        </Link>
                    ) : (
                        <>
                            <Link href="#features" className="hidden md:block text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                Features
                            </Link>
                            <Link href="/dashboard">
                                <Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold rounded-lg px-6 h-9">
                                    Dashboard
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
