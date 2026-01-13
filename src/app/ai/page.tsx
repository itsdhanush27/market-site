import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import CTABanner from '@/components/sections/CTABanner';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata: Metadata = {
    title: 'Artificial Intelligence at Inkluvo',
    description: 'Explore Inkluvo\'s AI-assisted solutions for child and youth welfare. AI that supports, never decides.',
};

export default function AIPage() {
    return (
        <>
            <Hero
                title="Artificial Intelligence at Inkluvo"
                subtitle="Daily work in child and youth welfare is characterized by complex information, high documentation requirements, and limited time resources. At the same time, professional responsibility remains indivisible."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
            />

            <SectionWrapper background="white" className="py-24">
                <div className="max-w-4xl mx-auto">
                    <AnimatedSection animation="fade-up">
                        <div className="prose prose-neutral prose-lg max-w-none text-neutral-600 mb-16">
                            <p className="text-xl md:text-2xl font-medium text-neutral-800 mb-8 leading-relaxed">
                                It is precisely within this field of tension that Inkluvo relies on artificial intelligence as an assistive tool.
                            </p>
                            <p>
                                With Inkluvo, you use AI to bring structure to information, support relieving work steps, and create clarity in complex workflows. This includes, among other things, the structured creation of daily and progress reports as well as the preparation of staffing and shift plans.
                            </p>
                            <p>
                                It is clearly defined what AI at Inkluvo does and what it deliberately does not do.
                            </p>
                            <p className="font-semibold text-neutral-900 border-l-4 border-primary-500 pl-6 py-2">
                                AI does not make decisions about people and does not replace professional assessments. Results are traceable, verifiable, and above all adjustable at any time.
                            </p>
                            <p>
                                This ensures that responsibility remains where it belongs: with the people who make pedagogical and organizational decisions every day.
                            </p>
                            <p className="text-xl font-bold text-neutral-900">
                                AI supports work quality, it does not replace it.
                            </p>
                        </div>

                        <div className="mt-20">
                            <h2 className="text-3xl font-bold text-neutral-900 mb-10 text-center">Further insights</h2>

                            <div className="grid md:grid-cols-2 gap-8">
                                <Card variant="elevated" padding="lg" hover className="flex flex-col h-full">
                                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">AI supported report creation</h3>
                                    <p className="text-neutral-600 mb-8 flex-grow">Structured preparation instead of automated evaluation</p>
                                    <Link href="/ai/report-creation">
                                        <Button variant="primary" fullWidth>
                                            View Report Creation
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </Button>
                                    </Link>
                                </Card>

                                <Card variant="elevated" padding="lg" hover className="flex flex-col h-full">
                                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">AI assisted staffing and shift planning</h3>
                                    <p className="text-neutral-600 mb-8 flex-grow">Suggestions based on criteria, decisions made by people</p>
                                    <Link href="/ai/staffing-planning">
                                        <Button variant="secondary" fullWidth>
                                            View Staffing & Planning
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </Button>
                                    </Link>
                                </Card>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Experience AI-assisted welfare management"
                subtitle="See how Inkluvo can help your organization work more efficiently while keeping humans in control."
                primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
            />
        </>
    );
}

