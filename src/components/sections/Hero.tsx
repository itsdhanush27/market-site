'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface HeroProps {
    badge?: string;
    title: string;
    titleHighlight?: string;
    claim?: string;
    subtitle: string;
    primaryCTA?: {
        label: string;
        href: string;
    };
    secondaryCTA?: {
        label: string;
        href: string;
    };
}

export default function Hero({
    title,
    titleHighlight,
    claim,
    subtitle,
    primaryCTA,
}: HeroProps) {
    return (
        <section className="relative min-h-[90vh] sm:min-h-[85vh] flex items-center overflow-hidden pt-24 sm:pt-20 pb-12 sm:pb-16 bg-background-sage">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-20 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-white/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-white/20 rounded-full blur-3xl"></div>
            </div>
            
            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full">
                {/* Left: Hero Text */}
                <div className="text-left">
                    <AnimatedSection animation="fade-up" delay={0}>
                        <div className="inline-flex flex-wrap items-center gap-2 mb-6 px-3 sm:px-4 py-2 bg-white/40 backdrop-blur-sm rounded-full">
                            <span className="text-xs sm:text-sm text-neutral-700 font-medium">Digital software for child and youth welfare</span>
                            <Link href="/about" className="text-xs sm:text-sm text-neutral-900 font-semibold hover:underline whitespace-nowrap">
                                Learn more →
                            </Link>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-up" delay={100}>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-[1.15] sm:leading-[1.1] tracking-tight">
                            More time for
                            <br />
                            <span className="font-serif italic">educational work</span>. Less
                            <br className="hidden sm:block" />
                            <span className="sm:inline"> </span>administrative work.
                        </h1>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-up" delay={200}>
                        <p className="text-base sm:text-lg text-white/90 mb-8 max-w-xl leading-relaxed">
                            Our software helps child and youth welfare organizations to organize
                        </p>
                    </AnimatedSection>
                </div>

                {/* Right: Inbox/Dashboard Mock */}
                <AnimatedSection animation="fade-up" delay={300}>
                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden max-w-md mx-auto lg:ml-auto w-full">
                        {/* Inbox Header */}
                        <div className="border-b border-neutral-200 p-4">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-neutral-900 rounded flex items-center justify-center">
                                        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
                                            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" transform="rotate(45 12 12)" />
                                        </svg>
                                    </div>
                                    <span className="font-semibold text-neutral-900">CloudStar</span>
                                    <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                <button className="text-neutral-400 hover:text-neutral-600">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                    </svg>
                                </button>
                            </div>
                            
                            {/* Search */}
                            <div className="flex items-center gap-2 px-3 py-2 bg-neutral-50 rounded-lg">
                                <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <span className="text-sm text-neutral-400">Search</span>
                                <span className="ml-auto text-xs text-neutral-400">⌘K</span>
                            </div>
                        </div>

                        {/* Inbox Navigation */}
                        <div className="p-3 space-y-1">
                            <div className="flex items-center justify-between px-3 py-2 bg-neutral-50 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-sm font-medium text-neutral-900">My Inbox</span>
                                </div>
                                <span className="text-xs bg-neutral-200 text-neutral-600 px-2 py-0.5 rounded-full">6</span>
                            </div>
                            
                            <div className="flex items-center justify-between px-3 py-2 hover:bg-neutral-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    <span className="text-sm text-neutral-600">Unassigned</span>
                                </div>
                                <span className="text-xs text-neutral-400">10</span>
                            </div>

                            <div className="flex items-center justify-between px-3 py-2 hover:bg-neutral-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="text-sm text-neutral-600">Assigned</span>
                                </div>
                                <span className="text-xs text-neutral-400">3</span>
                            </div>

                            <div className="flex items-center justify-between px-3 py-2 hover:bg-neutral-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-sm text-neutral-600">Drafts</span>
                                </div>
                                <span className="text-xs text-neutral-400">1</span>
                            </div>

                            <div className="flex items-center justify-between px-3 py-2 hover:bg-neutral-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                    </svg>
                                    <span className="text-sm text-neutral-600">Archived</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between px-3 py-2 hover:bg-neutral-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-sm text-neutral-600">Spam</span>
                                </div>
                            </div>
                        </div>

                        {/* Recent Item Preview */}
                        <div className="border-t border-neutral-200 p-4 bg-neutral-50">
                            <h4 className="text-sm font-semibold text-neutral-900 mb-3">Your Inbox</h4>
                            <div className="space-y-3">
                                <div className="bg-white p-3 rounded-lg border border-neutral-200">
                                    <div className="flex items-start gap-2 mb-1">
                                        <div className="w-1 h-1 rounded-full bg-primary-500 mt-2"></div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-neutral-900">Trouble connecting Slack integration</p>
                                            <p className="text-xs text-neutral-500 mt-1">Our team is trying to connect Slack with CloudStar, but the authorization proces...</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <div className="w-5 h-5 bg-neutral-900 rounded-full"></div>
                                                <span className="text-xs text-neutral-500">Peter is responding...</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
