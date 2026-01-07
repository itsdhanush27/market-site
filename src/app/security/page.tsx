import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ExpandableDetails from '@/components/ui/ExpandableDetails';
import CTABanner from '@/components/sections/CTABanner';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
    title: 'Security & Data Protection',
    description: 'Enterprise-grade security and GDPR compliance. Learn how Inkluvo protects your sensitive data.',
};

const securityFeatures = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
        ),
        title: 'End-to-End Encryption',
        description: 'All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Your sensitive information is always protected.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'GDPR Compliance',
        description: 'Full compliance with European data protection regulations. Data processing agreements and documentation included.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
        ),
        title: 'Access Controls',
        description: 'Role-based access control (RBAC) ensures users only see what they need. Fine-grained permissions for every feature.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        ),
        title: 'Complete Audit Trails',
        description: 'Every action is logged with timestamps and user identification. Full traceability for compliance and review.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
        ),
        title: 'EU Data Centers',
        description: 'All data is processed and stored exclusively in EU data centers. No data transfer outside the European Union.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
        title: 'Regular Backups',
        description: 'Automated backups with geo-redundancy ensure your data is always safe and recoverable.',
    },
];

const certifications = [
    {
        name: 'ISO 27001',
        description: 'Information Security Management',
        icon: (
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        name: 'GDPR',
        description: 'Data Protection Compliance',
        icon: (
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
        ),
    },
    {
        name: 'SOC 2 Type II',
        description: 'Security & Availability',
        icon: (
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

export default function SecurityPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <Badge variant="primary" size="md" className="mb-6">
                            Security
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            Your Data Security is
                            <span className="text-gradient block">Our Top Priority</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            Working with sensitive data in child and youth welfare requires the
                            highest security standards. Inkluvo is built from the ground up with
                            security and privacy at its core.
                        </p>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <SectionWrapper background="white" className="py-12">
                <div className="flex flex-wrap justify-center items-center gap-12">
                    {certifications.map((cert, index) => (
                        <div key={index} className="text-center">
                            <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-3 text-primary-600">
                                {cert.icon}
                            </div>
                            <h3 className="font-semibold text-neutral-900">{cert.name}</h3>
                            <p className="text-sm text-neutral-500">{cert.description}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Security Features */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Enterprise-Grade Security
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        Comprehensive security measures to protect your organization&apos;s data.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {securityFeatures.map((feature, index) => (
                        <Card key={index} variant="elevated" padding="lg">
                            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-neutral-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Data Protection Commitment */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                            Our Data Protection Commitment
                        </h2>
                    </div>

                    <div className="bg-primary-50 border border-primary-100 rounded-2xl p-8 mb-8">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-primary-900 mb-2">
                                    Your Data Stays Yours
                                </h3>
                                <p className="text-primary-700 leading-relaxed">
                                    We never sell, share, or use your data for purposes other than
                                    providing the service. Your data is never used for AI training.
                                    You maintain full ownership and can export or delete your data
                                    at any time.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <Card variant="bordered" padding="md">
                            <h4 className="font-semibold text-neutral-900 mb-2">Data Minimization</h4>
                            <p className="text-neutral-600 text-sm">
                                We only collect and process data that is necessary for providing
                                the service. No unnecessary data collection.
                            </p>
                        </Card>
                        <Card variant="bordered" padding="md">
                            <h4 className="font-semibold text-neutral-900 mb-2">Right to Erasure</h4>
                            <p className="text-neutral-600 text-sm">
                                Request deletion of your data at any time. We ensure complete
                                removal from all systems and backups.
                            </p>
                        </Card>
                        <Card variant="bordered" padding="md">
                            <h4 className="font-semibold text-neutral-900 mb-2">Data Portability</h4>
                            <p className="text-neutral-600 text-sm">
                                Export your data in standard formats whenever needed. No lock-in,
                                full data ownership.
                            </p>
                        </Card>
                        <Card variant="bordered" padding="md">
                            <h4 className="font-semibold text-neutral-900 mb-2">Transparency</h4>
                            <p className="text-neutral-600 text-sm">
                                Clear documentation of what data we process and why. Regular
                                transparency reports available.
                            </p>
                        </Card>
                    </div>
                </div>
            </SectionWrapper>

            {/* Technical Details */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                        Technical Security Details
                    </h2>
                </div>

                <div className="max-w-3xl mx-auto">
                    <ExpandableDetails title="Infrastructure Security">
                        <p className="mb-4">
                            Our infrastructure is hosted in ISO 27001 certified data centers
                            within the European Union. We utilize redundant systems across
                            multiple availability zones for high availability.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-neutral-600">
                            <li>24/7 physical security and monitoring</li>
                            <li>Network firewalls and intrusion detection</li>
                            <li>DDoS protection</li>
                            <li>Regular security audits and penetration testing</li>
                        </ul>
                    </ExpandableDetails>

                    <ExpandableDetails title="Application Security">
                        <p className="mb-4">
                            Security is built into every layer of our application development process.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-neutral-600">
                            <li>Secure development lifecycle (SDL)</li>
                            <li>Regular code security reviews</li>
                            <li>Automated vulnerability scanning</li>
                            <li>Dependency monitoring and updates</li>
                            <li>Bug bounty program</li>
                        </ul>
                    </ExpandableDetails>

                    <ExpandableDetails title="Authentication & Access">
                        <p className="mb-4">
                            Multiple layers of authentication and access control protect your data.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-neutral-600">
                            <li>Multi-factor authentication (MFA)</li>
                            <li>Single Sign-On (SSO) support</li>
                            <li>Role-based access control (RBAC)</li>
                            <li>Session management and timeout</li>
                            <li>IP whitelisting options</li>
                        </ul>
                    </ExpandableDetails>

                    <ExpandableDetails title="Incident Response">
                        <p className="mb-4">
                            We have comprehensive procedures in place for handling security incidents.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-neutral-600">
                            <li>24/7 security monitoring</li>
                            <li>Documented incident response procedures</li>
                            <li>Breach notification within 72 hours as per GDPR</li>
                            <li>Regular incident response drills</li>
                        </ul>
                    </ExpandableDetails>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Questions about our security?"
                subtitle="Our team is happy to discuss security requirements and provide additional documentation."
                primaryCTA={{ label: 'Contact Us', href: '/contact' }}
                secondaryCTA={{ label: 'View Platform', href: '/platform' }}
            />
        </>
    );
}
