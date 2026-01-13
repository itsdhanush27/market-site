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
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-32 pb-16">
            {/* Content */}
            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <AnimatedSection animation="fade-up" delay={0}>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 mb-6 leading-[1.1]">
                        {title}
                        {titleHighlight && (
                            <>
                                {' '}
                                <span className="text-highlight">{titleHighlight}</span>
                            </>
                        )}
                    </h1>
                </AnimatedSection>

                {claim && (
                    <AnimatedSection animation="fade-up" delay={50}>
                        <p className="text-2xl md:text-3xl font-semibold text-neutral-800 mb-6 max-w-3xl mx-auto">
                            {claim}
                        </p>
                    </AnimatedSection>
                )}

                <AnimatedSection animation="fade-up" delay={100}>
                    <p className="text-lg md:text-xl text-neutral-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                </AnimatedSection>

                <AnimatedSection animation="fade-up" delay={200}>
                    {primaryCTA && (
                        <Link href={primaryCTA.href}>
                            <Button variant="dark" size="lg">
                                {primaryCTA.label}
                            </Button>
                        </Link>
                    )}
                </AnimatedSection>
            </div>

            {/* Floating Bento Cards - Inkluvo Features */}
            <AnimatedSection animation="fade-up" delay={300} className="w-full max-w-6xl mx-auto px-4 mt-16">
                <div className="relative">
                    {/* Main Card Container */}
                    <div className="grid grid-cols-12 gap-4 md:gap-6">
                        {/* AI Documentation Card */}
                        <div className="col-span-12 md:col-span-4 card-mota p-6 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-xl animate-float" style={{ animationDelay: '0s' }}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-semibold text-neutral-900">Smart Reports</span>
                            </div>
                            <p className="text-xs text-neutral-500 mb-4">AI-assisted documentation</p>
                            <div className="space-y-2">
                                <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-500 rounded-full w-4/5 animate-pulse"></div>
                                </div>
                                <div className="flex justify-between text-xs text-neutral-500">
                                    <span>Processing</span>
                                    <span className="text-primary-600 font-medium">80%</span>
                                </div>
                            </div>
                        </div>

                        {/* Shift Planning Card */}
                        <div className="col-span-12 md:col-span-4 card-mota p-6 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-xl animate-float" style={{ animationDelay: '0.3s' }}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-highlight flex items-center justify-center">
                                    <svg className="w-4 h-4 text-neutral-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-semibold text-neutral-900">Shift Optimizer</span>
                            </div>
                            <p className="text-xs text-neutral-500 mb-4">AI-powered scheduling</p>
                            <div className="flex gap-1">
                                {['M', 'Tu', 'W', 'Th', 'F'].map((day, i) => (
                                    <div key={i} className={`flex-1 h-8 rounded ${i === 0 || i === 3 ? 'bg-primary-500' : i === 2 ? 'bg-highlight' : 'bg-neutral-100'}`}></div>
                                ))}
                            </div>
                        </div>

                        {/* Security Card */}
                        <div className="col-span-12 md:col-span-4 card-mota p-6 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-xl animate-float" style={{ animationDelay: '0.6s' }}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-semibold text-neutral-900">GDPR Secure</span>
                            </div>
                            <p className="text-xs text-neutral-500 mb-4">Data hosted in Germany</p>
                            <div className="flex items-center gap-2 text-xs">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <span className="text-green-600 font-medium">All systems secure</span>
                            </div>
                        </div>
                    </div>

                    {/* Floating AI Badge */}
                    <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2">
                        <div className="card-mota p-4 flex items-center gap-3 shadow-xl animate-float" style={{ animationDelay: '0.9s' }}>
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-neutral-900">AI Ready</p>
                                <p className="text-xs text-neutral-500">Human in control</p>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
        </section>
    );
}
