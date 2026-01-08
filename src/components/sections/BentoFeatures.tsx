'use client';

import React, { useRef } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface BentoFeature {
    number: string;
    label: string;
    title: string;
    description: string;
    backgroundText?: string;
    reverse?: boolean;
}

interface BentoFeaturesProps {
    features: BentoFeature[];
}

export default function BentoFeatures({ features }: BentoFeaturesProps) {
    return (
        <section className="py-24 overflow-hidden" id="features">
            {features.map((feature, index) => (
                <FeatureSection key={index} feature={feature} index={index} />
            ))}
        </section>
    );
}

function FeatureSection({ feature, index }: { feature: BentoFeature; index: number }) {
    const sectionRef = useRef<HTMLDivElement>(null);

    return (
        <div ref={sectionRef} className="relative py-20">
            {/* Background Text with parallax effect */}
            {feature.backgroundText && (
                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none overflow-hidden">
                    <AnimatedSection animation="fade-up" delay={200}>
                        <p className="bg-text text-center opacity-40 select-none">
                            {feature.backgroundText}
                        </p>
                    </AnimatedSection>
                </div>
            )}

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${feature.reverse ? 'lg:grid-flow-dense' : ''}`}>
                    {/* Text Content */}
                    <div className={feature.reverse ? 'lg:col-start-2' : ''}>
                        <AnimatedSection animation="fade-up">
                            {/* Section Number */}
                            <div className="section-number mb-4">{feature.number}</div>

                            {/* Purple Label */}
                            <span className="inline-block text-primary-500 font-semibold text-sm uppercase tracking-wider mb-4">
                                ● {feature.label}
                            </span>

                            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
                                {feature.title}
                            </h2>

                            <p className="text-lg text-neutral-500 leading-relaxed max-w-lg">
                                {feature.description}
                            </p>
                        </AnimatedSection>
                    </div>

                    {/* Mockup */}
                    <div className={feature.reverse ? 'lg:col-start-1' : ''}>
                        <AnimatedSection animation={feature.reverse ? 'fade-right' : 'fade-left'} delay={150}>
                            <FeatureMockup featureNumber={feature.number} featureTitle={feature.title} />
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FeatureMockup({ featureNumber, featureTitle }: { featureNumber: string; featureTitle: string }) {
    if (featureNumber === '01') {
        // AI Report Creation mockup
        return (
            <div className="card-mota-lg p-8 max-w-md mx-auto transform hover:scale-[1.02] transition-transform duration-500">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
                            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" transform="rotate(45 12 12)" />
                        </svg>
                    </div>
                    <span className="text-lg font-bold text-neutral-900">Inkluvo</span>
                </div>

                {/* Document Preview */}
                <div className="bg-neutral-50 rounded-2xl p-6 mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-3 bg-neutral-200 rounded w-3/4"></div>
                        <div className="h-3 bg-neutral-200 rounded w-full"></div>
                        <div className="h-3 bg-neutral-200 rounded w-5/6"></div>
                        <div className="h-3 bg-primary-200 rounded w-1/2"></div>
                    </div>
                </div>

                {/* AI Suggestion Badge */}
                <div className="flex items-center gap-3 p-4 bg-primary-50 rounded-xl border border-primary-100">
                    <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-neutral-900">AI Suggestion Ready</p>
                        <p className="text-xs text-neutral-500">Review and approve</p>
                    </div>
                </div>
            </div>
        );
    }

    if (featureNumber === '02') {
        // Shift Planning mockup
        return (
            <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 md:col-span-1">
                        <div className="card-mota-lg overflow-hidden aspect-[4/5] p-6 transform hover:scale-[1.02] transition-transform duration-500">
                            <h4 className="text-sm font-semibold text-neutral-900 mb-4">Weekly Schedule</h4>
                            <div className="space-y-2">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                                    <div key={day} className="flex items-center gap-2">
                                        <span className="text-xs text-neutral-500 w-8">{day}</span>
                                        <div className={`h-6 rounded ${i === 2 ? 'bg-primary-500 w-full' : i === 4 ? 'bg-highlight w-3/4' : 'bg-neutral-200 w-1/2'}`}></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="col-span-2 md:col-span-1 space-y-4">
                        <div className="card-mota overflow-hidden p-4 transform hover:scale-[1.02] transition-transform duration-500">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">M</div>
                                <div>
                                    <p className="text-sm font-medium text-neutral-900">Maria S.</p>
                                    <p className="text-xs text-green-600">Available</p>
                                </div>
                            </div>
                        </div>
                        <div className="card-mota overflow-hidden p-4 transform hover:scale-[1.02] transition-transform duration-500">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold">T</div>
                                <div>
                                    <p className="text-sm font-medium text-neutral-900">Thomas K.</p>
                                    <p className="text-xs text-neutral-500">On shift</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Floating notification */}
                <div className="absolute -top-4 -right-4 card-mota p-3 flex items-center gap-2 shadow-xl animate-float">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium text-neutral-900">Optimized!</span>
                </div>
            </div>
        );
    }

    if (featureNumber === '03') {
        // Security mockup
        return (
            <div className="card-mota-lg p-8 max-w-md mx-auto transform hover:scale-[1.02] transition-transform duration-500">
                <div className="flex items-center justify-center mb-8">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center">
                                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-neutral-700">GDPR Compliant</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-neutral-700">EU Data Centers</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-neutral-700">End-to-End Encryption</span>
                    </div>
                </div>
            </div>
        );
    }

    // Default mockup
    return (
        <div className="card-mota-lg p-8 max-w-md mx-auto transform hover:scale-[1.02] transition-transform duration-500">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
                        <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" transform="rotate(45 12 12)" />
                    </svg>
                </div>
                <span className="text-lg font-bold text-neutral-900">Inkluvo</span>
            </div>
            <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <p className="text-sm text-neutral-600">{featureTitle}</p>
            </div>
        </div>
    );
}
