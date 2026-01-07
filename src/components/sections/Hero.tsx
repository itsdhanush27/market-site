'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface HeroProps {
    badge?: string;
    title: string;
    titleHighlight?: string;
    subtitle: string;
    primaryCTA?: {
        label: string;
        href: string;
    };
    secondaryCTA?: {
        label: string;
        href: string;
    };
    image?: React.ReactNode;
}

export default function Hero({
    badge,
    title,
    titleHighlight,
    subtitle,
    primaryCTA,
    secondaryCTA,
    image,
}: HeroProps) {
    return (
        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-white via-primary-50/30 to-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-100 rounded-full blur-3xl opacity-50 animate-pulse" />
                <div className="absolute top-1/2 -left-40 w-96 h-96 bg-secondary-100 rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-100 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        {badge && (
                            <AnimatedSection animation="fade-down" delay={0}>
                                <Badge variant="primary" size="md" className="mb-6">
                                    {badge}
                                </Badge>
                            </AnimatedSection>
                        )}
                        <AnimatedSection animation="fade-up" delay={100}>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
                                {title}
                                {titleHighlight && (
                                    <>
                                        <br />
                                        <span className="text-gradient">{titleHighlight}</span>
                                    </>
                                )}
                            </h1>
                        </AnimatedSection>
                        <AnimatedSection animation="fade-up" delay={200}>
                            <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                {subtitle}
                            </p>
                        </AnimatedSection>
                        <AnimatedSection animation="fade-up" delay={300}>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                {primaryCTA && (
                                    <Link href={primaryCTA.href}>
                                        <Button variant="primary" size="lg">
                                            {primaryCTA.label}
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                />
                                            </svg>
                                        </Button>
                                    </Link>
                                )}
                                {secondaryCTA && (
                                    <Link href={secondaryCTA.href}>
                                        <Button variant="outline" size="lg">
                                            {secondaryCTA.label}
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Hero Image/Illustration */}
                    <AnimatedSection animation="fade-left" delay={200} className="hidden lg:block relative">
                        {image || (
                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8 shadow-2xl">
                                    <div className="w-full h-full bg-white rounded-2xl shadow-lg flex items-center justify-center">
                                        <div className="text-center p-8">
                                            <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                                <svg className="w-10 h-10 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="h-3 bg-neutral-100 rounded-full w-3/4 mx-auto" />
                                                <div className="h-3 bg-neutral-100 rounded-full w-1/2 mx-auto" />
                                                <div className="h-3 bg-primary-100 rounded-full w-2/3 mx-auto" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Floating Elements */}
                                <AnimatedSection animation="zoom-in" delay={400} className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-neutral-700">Secure</span>
                                    </div>
                                </AnimatedSection>
                                <AnimatedSection animation="zoom-in" delay={500} className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                            <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m11.5-6.303a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-neutral-700">Human-Centered</span>
                                    </div>
                                </AnimatedSection>
                            </div>
                        )}
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}

