import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ContactForm from '@/components/forms/ContactForm';

export const metadata: Metadata = {
    title: 'Contact Us | Request a Demo',
    description: 'Get in touch with Inkluvo. Request a demo or learn more about our AI-assisted solutions for child and youth welfare.',
};

export default function ContactPage() {
    const demoExpectations = [
        'how documentation, planning, and organization work together in Inkluvo',
        'how AI is used in a supportive way',
        'how roles, access rights, and typical workflows can be mapped'
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            Request a demo
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            If you would like to see whether Inkluvo is a good fit for your organization, we would be happy to
                            show you the platform in a non binding demo.
                        </p>
                        <p className="text-lg text-neutral-500 mt-4">
                            The demo is aimed at organizations in child and youth welfare that would like to gain a realistic
                            insight into working methods, system logic, and AI support.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <SectionWrapper background="white" className="py-12">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* What to expect */}
                    <div>
                        <h2 className="text-2xl font-bold text-neutral-900 mb-8">
                            What to expect in the demo
                        </h2>
                        <p className="text-lg text-neutral-600 mb-6">
                            In the demo, we will show you, among other things:
                        </p>
                        <ul className="space-y-4 mb-12">
                            {demoExpectations.map((item, index) => (
                                <li key={index} className="flex gap-3 text-lg text-neutral-700">
                                    <svg className="w-6 h-6 text-primary-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        {/* What happens next */}
                        <Card variant="glass" padding="lg">
                            <h3 className="font-semibold text-neutral-900 mb-4">
                                What happens next
                            </h3>
                            <p className="text-neutral-600">
                                After your request, we will contact you promptly to arrange a suitable appointment.
                                There are no obligations.
                            </p>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <Card variant="bordered" padding="lg">
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                                Request a demo
                            </h2>
                            <ContactForm />
                        </Card>
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
