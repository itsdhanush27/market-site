import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ContactForm from '@/components/forms/ContactForm';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
    title: 'Contact Us | Request a Demo',
    description: 'Get in touch with Inkluvo. Request a demo or learn more about our AI-assisted solutions for child and youth welfare.',
};

const benefits = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        ),
        title: 'Personalized Demo',
        description: 'See Inkluvo in action with a demo tailored to your organization\'s specific needs.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Expert Consultation',
        description: 'Discuss your challenges with specialists who understand welfare workflows.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        title: 'No Obligation',
        description: 'Learn about our solutions with no pressure or commitment required.',
    },
];

const faqs = [
    {
        question: 'How long is the demo?',
        answer: 'Demos typically last 30-45 minutes, including time for questions. We can adjust based on your needs.',
    },
    {
        question: 'Who should attend the demo?',
        answer: 'We recommend including decision-makers and daily users. This helps ensure we address both strategic and practical questions.',
    },
    {
        question: 'Is there a free trial?',
        answer: 'Yes, we offer pilot programs for organizations to evaluate Inkluvo in their actual workflows before committing.',
    },
    {
        question: 'What languages do you support?',
        answer: 'Inkluvo is currently available in German and English. Additional language support is on our roadmap.',
    },
];

export default function ContactPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <Badge variant="primary" size="md" className="mb-6">
                            Get Started
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            Request a Demo
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            See how Inkluvo can help your organization work more efficiently.
                            Fill out the form below and we&apos;ll be in touch within 1-2 business days.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <SectionWrapper background="white" className="py-12">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div>
                        <Card variant="bordered" padding="lg">
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                                Tell us about your organization
                            </h2>
                            <ContactForm />
                        </Card>
                    </div>

                    {/* Benefits & Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-neutral-900 mb-8">
                            What to Expect
                        </h2>
                        <div className="space-y-6 mb-12">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                                        {benefit.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-neutral-900 mb-1">
                                            {benefit.title}
                                        </h3>
                                        <p className="text-neutral-600 text-sm">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Contact Info */}
                        <Card variant="glass" padding="lg" className="mb-8">
                            <h3 className="font-semibold text-neutral-900 mb-4">
                                Other Ways to Reach Us
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-neutral-600">
                                    <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span>info@inkluvo.de</span>
                                </div>
                                <div className="flex items-center gap-3 text-neutral-600">
                                    <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span>+49 (0) 123 456 789</span>
                                </div>
                                <div className="flex items-start gap-3 text-neutral-600">
                                    <svg className="w-5 h-5 text-primary-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>
                                        Inkluvo GmbH<br />
                                        Musterstraße 123<br />
                                        10115 Berlin<br />
                                        Germany
                                    </span>
                                </div>
                            </div>
                        </Card>

                        {/* FAQs */}
                        <div>
                            <h3 className="font-semibold text-neutral-900 mb-4">
                                Frequently Asked Questions
                            </h3>
                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <div key={index}>
                                        <h4 className="font-medium text-neutral-800 mb-1">
                                            {faq.question}
                                        </h4>
                                        <p className="text-neutral-600 text-sm">
                                            {faq.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
