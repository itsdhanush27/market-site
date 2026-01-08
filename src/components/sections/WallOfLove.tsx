'use client';

import React from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface Testimonial {
    name: string;
    handle: string;
    avatar?: string;
    content: string;
    date: string;
}

interface WallOfLoveProps {
    testimonials: Testimonial[];
}

export default function WallOfLove({ testimonials }: WallOfLoveProps) {
    return (
        <section className="relative py-32 overflow-hidden" id="benefits">
            {/* Background Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <AnimatedSection animation="zoom-in" delay={0}>
                    <h2 className="text-[6rem] md:text-[10rem] lg:text-[14rem] font-bold text-neutral-200/50 whitespace-nowrap leading-none select-none">
                        Testimonials
                    </h2>
                </AnimatedSection>
            </div>

            {/* Section Header */}
            <div className="relative max-w-6xl mx-auto px-4 mb-16 text-center">
                <AnimatedSection animation="fade-up">
                    <span className="inline-block text-primary-500 font-semibold text-sm uppercase tracking-wider mb-4">
                        ● WHAT THEY SAY
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                        Trusted by Welfare Organizations
                    </h2>
                    <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
                        Join organizations across Germany who are transforming their workflows with Inkluvo.
                    </p>
                </AnimatedSection>
            </div>

            {/* Testimonial Cards - Grid Layout */}
            <div className="relative max-w-6xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <AnimatedSection
                            key={index}
                            animation="fade-up"
                            delay={index * 100}
                        >
                            <TestimonialCard testimonial={testimonial} index={index} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
    // Alternate rotation classes
    const rotationClasses = [
        '-rotate-1',
        'rotate-1',
        'rotate-0',
        '-rotate-1',
    ];

    const gradients = [
        'from-primary-400 to-primary-600',
        'from-teal-400 to-teal-600',
        'from-pink-400 to-pink-600',
        'from-highlight to-yellow-500',
    ];

    return (
        <div className={`card-mota p-6 shadow-lg transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${rotationClasses[index % 4]}`}>
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradients[index % 4]} flex items-center justify-center text-white font-bold text-lg`}>
                    {testimonial.name.charAt(0)}
                </div>
                <div>
                    <p className="font-semibold text-neutral-900">{testimonial.name}</p>
                    <p className="text-sm text-primary-600 font-medium">{testimonial.handle}</p>
                </div>
            </div>

            {/* Content */}
            <p className="text-neutral-700 mb-4 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                <span className="text-sm text-neutral-400">{testimonial.date}</span>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="w-4 h-4 text-highlight" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                </div>
            </div>
        </div>
    );
}
