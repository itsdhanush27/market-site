import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ExpandableDetails from '@/components/ui/ExpandableDetails';
import CTABanner from '@/components/sections/CTABanner';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
    title: 'AI Assisted Staffing & Shift Planning',
    description: 'Optimize workforce scheduling with AI-assisted shift planning. Smart recommendations with human oversight.',
};

const features = [
    {
        title: 'Intelligent Shift Optimization',
        description: 'AI analyzes patterns and constraints to suggest optimal shift distributions that balance workload and preferences.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: 'Qualification Matching',
        description: 'Automatically considers staff qualifications, certifications, and experience when suggesting assignments.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
    },
    {
        title: 'Compliance Checking',
        description: 'Automated validation against labor laws, rest periods, and organizational policies.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        title: 'Fair Distribution',
        description: 'Ensures equitable distribution of popular and less popular shifts across the team.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
        ),
    },
    {
        title: 'Preference Consideration',
        description: 'Takes staff preferences into account while balancing organizational needs.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
    },
    {
        title: 'Absence Management',
        description: 'Quickly find qualified replacements when unexpected absences occur.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
        ),
    },
];

const benefits = [
    {
        metric: '40%',
        label: 'Less time spent on scheduling',
    },
    {
        metric: '95%',
        label: 'Compliance accuracy',
    },
    {
        metric: '30%',
        label: 'Reduction in scheduling conflicts',
    },
    {
        metric: '25%',
        label: 'Improvement in staff satisfaction',
    },
];

export default function StaffingPlanningPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-secondary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <Badge variant="secondary" size="md" className="mb-6">
                            AI Staffing & Planning
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            Optimize Schedules with
                            <span className="text-gradient block">Intelligent Assistance</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            AI-powered shift planning that considers qualifications, compliance,
                            and fairness — while keeping scheduling decisions in human hands.
                        </p>
                    </div>
                </div>
            </section>

            {/* Benefits Metrics */}
            <SectionWrapper background="white" className="py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                {benefit.metric}
                            </div>
                            <div className="text-neutral-600 text-sm">
                                {benefit.label}
                            </div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* How It Works */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        How It Works
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        Simple, transparent, always with human oversight.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200 hidden md:block" />

                        {[
                            {
                                step: '01',
                                title: 'Define Requirements',
                                description: 'Set your staffing needs, required qualifications, and scheduling constraints.',
                            },
                            {
                                step: '02',
                                title: 'AI Analysis',
                                description: 'The AI analyzes available staff, preferences, compliance rules, and historical patterns.',
                            },
                            {
                                step: '03',
                                title: 'Review Suggestions',
                                description: 'Review AI-generated schedule suggestions with clear explanations for each recommendation.',
                            },
                            {
                                step: '04',
                                title: 'Approve & Adjust',
                                description: 'Accept, modify, or reject suggestions. You have full control over the final schedule.',
                            },
                            {
                                step: '05',
                                title: 'Publish & Notify',
                                description: 'Publish the approved schedule and automatically notify affected staff members.',
                            },
                        ].map((item, index) => (
                            <div key={index} className="relative flex gap-6 pb-8 last:pb-0">
                                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 z-10">
                                    {item.step}
                                </div>
                                <div className="pt-3">
                                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-neutral-600">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Features Grid */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Key Features
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} variant="bordered" padding="md">
                            <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center text-secondary-600 mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-neutral-600 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Important Notice */}
            <SectionWrapper background="light">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-secondary-50 border border-secondary-100 rounded-2xl p-8">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                                    Human Oversight Required
                                </h3>
                                <p className="text-secondary-700 leading-relaxed">
                                    All AI-generated schedules are suggestions only. Final approval
                                    always requires a qualified staff member to review and confirm.
                                    The system is designed to assist scheduling decisions, not make
                                    them autonomously.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Technical Details */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Technical Details
                    </h2>
                </div>

                <div className="max-w-3xl mx-auto">
                    <ExpandableDetails title="What data does the AI consider?">
                        <p className="mb-4">
                            The AI considers staff availability, qualifications, certifications,
                            working hour regulations, rest period requirements, historical patterns,
                            and stated preferences.
                        </p>
                        <p>
                            Sensitive personal data beyond what is necessary for scheduling is
                            never processed by the AI.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="How does compliance checking work?">
                        <p>
                            The system is configured with applicable labor laws and organizational
                            policies. Every suggested schedule is automatically validated against
                            these rules before being presented. Non-compliant suggestions are
                            flagged with explanations.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="Can staff submit preferences?">
                        <p>
                            Yes. Staff can submit availability, shift preferences, and time-off
                            requests through the platform. The AI considers these preferences
                            when generating suggestions while balancing organizational needs.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="How are emergency replacements handled?">
                        <p>
                            When unexpected absences occur, the AI can quickly suggest qualified
                            replacements based on availability, qualifications, and fairness
                            metrics. Urgent requests can be sent to available staff with one click.
                        </p>
                    </ExpandableDetails>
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
