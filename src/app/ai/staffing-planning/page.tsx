'use client';

import React, { useState } from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTABanner from '@/components/sections/CTABanner';
import Hero from '@/components/sections/Hero';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function StaffingPlanningPage() {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <>
            <Hero
                title="Artificial Intelligence in day to day work with Inkluvo"
                subtitle="How AI at Inkluvo supports day to day work, along typical workflows in child and youth welfare. Supportive, traceable, and under human responsibility."
            />

            <SectionWrapper background="white" className="py-24">
                <div className="max-w-4xl mx-auto">
                    <AnimatedSection animation="fade-up">
                        <div className="bg-secondary-50 rounded-[40px] p-8 md:p-16 border border-secondary-100">
                            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">
                                AI assisted staffing and shift planning
                            </h2>

                            <div className="grid md:grid-cols-2 gap-12 mb-12">
                                <div>
                                    <h3 className="text-xl font-bold text-secondary-600 mb-6 uppercase tracking-wider">What AI does here</h3>
                                    <ul className="space-y-4">
                                        {[
                                            'brings together relevant planning information',
                                            'takes defined criteria into account',
                                            'makes planning variants visible'
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-lg text-neutral-700">
                                                <svg className="w-6 h-6 text-secondary-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-6 uppercase tracking-wider">What remains with people</h3>
                                    <ul className="space-y-4">
                                        {[
                                            'review and adjustment',
                                            'decision on the final staffing and shift plan'
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-lg text-neutral-700">
                                                <svg className="w-6 h-6 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="text-center">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={() => setShowDetails(!showDetails)}
                                    className="mb-8"
                                >
                                    {showDetails ? 'Hide details' : 'Show details'}
                                    <svg className={`w-4 h-4 ml-2 transition-transform duration-300 ${showDetails ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </Button>

                                {showDetails && (
                                    <AnimatedSection animation="fade-up" className="text-left mt-8 p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm">
                                        <div className="prose prose-neutral prose-lg max-w-none text-neutral-600 space-y-6">
                                            <p>
                                                Staffing and shift planning in child and youth welfare is organizationally demanding. Availabilities, qualifications, legal frameworks, and individual situations must be considered simultaneously. Decisions are often made under time pressure and with a high need for coordination.
                                            </p>
                                            <p>
                                                With Inkluvo, you use artificial intelligence to provide preparatory support for staffing and shift planning. AI helps to bring together relevant information, take defined criteria into account, and make possible planning variants visible. It does not create automatic plans and does not make decisions about people, but supports orientation in complex planning situations.
                                            </p>
                                            <p>
                                                In everyday work, availabilities and relevant framework conditions are first recorded. On this basis, AI supports the preparation of possible proposals. These proposals serve as a foundation for further planning and can be reviewed, adjusted, or discarded. The decision on the final staffing and shift plan deliberately remains with the responsible persons.
                                            </p>
                                            <p>
                                                All steps in staffing and shift planning remain traceable. Criteria, assumptions, and proposals are transparently visible. There is no hidden automation, and responsibility for planning and decision making remains with people at all times.
                                            </p>
                                        </div>
                                    </AnimatedSection>
                                )}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            {/* Section 3: Outlook */}
            <SectionWrapper background="light" className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <AnimatedSection animation="fade-up">
                        <div className="text-center group">
                            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-8 transition-colors group-hover:text-primary-600">
                                Section 3: Outlook: voice input as additional support
                            </h2>
                            <div className="prose prose-neutral prose-lg max-w-2xl mx-auto text-neutral-600 space-y-4">
                                <p>In the future, report creation can also be supported through voice input.</p>
                                <p>Content can be captured by voice and then reviewed, supplemented, and approved.</p>
                                <p className="font-semibold text-neutral-800">The same principle applies here: AI provides preparatory support. Responsibility remains with people.</p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Ready to simplify your scheduling?"
                subtitle="See how AI-assisted staffing can help your organization work more efficiently."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
                secondaryCTA={{ label: 'View All AI Solutions', href: '/ai' }}
            />
        </>
    );
}
