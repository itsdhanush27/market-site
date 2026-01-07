'use client';

import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface TrustIndicator {
    icon: React.ReactNode;
    label: string;
    description?: string;
}

interface TrustIndicatorsProps {
    title?: string;
    indicators: TrustIndicator[];
}

export default function TrustIndicators({ title, indicators }: TrustIndicatorsProps) {
    return (
        <SectionWrapper background="white" className="py-12 md:py-16">
            <div className="text-center">
                {title && (
                    <AnimatedSection animation="fade-down">
                        <p className="text-sm uppercase tracking-wider text-neutral-500 mb-8 font-medium">
                            {title}
                        </p>
                    </AnimatedSection>
                )}
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
                    {indicators.map((indicator, index) => (
                        <AnimatedSection
                            key={index}
                            animation="zoom-in"
                            delay={index * 100}
                        >
                            <div
                                className="flex flex-col items-center gap-2 text-neutral-400 hover:text-neutral-600 transition-colors group"
                            >
                                <div className="w-12 h-12 flex items-center justify-center text-neutral-300 group-hover:text-primary-500 transition-colors">
                                    {indicator.icon}
                                </div>
                                <span className="text-sm font-medium text-neutral-600">
                                    {indicator.label}
                                </span>
                                {indicator.description && (
                                    <span className="text-xs text-neutral-400">
                                        {indicator.description}
                                    </span>
                                )}
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}

