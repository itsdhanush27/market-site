'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface Feature {
    icon: React.ReactNode;
    title: string;
    description: string;
}

interface FeaturesProps {
    badge?: string;
    title: string;
    subtitle?: string;
    features: Feature[];
    columns?: 2 | 3 | 4;
}

export default function Features({
    badge,
    title,
    subtitle,
    features,
    columns = 3,
}: FeaturesProps) {
    const gridCols = {
        2: 'md:grid-cols-2',
        3: 'md:grid-cols-2 lg:grid-cols-3',
        4: 'md:grid-cols-2 lg:grid-cols-4',
    };

    return (
        <SectionWrapper background="light" id="features">
            <AnimatedSection animation="fade-up" className="text-center mb-16">
                {badge && (
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        {badge}
                    </span>
                )}
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        {subtitle}
                    </p>
                )}
            </AnimatedSection>

            <div className={`grid ${gridCols[columns]} gap-8`}>
                {features.map((feature, index) => (
                    <AnimatedSection
                        key={index}
                        animation="fade-up"
                        delay={index * 100}
                    >
                        <Card
                            variant="elevated"
                            padding="lg"
                            hover
                            className="text-center h-full"
                        >
                            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-6 text-primary-600">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-neutral-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    </AnimatedSection>
                ))}
            </div>
        </SectionWrapper>
    );
}

