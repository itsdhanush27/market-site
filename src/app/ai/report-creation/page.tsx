import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ExpandableDetails from '@/components/ui/ExpandableDetails';
import CTABanner from '@/components/sections/CTABanner';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
    title: 'AI Supported Report Creation',
    description: 'Streamline documentation with AI-assisted report creation. Intelligent suggestions with full human control and complete traceability.',
};

const features = [
    {
        title: 'Smart Text Suggestions',
        description: 'AI analyzes context and provides intelligent text suggestions that match your writing style and organizational standards.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
        ),
    },
    {
        title: 'Template Automation',
        description: 'Pre-built templates for common report types that can be customized to your specific needs and regulatory requirements.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
            </svg>
        ),
    },
    {
        title: 'Consistency Checking',
        description: 'Automated checks ensure consistency across documents, reducing errors and improving overall documentation quality.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        title: 'Version Control',
        description: 'Track all changes with complete version history. See who made what changes and when, with easy rollback options.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        title: 'AI Transparency',
        description: 'Every AI suggestion is clearly marked. You always know what text was AI-generated vs. human-written.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        ),
    },
    {
        title: 'Audit Trail',
        description: 'Complete documentation of all AI interactions for compliance and quality assurance purposes.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        ),
    },
];

const useCases = [
    {
        title: 'Case Documentation',
        description: 'Create comprehensive case reports with AI assistance that helps structure information, suggest relevant sections, and ensure completeness.',
    },
    {
        title: 'Progress Reports',
        description: 'Generate regular progress updates efficiently while maintaining consistency in format and terminology across all reports.',
    },
    {
        title: 'Court Documentation',
        description: 'Prepare formal documentation with proper legal language and formatting, with AI suggestions for completeness.',
    },
    {
        title: 'Handover Notes',
        description: 'Create detailed handover documentation when transitioning cases, ensuring no critical information is missed.',
    },
];

export default function ReportCreationPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <Badge variant="primary" size="md" className="mb-6">
                            AI Report Creation
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            Streamline Documentation with
                            <span className="text-gradient block">Intelligent Assistance</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            Create comprehensive reports faster without compromising quality.
                            Our AI suggests, you decide. Every word remains under your control.
                        </p>
                    </div>
                </div>
            </section>

            {/* Problem/Solution */}
            <SectionWrapper background="white">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                            The Challenge
                        </h2>
                        <p className="text-neutral-600 leading-relaxed mb-6">
                            Welfare professionals spend countless hours on documentation — time that
                            could be spent with the children and families they serve. Reports need
                            to be thorough, consistent, and compliant, creating a significant
                            administrative burden.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-neutral-600">
                                <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Hours spent on repetitive documentation tasks
                            </li>
                            <li className="flex items-start gap-3 text-neutral-600">
                                <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Inconsistency across different team members
                            </li>
                            <li className="flex items-start gap-3 text-neutral-600">
                                <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Risk of missing required information
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                            The Solution
                        </h2>
                        <p className="text-neutral-600 leading-relaxed mb-6">
                            Inkluvo&apos;s AI-assisted report creation helps you work faster while
                            maintaining the highest quality standards. The AI suggests, formats,
                            and checks — but every decision remains yours.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-neutral-600">
                                <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Reduce documentation time by up to 50%
                            </li>
                            <li className="flex items-start gap-3 text-neutral-600">
                                <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Ensure consistency with organizational standards
                            </li>
                            <li className="flex items-start gap-3 text-neutral-600">
                                <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Complete traceability for compliance
                            </li>
                        </ul>
                    </div>
                </div>
            </SectionWrapper>

            {/* Features Grid */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Key Features
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        Powerful tools designed with welfare professionals in mind.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} variant="elevated" padding="md">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-4">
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

            {/* Use Cases */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Common Use Cases
                    </h2>
                </div>

                <div className="max-w-3xl mx-auto">
                    {useCases.map((useCase, index) => (
                        <ExpandableDetails key={index} title={useCase.title}>
                            <p>{useCase.description}</p>
                        </ExpandableDetails>
                    ))}
                </div>
            </SectionWrapper>

            {/* Technical Details */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Technical Details
                    </h2>
                </div>

                <div className="max-w-3xl mx-auto">
                    <ExpandableDetails title="How does the AI generate suggestions?">
                        <p className="mb-4">
                            Our AI uses advanced language models trained on general documentation
                            patterns — never on actual case data. When you write, the AI analyzes
                            the context and structure to provide relevant suggestions.
                        </p>
                        <p>
                            All suggestions are clearly marked as AI-generated and require explicit
                            acceptance before being incorporated into your document.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="Is my data used to train the AI?">
                        <p>
                            No. Your case data and documents are never used for AI training.
                            All processing happens in real-time with strict data protection measures.
                            Your data stays yours.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="How is traceability ensured?">
                        <p className="mb-4">
                            Every AI interaction is logged with timestamps and user identification.
                            You can see exactly which parts of a document were AI-suggested and
                            which were human-written.
                        </p>
                        <p>
                            Complete audit trails are available for compliance reviews and quality
                            assurance purposes.
                        </p>
                    </ExpandableDetails>

                    <ExpandableDetails title="Can I customize the templates?">
                        <p>
                            Yes. Organizations can create and customize templates to match their
                            specific requirements, terminology, and regulatory needs. Standard
                            templates are provided as starting points.
                        </p>
                    </ExpandableDetails>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Ready to transform your documentation workflow?"
                subtitle="See how AI-assisted report creation can help your team work more efficiently."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
                secondaryCTA={{ label: 'View All AI Solutions', href: '/ai' }}
            />
        </>
    );
}
