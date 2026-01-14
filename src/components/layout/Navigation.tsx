'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';

const navLinks = [
    { label: 'functions', href: '/platform' },
    { label: 'Prices', href: '/pricing' },
    { label: 'FAQ', href: '/faq' },
    { label: 'contact', href: '/contact' },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Main Header - Clean Notion Style */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200/50">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-4">
                    <div className="flex items-center justify-between">
                        {/* Left: Logo (Mobile First) */}
                        <Link href="/" className="flex lg:hidden items-center gap-2 z-10">
                            <div className="w-7 h-7 bg-neutral-900 dark:bg-neutral-100 rounded flex items-center justify-center">
                                <svg className="w-4 h-4 text-white dark:text-neutral-900" viewBox="0 0 24 24" fill="none">
                                    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" transform="rotate(45 12 12)" />
                                </svg>
                            </div>
                            <span className="text-lg font-semibold text-neutral-900 dark:text-white">
                                Inkluvo
                            </span>
                        </Link>

                        {/* Left: Navigation Links (Desktop) */}
                        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors font-normal"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Center: Logo (Desktop) */}
                        <Link href="/" className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-2">
                            <div className="w-7 h-7 bg-neutral-900 dark:bg-neutral-100 rounded flex items-center justify-center">
                                <svg className="w-4 h-4 text-white dark:text-neutral-900" viewBox="0 0 24 24" fill="none">
                                    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" transform="rotate(45 12 12)" />
                                </svg>
                            </div>
                            <span className="text-lg font-semibold text-neutral-900 dark:text-white">
                                Inkluvo
                            </span>
                        </Link>

                        {/* Right: Language, Auth (Desktop) */}
                        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
                            {/* Language Toggle */}
                            <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                                <svg className="w-5 h-5 text-neutral-600 dark:text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                                </svg>
                            </button>

                            {/* Register */}
                            <Link href="/login" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors font-normal">
                                Register
                            </Link>

                            {/* Get Started Button */}
                            <Link href="/register">
                                <Button variant="primary" size="sm">
                                    Get Started
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 text-neutral-900 dark:text-white z-10"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isMobileMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                    <div className="absolute top-16 left-4 right-4 bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl p-4 max-h-[80vh] overflow-y-auto">
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 font-medium py-3 px-4 rounded-lg transition-all"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-3 mt-2 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
                                <Link href="/login" className="block text-center py-3 px-4 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
                                    Register
                                </Link>
                                <Link href="/register" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Button variant="primary" size="sm" className="w-full">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
