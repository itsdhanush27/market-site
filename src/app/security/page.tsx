'use client';

import React from 'react';
import Hero from '@/components/sections/Hero';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTABanner from '@/components/sections/CTABanner';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function SecurityPage() {
    return (
        <>
            <Hero
                title="Security &"
                titleHighlight="Data Protection"
                subtitle="Security and data protection at Inkluvo"
            />

            <SectionWrapper background="white" className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <AnimatedSection animation="fade-up">
                        <div className="text-center mb-16">
                            <p className="text-xl md:text-2xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
                                The protection of sensitive data is of particular importance in child and youth welfare.
                                From the very beginning, Inkluvo has been designed so that data protection, security, and
                                traceability are integral parts of the platform.
                            </p>
                            <p className="text-lg text-neutral-500 mt-6 max-w-2xl mx-auto">
                                The goal is not the most extensive possible processing of data, but a responsible and
                                purpose bound handling of sensitive information.
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* Data protection and GDPR */}
                    <AnimatedSection animation="fade-up" delay={100}>
                        <div className="bg-neutral-50 rounded-[32px] p-8 md:p-12 border border-neutral-100 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Data protection and GDPR
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Inkluvo processes personal data exclusively on behalf of and within the scope of use by
                                    the respective organizations. Data sovereignty remains with the organizations themselves at all times.
                                </p>
                                <p>
                                    Data is processed only to the extent necessary for operating the platform and providing
                                    the intended functions. Beyond this, there is no independent or purpose alien use of data by Inkluvo.
                                </p>
                                <p>
                                    Inkluvo meets the requirements of the General Data Protection Regulation and
                                    consistently implements them in the technical and organizational design of the platform.
                                    Data protection is not a downstream process, but an integral part of Inkluvo's system logic.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Data hosting and infrastructure */}
                    <AnimatedSection animation="fade-up" delay={200}>
                        <div className="bg-white rounded-[32px] p-8 md:p-12 border border-neutral-200 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Data hosting and infrastructure
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Data processing takes place exclusively on servers in Germany.
                                </p>
                                <p>
                                    Only providers and infrastructures that comply with applicable data protection
                                    requirements are used.
                                </p>
                                <p>
                                    Data backup, availability, and protection against unauthorized access are taken into
                                    account at the system level.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Access, roles, and permissions */}
                    <AnimatedSection animation="fade-up" delay={300}>
                        <div className="bg-neutral-50 rounded-[32px] p-8 md:p-12 border border-neutral-100 mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Access, roles, and permissions
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Inkluvo works with clear role and permission concepts.
                                </p>
                                <p>
                                    Access to data and functions is limited to what is necessary in each case and can be
                                    individually adjusted by you for every person in your organization.
                                </p>
                                <p>
                                    This ensures that information is only visible where it is required for the respective task.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Traceability and control */}
                    <AnimatedSection animation="fade-up" delay={400}>
                        <div className="bg-white rounded-[32px] p-8 md:p-12 border border-neutral-200">
                            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
                                Traceability and control
                            </h2>
                            <div className="prose prose-lg max-w-none text-neutral-600 space-y-4">
                                <p>
                                    Changes to relevant content are traceable.
                                </p>
                                <p>
                                    Editing steps and responsibilities remain transparent without unnecessarily complicating
                                    work processes.
                                </p>
                                <p>
                                    This supports both internal collaboration and compliance with organizational and legal
                                    requirements.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Questions about our security?"
                subtitle="Our team is happy to discuss security requirements and provide additional documentation."
                primaryCTA={{ label: 'Contact Us', href: '/contact' }}
            />
        </>
    );
}
