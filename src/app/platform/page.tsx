import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ExpandableDetails from '@/components/ui/ExpandableDetails';
import CTABanner from '@/components/sections/CTABanner';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
    title: 'Platform & Functions',
    description: 'Explore Inkluvo\'s comprehensive platform for child and youth welfare. Case management, documentation, and collaboration tools in one place.',
};

const platformFeatures = [
    {
        category: 'Case Management',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
        features: [
            'Comprehensive case tracking',
            'Timeline and history views',
            'Document attachment and management',
            'Task and milestone tracking',
            'Participant and contact management',
        ],
    },
    {
        category: 'Documentation',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        features: [
            'AI-assisted report creation',
            'Customizable templates',
            'Version control and history',
            'Digital signatures',
            'Export to multiple formats',
        ],
    },
    {
        category: 'Planning & Scheduling',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        features: [
            'AI-assisted shift planning',
            'Appointment scheduling',
            'Resource allocation',
            'Calendar integrations',
            'Automated reminders',
        ],
    },
    {
        category: 'Communication',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        ),
        features: [
            'Secure internal messaging',
            'Team collaboration spaces',
            'Notification management',
            'Email integration',
            'Activity feeds',
        ],
    },
    {
        category: 'Reporting & Analytics',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        features: [
            'Customizable dashboards',
            'Operational metrics',
            'Compliance reporting',
            'Export and data visualization',
            'Trend analysis',
        ],
    },
    {
        category: 'Administration',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        features: [
            'User and role management',
            'Organization settings',
            'Workflow customization',
            'Integration configuration',
            'Audit logging',
        ],
    },
];

const integrations = [
    'Calendar systems (Outlook, Google)',
    'Email providers',
    'Document management systems',
    'HR systems',
    'Existing case management tools',
    'Custom API integrations',
];

export default function PlatformPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <Badge variant="primary" size="md" className="mb-6">
                            Platform
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            One Platform for
                            <span className="text-gradient block">Complete Care Management</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            Everything your organization needs in one secure, intuitive platform.
                            Case management, documentation, scheduling, and collaboration —
                            designed specifically for child and youth welfare.
                        </p>
                    </div>
                </div>
            </section>

            {/* Platform Overview */}
            <SectionWrapper background="white">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Comprehensive Functionality
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        Purpose-built tools that work together seamlessly.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {platformFeatures.map((category, index) => (
                        <Card key={index} variant="bordered" padding="lg" hover>
                            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                                {category.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                                {category.category}
                            </h3>
                            <ul className="space-y-2">
                                {category.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-start gap-2 text-neutral-600 text-sm">
                                        <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* User Experience */}
            <SectionWrapper background="light">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                            Designed for Real Users
                        </h2>
                        <p className="text-neutral-600 leading-relaxed mb-6">
                            We developed Inkluvo in close collaboration with welfare professionals
                            to ensure the platform fits real-world workflows and addresses actual
                            pain points.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0 mt-0.5">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-neutral-900">Fast & Intuitive</h4>
                                    <p className="text-neutral-600 text-sm">Minimal clicks, maximum efficiency. Get things done without fighting the software.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0 mt-0.5">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-neutral-900">Mobile Ready</h4>
                                    <p className="text-neutral-600 text-sm">Access critical information from any device, anytime, anywhere.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0 mt-0.5">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-neutral-900">Customizable</h4>
                                    <p className="text-neutral-600 text-sm">Adapt workflows, templates, and views to your organization&apos;s needs.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                        <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                    <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="h-3 bg-neutral-200 rounded w-24 mb-2" />
                                    <div className="h-2 bg-neutral-100 rounded w-16" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-3 bg-neutral-100 rounded w-full" />
                                <div className="h-3 bg-neutral-100 rounded w-5/6" />
                                <div className="h-3 bg-primary-100 rounded w-4/6" />
                            </div>
                            <div className="mt-6 flex gap-2">
                                <div className="h-8 bg-primary-500 rounded-lg flex-1" />
                                <div className="h-8 bg-neutral-100 rounded-lg w-20" />
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Integrations */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Seamless Integrations
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        Connect Inkluvo with your existing tools and systems.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {integrations.map((integration, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 p-4 bg-neutral-50 rounded-lg"
                            >
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-neutral-700">{integration}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Technical Details */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Technical Specifications
                    </h2>
                </div>

                <div className="max-w-3xl mx-auto">
                    <ExpandableDetails title="Deployment Options">
                        <p className="mb-4">
                            Inkluvo is available as a fully managed cloud solution hosted in
                            EU data centers. On-premise deployment is available for organizations
                            with specific requirements.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="Browser Support">
                        <p>
                            Inkluvo works with all modern browsers including Chrome, Firefox,
                            Safari, and Edge. Mobile browsers on iOS and Android are fully
                            supported for on-the-go access.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="API Access">
                        <p>
                            A comprehensive REST API is available for custom integrations.
                            Detailed documentation and sandbox environments are provided
                            for development teams.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="Data Import/Export">
                        <p>
                            Import existing data from common file formats and other systems.
                            Export capabilities ensure you always have access to your data
                            in standard formats.
                        </p>
                    </ExpandableDetails>
                </div>
            </SectionWrapper>

            <CTABanner
                title="See the platform in action"
                subtitle="Schedule a personalized demo to explore how Inkluvo can work for your organization."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
                secondaryCTA={{ label: 'View Security', href: '/security' }}
            />
        </>
    );
}
