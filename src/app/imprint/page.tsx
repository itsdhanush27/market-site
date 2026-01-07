import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';

export const metadata: Metadata = {
    title: 'Imprint',
    description: 'Legal information and contact details for Inkluvo GmbH.',
};

export default function ImprintPage() {
    return (
        <>
            <section className="pt-32 pb-8 bg-gradient-to-b from-white to-neutral-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-4">Imprint</h1>
                    <p className="text-neutral-600">Legal information pursuant to § 5 TMG</p>
                </div>
            </section>

            <SectionWrapper background="white" className="py-12">
                <div className="max-w-4xl mx-auto prose prose-neutral">
                    <h2>Company Information</h2>
                    <p>
                        <strong>Inkluvo GmbH</strong><br />
                        Musterstraße 123<br />
                        10115 Berlin<br />
                        Germany
                    </p>

                    <h2>Contact</h2>
                    <p>
                        Phone: +49 (0) 123 456 789<br />
                        Email: info@inkluvo.de<br />
                        Website: www.inkluvo.de
                    </p>

                    <h2>Represented by</h2>
                    <p>
                        Managing Directors: Dr. Anna Schmidt, Michael Weber
                    </p>

                    <h2>Commercial Register</h2>
                    <p>
                        Register Court: Amtsgericht Berlin-Charlottenburg<br />
                        Register Number: HRB 123456 B
                    </p>

                    <h2>VAT Identification Number</h2>
                    <p>
                        VAT ID pursuant to § 27a Umsatzsteuergesetz: DE 123456789
                    </p>

                    <h2>Responsible for Content</h2>
                    <p>
                        Responsible according to § 55 Abs. 2 RStV:<br />
                        Dr. Anna Schmidt<br />
                        Musterstraße 123<br />
                        10115 Berlin
                    </p>

                    <h2>Professional Liability Insurance</h2>
                    <p>
                        [Insurance company and coverage details would be listed here]
                    </p>

                    <h2>Dispute Resolution</h2>
                    <p>
                        The European Commission provides a platform for online dispute
                        resolution (OS): <a href="https://ec.europa.eu/consumers/odr"
                            target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                            https://ec.europa.eu/consumers/odr</a>
                    </p>
                    <p>
                        We are not willing or obliged to participate in dispute resolution
                        proceedings before a consumer arbitration board.
                    </p>

                    <h2>Copyright Notice</h2>
                    <p>
                        The content and works created by the site operators on these pages
                        are subject to German copyright law. The reproduction, editing,
                        distribution and any kind of exploitation outside the limits of
                        copyright require the written consent of the respective author or
                        creator.
                    </p>

                    <h2>Liability for Content</h2>
                    <p>
                        As a service provider, we are responsible for our own content on
                        these pages according to § 7 paragraph 1 TMG under the general laws.
                        According to §§ 8 to 10 TMG, we are not obligated to monitor
                        transmitted or stored external information or to investigate
                        circumstances that indicate illegal activity.
                    </p>
                    <p>
                        Obligations to remove or block the use of information under general
                        law remain unaffected. However, liability in this regard is only
                        possible from the point in time at which we become aware of a
                        specific legal violation. Upon notification of corresponding
                        violations, we will remove this content immediately.
                    </p>

                    <h2>Liability for Links</h2>
                    <p>
                        Our offer contains links to external websites of third parties, on
                        whose contents we have no influence. Therefore, we cannot assume any
                        liability for these external contents. The respective provider or
                        operator of the pages is always responsible for the contents of the
                        linked pages.
                    </p>
                    <p>
                        The linked pages were checked for possible legal violations at the
                        time of linking. Illegal content was not recognizable at the time
                        of linking. However, a permanent content control of the linked pages
                        is not reasonable without concrete evidence of a violation of the
                        law. Upon notification of violations, we will remove such links
                        immediately.
                    </p>
                </div>
            </SectionWrapper>
        </>
    );
}
