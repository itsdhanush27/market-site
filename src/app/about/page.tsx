'use client';

import React from 'react';
import Hero from '@/components/sections/Hero';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTABanner from '@/components/sections/CTABanner';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function AboutPage() {
    return (
        <>
            <Hero
                title="About"
                titleHighlight="Inkluvo"
                subtitle="Digital support with responsibility"
            />

            <SectionWrapper background="white" className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    {/* Introduction */}
                    <AnimatedSection animation="fade-up">
                        <div className="prose prose-xl max-w-none text-neutral-600 mb-16">
                            <p className="text-xl md:text-2xl leading-relaxed">
                                Inkluvo was created from the conviction that digital systems in child and youth welfare should
                                provide support without displacing professional work or creating additional complexity.
                            </p>
                            <p className="text-lg leading-relaxed mt-6">
                                Requirements for organization, documentation, and traceability have increased significantly in
                                recent years. At the same time, professional work with people remains the central core. Inkluvo
                                addresses precisely this field of tension.
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* Our understanding of work */}
                    <AnimatedSection animation="fade-up" delay={100}>
                        <div className="bg-neutral-50 rounded-[32px] p-8 md:p-12 border border-neutral-100 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Our understanding of work in child and youth welfare
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Work in child and youth welfare is professionally demanding, responsible, and strongly shaped by
                                    everyday practice. Documentation, planning, coordination, and organization are not ends in
                                    themselves, but prerequisites for good professional work.
                                </p>
                                <p>
                                    Inkluvo does not view these activities as separate tasks, but as a connected working context.
                                    Accordingly, the platform does not map processes in isolation, but as a coherent system.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Technology as support */}
                    <AnimatedSection animation="fade-up" delay={200}>
                        <div className="bg-white rounded-[32px] p-8 md:p-12 border border-neutral-200 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Technology as support, not control
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Inkluvo understands digital systems as tools, not as decision making authorities.
                                    The use of artificial intelligence follows this principle as well.
                                </p>
                                <p>
                                    At Inkluvo, AI is used selectively where it can create structure, prepare information, or prepare
                                    proposals. Professional assessments, pedagogical responsibility, and organizational decisions
                                    deliberately remain with people.
                                </p>
                                <p>
                                    This understanding shapes both product development and the handling of sensitive data.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Responsibility, transparency, and traceability */}
                    <AnimatedSection animation="fade-up" delay={300}>
                        <div className="bg-neutral-50 rounded-[32px] p-8 md:p-12 border border-neutral-100 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Responsibility, transparency, and traceability
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Especially in the social sector, trust is a central prerequisite.
                                    Inkluvo therefore places particular emphasis on:
                                </p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>traceable system logic</li>
                                    <li>clear roles and responsibilities</li>
                                    <li>transparent support instead of hidden automation</li>
                                </ul>
                                <p>
                                    Security, data protection, and human control are not additions, but integral parts of the platform.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Who we develop Inkluvo for */}
                    <AnimatedSection animation="fade-up" delay={400}>
                        <div className="bg-primary-50/50 rounded-[32px] p-8 md:p-12 border border-primary-100">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Who we develop Inkluvo for
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-700 space-y-4">
                                <p>
                                    Inkluvo is aimed at organizations in child and youth welfare that want to digitally support their
                                    work without compromising professional standards.
                                </p>
                                <p>
                                    The platform is continuously developed further together with practice, with the goal of
                                    meaningfully supporting real work processes and creating sustainable structures in the long term.
                                </p>
                                <p className="font-semibold text-neutral-800 text-xl">
                                    Inkluvo stands for digital support with a clear stance.
                                    For systems that structure, connect, and relieve work – while keeping responsibility with people.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Let's work together"
                subtitle="We'd love to learn about your organization and how we can help."
                primaryCTA={{ label: 'Contact Us', href: '/contact' }}
            />
        </>
    );
}
