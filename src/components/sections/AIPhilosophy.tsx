'use client';

import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface Principle {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const principles: Principle[] = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        ),
        title: 'Full Transparency',
        description:
            'Every AI suggestion is clearly marked and explained. You always know when AI is involved and why specific recommendations are made.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: 'Complete Traceability',
        description:
            'Full audit trails for all AI-assisted actions. Every suggestion, edit, and decision path is documented for compliance and review.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        title: 'Human Responsibility',
        description:
            'AI assists, humans decide. Every critical decision remains in the hands of qualified professionals. AI never acts autonomously.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Privacy by Design',
        description:
            'Data protection is built into every feature. Sensitive information is handled with the highest security standards.',
    },
];

export default function AIPhilosophy() {
    return (
        <SectionWrapper background="gradient" id="philosophy">
            <AnimatedSection animation="fade-up" className="text-center mb-16">
                <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                    Our AI Philosophy
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                    AI That Supports, Never Decides
                </h2>
                <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                    In child and youth welfare, every decision matters. Our AI is designed
                    to assist professionals while ensuring complete transparency and human
                    oversight.
                </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-8">
                {principles.map((principle, index) => (
                    <AnimatedSection
                        key={index}
                        animation="fade-up"
                        delay={index * 100}
                    >
                        <Card
                            variant="bordered"
                            padding="lg"
                            className="flex gap-6 h-full"
                        >
                            <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                                {principle.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                                    {principle.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {principle.description}
                                </p>
                            </div>
                        </Card>
                    </AnimatedSection>
                ))}
            </div>

            <AnimatedSection animation="fade-up" delay={400}>
                <div className="mt-12 p-6 bg-primary-50 rounded-2xl border border-primary-100">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary-900 mb-1">
                                Important: AI is Never a Decision-Maker
                            </h4>
                            <p className="text-primary-700 text-sm leading-relaxed">
                                All AI features in Inkluvo are explicitly designed as assistive tools.
                                Final decisions regarding child and youth welfare always rest with
                                qualified human professionals. AI suggestions require explicit human
                                approval before any action is taken.
                            </p>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
        </SectionWrapper>
    );
}

