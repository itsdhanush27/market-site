import { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import CTABanner from '@/components/sections/CTABanner';
import Badge from '@/components/ui/Badge';

export const metadata: Metadata = {
    title: 'About Inkluvo',
    description: 'Learn about Inkluvo\'s mission to empower child and youth welfare organizations with AI-assisted solutions.',
};

const values = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        title: 'Human-Centered',
        description: 'Technology should serve people, not the other way around. Every feature we build starts with the needs of welfare professionals and the families they serve.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        ),
        title: 'Transparent',
        description: 'Open and honest about what our technology can and cannot do. Clear communication about AI involvement and data handling.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Responsible',
        description: 'Committed to ethical AI development. We understand the weight of decisions in child welfare and ensure human professionals remain in control.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: 'Collaborative',
        description: 'Built in partnership with welfare organizations. We listen, learn, and continuously improve based on real-world feedback.',
    },
];

const team = [
    {
        name: 'Dr. Anna Schmidt',
        role: 'CEO & Co-Founder',
        bio: 'Former social worker and researcher with 15+ years in child welfare. Passionate about improving care through thoughtful technology.',
    },
    {
        name: 'Michael Weber',
        role: 'CTO & Co-Founder',
        bio: 'Software engineer with expertise in secure systems and AI. Previously built healthcare platforms handling sensitive data.',
    },
    {
        name: 'Sarah Müller',
        role: 'Head of Product',
        bio: 'Product leader with experience in public sector technology. Focused on creating intuitive tools for complex workflows.',
    },
    {
        name: 'Thomas Fischer',
        role: 'Head of AI & Research',
        bio: 'AI researcher specializing in responsible AI development. PhD in Machine Learning from TU Munich.',
    },
];

const timeline = [
    {
        year: '2020',
        title: 'The Beginning',
        description: 'Founded by social workers and technologists who saw the need for better tools in child welfare.',
    },
    {
        year: '2021',
        title: 'First Prototype',
        description: 'Developed initial platform in close collaboration with pilot organizations.',
    },
    {
        year: '2022',
        title: 'AI Integration',
        description: 'Introduced AI-assisted features with strong focus on transparency and human oversight.',
    },
    {
        year: '2023',
        title: 'Growing Impact',
        description: 'Expanded to serve organizations across Germany, helping thousands of welfare professionals.',
    },
    {
        year: '2024',
        title: 'Continued Innovation',
        description: 'Ongoing development of new features based on user feedback and emerging needs.',
    },
];

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-b from-white via-primary-50/30 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <Badge variant="primary" size="md" className="mb-6">
                            About Us
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                            Technology That Serves
                            <span className="text-gradient block">Those Who Care</span>
                        </h1>
                        <p className="text-xl text-neutral-600 leading-relaxed">
                            We believe that welfare professionals deserve tools as dedicated as
                            they are. Inkluvo was founded to bring thoughtful technology to
                            child and youth welfare — empowering the humans who make a difference.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Mission</h2>
                    <p className="text-2xl text-neutral-700 leading-relaxed">
                        To empower child and youth welfare organizations with technology that
                        reduces administrative burden, improves quality of care, and always
                        keeps <span className="text-primary-600 font-semibold">human professionals in control</span>.
                    </p>
                </div>
            </SectionWrapper>

            {/* Values */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">Our Values</h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        The principles that guide everything we do.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {values.map((value, index) => (
                        <Card key={index} variant="bordered" padding="lg" className="flex gap-6">
                            <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                                {value.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Timeline */}
            <SectionWrapper background="white">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">Our Journey</h2>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform md:-translate-x-1/2" />

                        {timeline.map((item, index) => (
                            <div
                                key={index}
                                className={`relative flex items-start gap-8 pb-12 last:pb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                            >
                                <div className="hidden md:block flex-1" />
                                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center transform md:-translate-x-1/2 z-10">
                                    <span className="text-white text-xs font-bold">{item.year.slice(2)}</span>
                                </div>
                                <div className="ml-16 md:ml-0 flex-1">
                                    <Card variant="elevated" padding="md">
                                        <span className="text-sm text-primary-600 font-semibold">{item.year}</span>
                                        <h3 className="text-lg font-semibold text-neutral-900 mt-1 mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-neutral-600 text-sm">{item.description}</p>
                                    </Card>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Team */}
            <SectionWrapper background="light">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">Leadership Team</h2>
                    <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                        Experts in welfare, technology, and product development working together.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <Card key={index} variant="elevated" padding="lg" className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-primary-600">
                                    {member.name.split(' ').map(n => n[0]).join('')}
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-900">{member.name}</h3>
                            <p className="text-primary-600 text-sm mb-3">{member.role}</p>
                            <p className="text-neutral-600 text-sm leading-relaxed">{member.bio}</p>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>

            {/* Why Child Welfare */}
            <SectionWrapper background="white">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                            Why Child & Youth Welfare?
                        </h2>
                    </div>
                    <div className="prose prose-lg max-w-none text-neutral-600">
                        <p className="mb-6 leading-relaxed">
                            The child and youth welfare sector faces unique challenges. Professionals
                            are stretched thin, spending significant time on documentation and
                            administrative tasks rather than direct care. Regulations are complex,
                            and the stakes are incredibly high.
                        </p>
                        <p className="mb-6 leading-relaxed">
                            At the same time, this sector has been underserved by technology.
                            Many organizations still rely on outdated systems or manual processes
                            that don&apos;t meet modern needs.
                        </p>
                        <p className="leading-relaxed">
                            We founded Inkluvo to change this. By bringing thoughtful, secure,
                            AI-assisted technology to welfare organizations, we can help
                            professionals spend less time on paperwork and more time doing what
                            matters most — caring for children and supporting families.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            <CTABanner
                title="Let&apos;s work together"
                subtitle="We&apos;d love to learn about your organization and how we can help."
                primaryCTA={{ label: 'Contact Us', href: '/contact' }}
                secondaryCTA={{ label: 'View Platform', href: '/platform' }}
            />
        </>
    );
}
