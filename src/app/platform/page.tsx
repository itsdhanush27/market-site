'use client';

import React, { useState } from 'react';
import Hero from '@/components/sections/Hero';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTABanner from '@/components/sections/CTABanner';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function PlatformPage() {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const platformFunctions = [
        {
            title: '1. Client management & digital records',
            examples: ['Client records', 'Measures and approvals', 'Progress overviews'],
            content: `Clients are at the center of the work. Inkluvo provides digital client records in which professional, organizational, and service related information is brought together and interconnected. Responsibilities, measures, and progress are clearly traceable and form the basis for planning, documentation, and billing.`
        },
        {
            title: '2. Documentation & reporting (including AI)',
            examples: ['Daily and professional reports', 'Structured templates', 'AI assistance', 'Voice input (outlook)'],
            content: `Documentation is professional work. Inkluvo supports the creation of daily, weekly, and professional reports through clear structures and professional categories. Artificial intelligence is used in a targeted way as an assistive tool to prepare content and create clarity. Evaluation and approval always remain with people.`
        },
        {
            title: '3. Planning of work, time, and assignments',
            examples: ['Staffing and shift planning', 'Working hours and time accounts', 'Absences', 'Calendars'],
            content: `Working hours, shifts, assignments, and absences are planned together in Inkluvo. Staffing and shift planning, time tracking, absences, and calendars interlock and realistically reflect both planned and actual situations.`
        },
        {
            title: '4. Services, professional service hours & billing',
            examples: ['Professional service hours', 'Service records', 'Travel and mobility', 'Billing'],
            content: `Inkluvo supports the recording, allocation, and billing of services, time, and travel. Professional service hours and services are documented transparently and directly linked to clients, staff members, and billing processes.`
        },
        {
            title: '5. Budget, cash, and cost management',
            examples: ['Budget management', 'Cash books', 'Cost overviews'],
            content: `Budgets, cash accounts, and costs are managed in Inkluvo in a structured and audit compliant manner. Client, group, and staff cash accounts provide transparency at all times regarding budgets, expenditures, and usage.`
        },
        {
            title: '6. Staff management & organization',
            examples: ['Staff records', 'Qualifications and roles', 'Tasks and deadlines'],
            content: `Inkluvo also supports organizations in managing staff members, roles, and tasks. Digital staff records, qualifications, and responsibilities are clearly structured and linked to planning, documentation, and billing processes.`
        },
        {
            title: '7. Analytics & controlling',
            examples: ['Time and service overviews', 'Budget and utilization analyses', 'Individual dashboards'],
            content: `Inkluvo provides structured analyses of time, services, budgets, and utilization for management and organizations. These serve as a basis for control, planning, and well founded decision making.`
        }
    ];

    return (
        <>
            <Hero
                title="Platform &"
                titleHighlight="Functions"
                subtitle="A platform for coherent work processes"
            />

            <SectionWrapper background="white" className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <AnimatedSection animation="fade-up">
                        <div className="text-center mb-20">
                            <p className="text-xl md:text-2xl text-neutral-700 dark:text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                                Inkluvo does not represent child and youth welfare in individual modules, but as a connected system.
                                Documentation, planning, services, billing, and organization interlock and are based on a shared data foundation.
                            </p>
                            <p className="text-lg text-neutral-600 dark:text-neutral-400 mt-6">
                                The following functional areas show how this system logic is implemented in practice.
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="space-y-6">
                        {platformFunctions.map((func, index) => (
                            <AnimatedSection key={index} animation="fade-up" delay={index * 50}>
                                <div
                                    className={`group border rounded-[32px] overflow-hidden transition-all duration-500 ${expandedIndex === index
                                        ? 'border-primary-200 bg-primary-50/30 dark:bg-primary-900/20 dark:border-primary-800'
                                        : 'border-neutral-100 bg-white dark:bg-neutral-800 dark:border-neutral-700 hover:border-primary-100 dark:hover:border-primary-800 hover:shadow-lg hover:-translate-y-1'
                                        }`}
                                >
                                    <button
                                        onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                                        className="w-full flex items-center justify-between p-8 md:p-10 text-left"
                                    >
                                        <h3 className={`text-xl md:text-2xl font-bold transition-colors ${expandedIndex === index ? 'text-primary-700 dark:text-primary-400' : 'text-neutral-900 dark:text-neutral-100'
                                            }`}>
                                            {func.title}
                                        </h3>
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ml-4 ${expandedIndex === index
                                            ? 'bg-primary-600 text-white rotate-180 dark:bg-primary-500'
                                            : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-700 dark:text-neutral-300 group-hover:bg-primary-100 group-hover:text-primary-600 dark:group-hover:bg-primary-900 dark:group-hover:text-primary-400'
                                            }`}>
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </button>

                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedIndex === index ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                                        }`}>
                                        <div className="px-8 pb-10 md:px-10 md:pb-12 border-t border-primary-100/30 dark:border-primary-800/30 pt-8">
                                            <p className="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
                                                {func.content}
                                            </p>
                                            <div>
                                                <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider mb-3">Examples:</h4>
                                                <ul className="flex flex-wrap gap-2">
                                                    {func.examples.map((example, idx) => (
                                                        <li key={idx} className="px-4 py-2 bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-full text-sm text-neutral-800 dark:text-neutral-300">
                                                            {example}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            <CTABanner
                title="The system for your organization."
                subtitle="Experience how Inkluvo can support your workflows and give you more time for what matters."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
            />
        </>
    );
}
