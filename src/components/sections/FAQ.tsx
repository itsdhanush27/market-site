'use client';

import React, { useState } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQProps {
    faqs?: FAQItem[];
}

const defaultFAQs: FAQItem[] = [
    {
        question: 'Is this a real project?',
        answer: 'Yes! Inkluvo is a fully operational platform designed specifically for child and youth welfare organizations. We are actively serving organizations across Germany.',
    },
    {
        question: 'How much does this type of project cost?',
        answer: 'Pricing depends on your organization size and needs. We offer flexible plans starting from basic to enterprise. Contact us for a personalized quote.',
    },
    {
        question: 'Are you able to make a mobile application?',
        answer: 'Yes, we offer mobile apps for both iOS and Android. Our mobile solution allows staff to access key features on the go, ensuring seamless workflow anywhere.',
    },
    {
        question: 'Why do you need my personal info?',
        answer: 'We collect only essential information needed to provide our services and ensure security. All data is handled in full compliance with GDPR and stored securely in EU data centers.',
    },
    {
        question: 'How can I contact you?',
        answer: 'You can reach us through our contact form, email at info@inkluvo.de, or schedule a demo call. Our team typically responds within 24 hours.',
    },
];

export default function FAQ({ faqs = defaultFAQs }: FAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 px-4" id="faq">
            <div className="max-w-6xl mx-auto">
                <AnimatedSection animation="fade-up">
                    <div className="card-mota-lg p-8 md:p-16">
                        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                            {/* Left Side - Title */}
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
                                    You ask —<br />we answer.
                                </h2>
                                <p className="text-neutral-500 mt-4">
                                    All you want to know about product.
                                </p>
                            </div>

                            {/* Right Side - Accordion */}
                            <div>
                                <div className="divide-y divide-neutral-100">
                                    {faqs.map((faq, index) => (
                                        <FAQAccordionItem
                                            key={index}
                                            question={faq.question}
                                            answer={faq.answer}
                                            isOpen={openIndex === index}
                                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}

interface FAQAccordionItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

function FAQAccordionItem({ question, answer, isOpen, onClick }: FAQAccordionItemProps) {
    return (
        <div className="py-6">
            <button
                className="w-full flex items-center justify-between text-left group"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span className="text-lg font-medium text-neutral-900 group-hover:text-primary-600 transition-colors pr-8">
                    {question}
                </span>
                <svg
                    className={`w-5 h-5 text-neutral-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''
                        }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-neutral-600 leading-relaxed">
                    {answer}
                </p>
            </div>
        </div>
    );
}
