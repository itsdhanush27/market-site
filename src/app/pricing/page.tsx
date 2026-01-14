import React from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
    title: 'Pricing',
    description: 'Choose the perfect plan for your organization',
};

export default function PricingPage() {
    const plans = [
        {
            name: 'base',
            price: '€19.90',
            period: '/User',
            description: 'Ideal for small facilities and residential groups',
            features: [
                'Digital client files',
                'Care planning',
                'documentation',
                'Basic billing',
                'GDPR compliant',
                'Email support',
                'Training for your team',
            ],
            buttonText: 'Request a quote',
            buttonVariant: 'outline',
        },
        {
            name: 'Per',
            price: '€24.90',
            period: '/User',
            description: 'For larger facilities with multiple locations',
            badge: 'Most popular choice',
            features: [
                'Everything from basic',
                'Service and deployment planning',
                'Extended billing',
                'Reporting & Analysis',
                'Multi-site management',
                'GDPR compliant',
                'Priority support',
                'Regular updates',
            ],
            buttonText: 'Request a quote',
            buttonVariant: 'primary',
            highlighted: true,
        },
        {
            name: 'Enterprise',
            price: 'Upon request',
            period: '',
            description: 'For umbrella organizations and large organizations',
            features: [
                'Everything from Pro',
                'Central administration of several institutions',
                'Individual adjustments',
                'API access',
                'Dedicated Account Manager',
                'SSO & enhanced security',
                'GDPR compliant',
                'On-Premise Hosting',
            ],
            buttonText: 'Request a quote',
            buttonVariant: 'outline',
        },
    ];

    return (
        <div className="min-h-screen bg-background pt-20 sm:pt-24 pb-12 sm:pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {plans.map((plan, index) => (
                        <AnimatedSection key={plan.name} animation="fade-up" delay={index * 100}>
                            <div
                                className={`relative bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 h-full flex flex-col ${
                                    plan.highlighted
                                        ? 'shadow-2xl border-2 border-neutral-900'
                                        : 'shadow-lg border border-neutral-200'
                                }`}
                            >
                                {plan.badge && (
                                    <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                                        <span className="bg-neutral-800 text-white text-xs font-medium px-3 sm:px-4 py-1 sm:py-1.5 rounded-full whitespace-nowrap">
                                            {plan.badge}
                                        </span>
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2 sm:mb-3">
                                        {plan.name}
                                    </h3>
                                    <div className="flex items-baseline gap-1 mb-2 sm:mb-3">
                                        <span className="text-3xl sm:text-4xl font-bold text-neutral-900">
                                            {plan.price}
                                        </span>
                                        {plan.period && (
                                            <span className="text-sm sm:text-base text-neutral-500">{plan.period}</span>
                                        )}
                                    </div>
                                    <p className="text-xs sm:text-sm text-neutral-600">{plan.description}</p>
                                </div>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <svg
                                                className="w-5 h-5 text-neutral-900 flex-shrink-0 mt-0.5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                            <span className="text-neutral-700 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    className={`w-full py-3 px-6 rounded-full font-medium transition-all ${
                                        plan.buttonVariant === 'primary'
                                            ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                                            : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                                    }`}
                                >
                                    {plan.buttonText}
                                </button>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
}
