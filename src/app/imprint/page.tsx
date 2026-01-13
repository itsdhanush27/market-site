import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';

export const metadata: Metadata = {
    title: 'Imprint | Legal Notice',
    description: 'Legal information about Inkluvo UG in accordance with Section 5 of the German Telemedia Act (TMG).',
};

export default function ImprintPage() {
    return (
        <>
            <section className="pt-32 pb-8 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 text-center">
                        Legal notice
                    </h1>
                </div>
            </section>

            <SectionWrapper background="white" className="py-12">
                <div className="max-w-4xl mx-auto prose prose-neutral prose-lg">
                    <p className="text-lg text-neutral-600 mb-8">
                        Information in accordance with Section 5 of the German Telemedia Act (TMG)
                    </p>

                    <div className="bg-neutral-50 rounded-2xl p-8 mb-8">
                        <p className="font-semibold text-neutral-900 mb-4">
                            Inkluvo UG (limited liability)
                        </p>
                        <p className="text-neutral-600">
                            Street, house number<br />
                            Postal code, city<br />
                            Germany
                        </p>
                    </div>

                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">Represented by:</h2>
                    <p className="text-neutral-600 mb-6">
                        Managing Director
                    </p>

                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">Contact:</h2>
                    <p className="text-neutral-600 mb-6">
                        Email: xxx<br />
                        Phone: yyy
                    </p>

                    <h2 className="text-xl font-bold text-neutral-900 mt-8 mb-4">Register entry:</h2>
                    <p className="text-neutral-600 mb-6">
                        Commercial register<br />
                        Register court: District Court xx<br />
                        Registration number: HRB XXXXX
                    </p>
                </div>
            </SectionWrapper>
        </>
    );
}
