import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy policy for Inkluvo. Learn how we handle your personal data.',
};

export default function PrivacyPage() {
    return (
        <>
            <section className="pt-32 pb-8 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 text-center">
                        Privacy policy
                    </h1>
                </div>
            </section>

            <SectionWrapper background="white" className="py-12">
                <div className="max-w-4xl mx-auto prose prose-neutral prose-lg">

                    {/* Section 1 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">1. General information</h2>
                    <p className="text-neutral-600 mb-4">
                        The protection of your personal data is an important concern for us.
                        Below, we inform you about which personal data is processed when you visit this website and for
                        what purpose.
                    </p>
                    <p className="text-neutral-600 mb-6">
                        Personal data is treated confidentially and in accordance with statutory data protection
                        regulations as well as this privacy policy.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 2 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">2. Responsible entity</h2>
                    <p className="text-neutral-600 mb-4">
                        The entity responsible for data processing on this website is:
                    </p>
                    <div className="bg-neutral-50 rounded-2xl p-6 mb-6">
                        <p className="text-neutral-700">
                            Inkluvo UG (limited liability)<br />
                            Street, house number<br />
                            Postal code, city<br />
                            Email: datenschutz@inkluvo.de
                        </p>
                    </div>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 3 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">3. Processing of personal data when visiting the website</h2>
                    <p className="text-neutral-600 mb-4">
                        When you visit this website, information is automatically collected that your browser transmits to
                        our server. This information is technically required in order to provide the website and ensure system security.
                    </p>
                    <p className="text-neutral-600 mb-4">This includes in particular:</p>
                    <ul className="list-disc pl-6 text-neutral-600 mb-4">
                        <li>IP address</li>
                        <li>Date and time of the request</li>
                        <li>Browser type and version</li>
                        <li>Operating system</li>
                        <li>Referrer URL</li>
                    </ul>
                    <p className="text-neutral-600 mb-6">
                        This data is not merged with other data sources.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 4 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">4. Contact and demo request</h2>
                    <p className="text-neutral-600 mb-4">
                        If you contact us via the contact form, by email, or by other means, we process the personal data
                        you provide in order to handle your request and contact you.
                    </p>
                    <p className="text-neutral-600 mb-4">In particular, the following data may be processed:</p>
                    <ul className="list-disc pl-6 text-neutral-600 mb-4">
                        <li>Name</li>
                        <li>Organization</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Content of your message</li>
                    </ul>
                    <p className="text-neutral-600 mb-6">
                        The data is processed exclusively for the purpose of responding to your inquiry and, if applicable,
                        arranging a demo appointment.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 5 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">5. Purpose limitation and scope of processing</h2>
                    <p className="text-neutral-600 mb-6">
                        The processing of personal data on this website is purpose bound and limited to what is
                        necessary for the respective inquiry. There is no independent, further, or purpose alien use of the data by Inkluvo.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 6 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">6. Responsibility and data sovereignty when using the platform</h2>
                    <p className="text-neutral-600 mb-4">
                        Inkluvo is the responsible entity within the meaning of the General Data Protection Regulation for
                        the processing of personal data in connection with this website and related contact.
                    </p>
                    <p className="text-neutral-600 mb-6">
                        When organizations use the Inkluvo platform, data sovereignty over the processed content
                        remains with the respective organizations. Inkluvo processes this data exclusively as a technical service provider and only within the scope
                        of the provided functions.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 7 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">7. Servers and hosting</h2>
                    <p className="text-neutral-600 mb-6">
                        Data processing takes place on servers within Germany. Only providers that meet the requirements of the General Data Protection Regulation are used.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 8 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">8. Disclosure of data</h2>
                    <p className="text-neutral-600 mb-4">Personal data is not disclosed to third parties unless:</p>
                    <ul className="list-disc pl-6 text-neutral-600 mb-6">
                        <li>this is necessary to process the request, or</li>
                        <li>there is a legal obligation to do so.</li>
                    </ul>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 9 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">9. Rights of data subjects</h2>
                    <p className="text-neutral-600 mb-4">
                        Within the framework of the applicable legal provisions, you have the right to access, rectification,
                        erasure, or restriction of processing, to object to processing, and to data portability of the
                        personal data you have provided.
                    </p>
                    <p className="text-neutral-600 mb-6">
                        You also have the right to lodge a complaint with a competent supervisory authority.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 10 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">10. Data security</h2>
                    <p className="text-neutral-600 mb-6">
                        We implement technical and organizational measures to protect your data against loss,
                        manipulation, and unauthorized access.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 11 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">11. Compliance with the General Data Protection Regulation</h2>
                    <p className="text-neutral-600 mb-6">
                        Inkluvo complies with the requirements of the General Data Protection Regulation and implements
                        them consistently in the technical and organizational design of the website and the platform.
                    </p>

                    <hr className="my-8 border-neutral-200" />

                    {/* Section 12 */}
                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">12. Updates to this privacy policy</h2>
                    <p className="text-neutral-600 mb-6">
                        This privacy policy may be updated to reflect legal requirements or changes to the website or
                        platform.
                    </p>
                </div>
            </SectionWrapper>
        </>
    );
}
