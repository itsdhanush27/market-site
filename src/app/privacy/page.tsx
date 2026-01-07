import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy policy and data protection information for Inkluvo services.',
};

export default function PrivacyPage() {
    return (
        <>
            <section className="pt-32 pb-8 bg-gradient-to-b from-white to-neutral-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-4">Privacy Policy</h1>
                    <p className="text-neutral-600">
                        Last updated: January 2024
                    </p>
                </div>
            </section>

            <SectionWrapper background="white" className="py-12">
                <div className="max-w-4xl mx-auto prose prose-neutral">
                    <h2>1. Introduction</h2>
                    <p>
                        Inkluvo GmbH (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your
                        privacy. This Privacy Policy explains how we collect, use, disclose,
                        and safeguard your information when you visit our website or use our
                        services.
                    </p>

                    <h2>2. Data Controller</h2>
                    <p>
                        The data controller responsible for your personal data is:
                    </p>
                    <p>
                        <strong>Inkluvo GmbH</strong><br />
                        Musterstraße 123<br />
                        10115 Berlin, Germany<br />
                        Email: privacy@inkluvo.de<br />
                        Phone: +49 (0) 123 456 789
                    </p>

                    <h2>3. Data We Collect</h2>
                    <h3>3.1 Information You Provide</h3>
                    <p>We may collect information that you voluntarily provide, including:</p>
                    <ul>
                        <li>Contact information (name, email address, phone number)</li>
                        <li>Organization information (company name, role)</li>
                        <li>Communication content (messages, inquiries)</li>
                    </ul>

                    <h3>3.2 Automatically Collected Information</h3>
                    <p>When you visit our website, we may automatically collect:</p>
                    <ul>
                        <li>Device and browser information</li>
                        <li>IP address (anonymized)</li>
                        <li>Usage data (pages visited, time spent)</li>
                        <li>Cookies and similar technologies</li>
                    </ul>

                    <h2>4. How We Use Your Data</h2>
                    <p>We use the collected information for the following purposes:</p>
                    <ul>
                        <li>To respond to your inquiries and requests</li>
                        <li>To provide and improve our services</li>
                        <li>To send relevant communications (with your consent)</li>
                        <li>To analyze and improve our website</li>
                        <li>To comply with legal obligations</li>
                    </ul>

                    <h2>5. Legal Basis for Processing</h2>
                    <p>
                        We process your personal data based on the following legal grounds
                        under the GDPR:
                    </p>
                    <ul>
                        <li><strong>Consent (Art. 6(1)(a) GDPR):</strong> When you have given
                            explicit consent for specific processing activities</li>
                        <li><strong>Contract (Art. 6(1)(b) GDPR):</strong> When processing is
                            necessary for the performance of a contract</li>
                        <li><strong>Legitimate Interest (Art. 6(1)(f) GDPR):</strong> When we
                            have a legitimate business interest that does not override your rights</li>
                        <li><strong>Legal Obligation (Art. 6(1)(c) GDPR):</strong> When we are
                            required to process data by law</li>
                    </ul>

                    <h2>6. Data Sharing and Disclosure</h2>
                    <p>
                        We do not sell your personal data. We may share your information with:
                    </p>
                    <ul>
                        <li>Service providers who assist in our operations (under strict data
                            processing agreements)</li>
                        <li>Professional advisors (lawyers, accountants) when necessary</li>
                        <li>Government authorities when required by law</li>
                    </ul>
                    <p>
                        All third parties are required to maintain the confidentiality and
                        security of your data and may only process it for specified purposes.
                    </p>

                    <h2>7. International Data Transfers</h2>
                    <p>
                        Your data is processed and stored within the European Union. We do not
                        transfer personal data outside the EU/EEA unless required and then only
                        with appropriate safeguards in place (such as Standard Contractual
                        Clauses or an adequacy decision).
                    </p>

                    <h2>8. Data Retention</h2>
                    <p>
                        We retain your personal data only for as long as necessary to fulfill
                        the purposes for which it was collected, or as required by law.
                        Specific retention periods include:
                    </p>
                    <ul>
                        <li>Contact inquiries: 2 years after last interaction</li>
                        <li>Contract data: Duration of contract + legal retention periods</li>
                        <li>Marketing data: Until consent is withdrawn</li>
                    </ul>

                    <h2>9. Your Rights</h2>
                    <p>
                        Under the GDPR, you have the following rights regarding your personal data:
                    </p>
                    <ul>
                        <li><strong>Right of Access:</strong> Request a copy of your personal data</li>
                        <li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
                        <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
                        <li><strong>Right to Restrict Processing:</strong> Request limitation of processing</li>
                        <li><strong>Right to Data Portability:</strong> Receive your data in a structured format</li>
                        <li><strong>Right to Object:</strong> Object to processing based on legitimate interests</li>
                        <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
                    </ul>
                    <p>
                        To exercise your rights, please contact us at privacy@inkluvo.de.
                        We will respond within 30 days.
                    </p>

                    <h2>10. Cookies</h2>
                    <p>
                        Our website uses cookies to enhance your experience. Types of cookies
                        we use:
                    </p>
                    <ul>
                        <li><strong>Essential Cookies:</strong> Required for basic website functionality</li>
                        <li><strong>Analytics Cookies:</strong> Help us understand how visitors
                            use our site (only with consent)</li>
                        <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                    </ul>
                    <p>
                        You can manage your cookie preferences through our cookie consent banner
                        or your browser settings.
                    </p>

                    <h2>11. Security</h2>
                    <p>
                        We implement appropriate technical and organizational measures to
                        protect your personal data, including:
                    </p>
                    <ul>
                        <li>Encryption in transit (TLS) and at rest (AES-256)</li>
                        <li>Access controls and authentication</li>
                        <li>Regular security assessments</li>
                        <li>Employee training on data protection</li>
                    </ul>

                    <h2>12. Children&apos;s Privacy</h2>
                    <p>
                        Our website and services are not directed at individuals under 16 years
                        of age. We do not knowingly collect personal data from children.
                    </p>

                    <h2>13. Changes to This Policy</h2>
                    <p>
                        We may update this Privacy Policy from time to time. We will notify
                        you of any material changes by posting the new policy on this page
                        and updating the &quot;Last updated&quot; date.
                    </p>

                    <h2>14. Contact Us</h2>
                    <p>
                        If you have questions about this Privacy Policy or wish to exercise
                        your rights, please contact:
                    </p>
                    <p>
                        <strong>Data Protection Officer</strong><br />
                        Inkluvo GmbH<br />
                        Musterstraße 123<br />
                        10115 Berlin, Germany<br />
                        Email: privacy@inkluvo.de
                    </p>

                    <h2>15. Supervisory Authority</h2>
                    <p>
                        You have the right to lodge a complaint with a supervisory authority.
                        The relevant authority for Inkluvo GmbH is:
                    </p>
                    <p>
                        Berliner Beauftragte für Datenschutz und Informationsfreiheit<br />
                        Friedrichstr. 219<br />
                        10969 Berlin<br />
                        Website: <a href="https://www.datenschutz-berlin.de"
                            target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                            www.datenschutz-berlin.de</a>
                    </p>
                </div>
            </SectionWrapper>
        </>
    );
}
