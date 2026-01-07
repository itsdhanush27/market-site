import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import CTABanner from '@/components/sections/CTABanner';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
    title: 'AI Solutions',
    description: 'Explore Inkluvo\'s AI-assisted solutions for child and youth welfare. AI that supports, never decides.',
};

const aiPrinciples = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        title: 'Human-Centered',
        description: 'Every AI feature is designed to augment human capabilities, not replace them.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        ),
        title: 'Transparent',
        description: 'All AI suggestions are clearly marked. You always know when AI is involved.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: 'Traceable',
        description: 'Complete audit trails for every AI-assisted action and recommendation.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Secure',
        description: 'Enterprise-grade security with GDPR compliance and data protection.',
    },
];

const aiProducts = [
    {
        title: 'AI Supported Report Creation',
        description: 'Streamline your documentation workflow with intelligent writing assistance that helps you create comprehensive reports faster without compromising quality.',
        href: '/ai/report-creation',
        features: ['Smart text suggestions', 'Template automation', 'Consistency checking', 'Full traceability'],
        color: 'primary',
    },
    {
        title: 'AI Assisted Staffing & Shift Planning',
        description: 'Optimize your workforce scheduling with intelligent recommendations that consider qualifications, availability, regulations, and preferences.',
        href: '/ai/staffing-planning',
        features: ['Shift optimization', 'Qualification matching', 'Compliance checking', 'Fair distribution'],
        color: 'secondary',
    },
];

export default function AIPage() {
    return (
        <>
            <Hero
                badge="AI Solutions"
                title="AI That Supports,"
                titleHighlight="Never Decides"
                subtitle="Our AI tools are designed to assist welfare professionals, not replace them. Every recommendation requires human approval, every action is traceable."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
                secondaryCTA={{ label: 'Learn More', href: '#products' }}
            />

            {/* AI Principles */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                        Our AI Philosophy
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        In child and youth welfare, every decision matters. Our AI is built with
                        core principles that ensure human professionals remain in control.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {aiPrinciples.map((principle, index) => (
                        <Card key={index} variant="bordered" padding="md" className="text-center">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary-600">
                                {principle.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                                {principle.title}
                            </h3>
                            <p className="text-neutral-600 text-sm">
                                {principle.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* AI Products */}
            <SectionWrapper background="light" id="products">
                <div className="text-center mb-12">
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        Our AI Products
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                        Powerful Tools, Human Control
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {aiProducts.map((product, index) => (
                        <Card key={index} variant="elevated" padding="lg" hover>
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-neutral-900 mb-3">
                                    {product.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {product.description}
                                </p>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {product.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-center gap-3 text-neutral-700">
                                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link href={product.href}>
                                <Button variant={product.color === 'primary' ? 'primary' : 'secondary'} fullWidth>
                                    Explore {product.title.split(' ')[0]} {product.title.split(' ')[1]}
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Button>
                            </Link>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Important Notice */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-primary-50 border border-primary-100 rounded-2xl p-8">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-primary-900 mb-2">
                                    Important: AI is Never a Decision-Maker
                                </h3>
                                <p className="text-primary-700 leading-relaxed mb-4">
                                    All AI features in Inkluvo are explicitly designed as assistive tools.
                                    Final decisions regarding child and youth welfare always rest with
                                    qualified human professionals. AI suggestions require explicit human
                                    approval before any action is taken.
                                </p>
                                <p className="text-primary-700 leading-relaxed">
                                    Our AI systems do not have access to individual case files or personal
                                    data during training. All processing happens with strict data protection
                                    measures in place.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Experience AI-assisted welfare management"
                subtitle="See how Inkluvo can help your organization work more efficiently while keeping humans in control."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
                secondaryCTA={{ label: 'View Security', href: '/security' }}
            />
        </>
    );
}
