'use client';

import React, { useState } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: 'How long will the implementation of Inkluvo take?',
            answer:
                'The implementation timeline depends on the size of your organization and specific requirements. For small facilities, basic setup can be completed within 2-4 weeks. Larger organizations with multiple locations may require 6-8 weeks. We provide dedicated onboarding support and training throughout the process.',
        },
        {
            question: 'Can multiple facilities of the same organization use the software?',
            answer:
                'Yes, absolutely! Our Pro and Enterprise plans are specifically designed for multi-site management. You can centrally manage multiple facilities while maintaining individual facility settings and permissions. The Enterprise plan offers advanced features for umbrella organizations managing several institutions.',
        },
        {
            question: 'How secure is the data in Inkluvo?',
            answer:
                'Data security is our top priority. All data is hosted on secure servers in Germany, ensuring full GDPR compliance. We use end-to-end encryption, regular security audits, and strict access controls. Enterprise customers can opt for on-premise hosting for additional control. We are certified according to industry standards and undergo regular third-party security assessments.',
        },
        {
            question: 'Can I test Inkluvo before buying it?',
            answer:
                'Yes! We offer a free demo and trial period for all our plans. Contact us to schedule a personalized demo where we can show you how Inkluvo works with your specific use cases. We also provide a 30-day trial period with full access to features so you can evaluate the platform with your team.',
        },
        {
            question: 'What happens to my existing data?',
            answer:
                'We provide comprehensive data migration support. Our team will work with you to safely transfer your existing data from spreadsheets, other software systems, or paper records into Inkluvo. We ensure data integrity throughout the process and provide validation steps. Your historical records remain accessible and can be imported with full audit trails.',
        },
        {
            question: 'Are there training courses for my employees?',
            answer:
                'Yes, training is included in all our plans. We offer live onboarding sessions, video tutorials, comprehensive documentation, and ongoing support. For Enterprise customers, we provide customized training programs and dedicated account managers. We also offer regular webinars on new features and best practices.',
        },
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-background pt-20 sm:pt-24 pb-12 sm:pb-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
                <AnimatedSection animation="fade-up">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-8 sm:mb-12 lg:mb-16">
                        Frequently Asked Questions
                    </h1>
                </AnimatedSection>

                <div className="space-y-3 sm:space-y-4">
                    {faqs.map((faq, index) => (
                        <AnimatedSection key={index} animation="fade-up" delay={index * 50}>
                            <div className="bg-white rounded-lg sm:rounded-xl border border-neutral-200 overflow-hidden">
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors"
                                >
                                    <span className="text-base sm:text-lg font-medium text-neutral-900 pr-4 sm:pr-8">
                                        {faq.question}
                                    </span>
                                    <svg
                                        className={`w-5 h-5 sm:w-6 sm:h-6 text-neutral-400 flex-shrink-0 transition-transform ${
                                            openIndex === index ? 'rotate-45' : ''
                                        }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 4v16m8-8H4"
                                        />
                                    </svg>
                                </button>
                                {openIndex === index && (
                                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-1 sm:pt-2">
                                        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
}
