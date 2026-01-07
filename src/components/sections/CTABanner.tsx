'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface CTABannerProps {
    title: string;
    subtitle?: string;
    primaryCTA: {
        label: string;
        href: string;
    };
    secondaryCTA?: {
        label: string;
        href: string;
    };
    variant?: 'primary' | 'light';
}

export default function CTABanner({
    title,
    subtitle,
    primaryCTA,
    secondaryCTA,
    variant = 'primary',
}: CTABannerProps) {
    const variants = {
        primary: {
            wrapper: 'bg-gradient-to-r from-primary-600 to-primary-700',
            title: 'text-white',
            subtitle: 'text-primary-100',
            primaryBtn: 'bg-white text-primary-700 hover:bg-primary-50',
            secondaryBtn: 'text-white border-white/30 hover:bg-white/10',
        },
        light: {
            wrapper: 'bg-neutral-50',
            title: 'text-neutral-900',
            subtitle: 'text-neutral-600',
            primaryBtn: '',
            secondaryBtn: '',
        },
    };

    const styles = variants[variant];

    return (
        <section className={`${styles.wrapper} py-16 md:py-20`}>
            <div className="max-w-4xl mx-auto px-4 text-center">
                <AnimatedSection animation="fade-up">
                    <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${styles.title}`}>
                        {title}
                    </h2>
                </AnimatedSection>
                {subtitle && (
                    <AnimatedSection animation="fade-up" delay={100}>
                        <p className={`text-lg mb-8 ${styles.subtitle}`}>{subtitle}</p>
                    </AnimatedSection>
                )}
                <AnimatedSection animation="fade-up" delay={200}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href={primaryCTA.href}>
                            <Button
                                variant={variant === 'primary' ? 'ghost' : 'primary'}
                                size="lg"
                                className={variant === 'primary' ? styles.primaryBtn : ''}
                            >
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
                        {secondaryCTA && (
                            <Link href={secondaryCTA.href}>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className={variant === 'primary' ? styles.secondaryBtn : ''}
                                >
                                    {secondaryCTA.label}
                                </Button>
                            </Link>
                        )}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}

