import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import TrustIndicators from '@/components/sections/TrustIndicators';
import AIPhilosophy from '@/components/sections/AIPhilosophy';
import CTABanner from '@/components/sections/CTABanner';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import Link from 'next/link';
import Button from '@/components/ui/Button';

const mainFeatures = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'AI-Assisted Report Creation',
    description: 'Streamline documentation with intelligent suggestions while maintaining full control over every word.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Smart Staffing & Planning',
    description: 'Optimize shift schedules and staff allocation with AI recommendations that consider all constraints.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Enterprise Security',
    description: 'GDPR-compliant data protection with encryption, access controls, and complete audit trails.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: 'Unified Platform',
    description: 'All your tools in one place. Case management, documentation, and planning seamlessly integrated.',
  },
];

const trustIndicators = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    label: 'GDPR Compliant',
    description: 'Full data protection',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
      </svg>
    ),
    label: 'Made in Germany',
    description: 'German engineering',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    label: 'EU Data Centers',
    description: 'Data stays in EU',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    label: 'ISO 27001',
    description: 'Security certified',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        badge="Trusted by welfare organizations"
        title="Empowering Care Through"
        titleHighlight="Intelligent Assistance"
        subtitle="AI-powered tools designed for child and youth welfare professionals. Streamline documentation, optimize operations, and focus on what matters most — the people you serve."
        primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
        secondaryCTA={{ label: 'Explore Platform', href: '/platform' }}
      />

      <TrustIndicators
        title="Trusted by organizations across Germany"
        indicators={trustIndicators}
      />

      <Features
        badge="Core Capabilities"
        title="Everything you need, thoughtfully integrated"
        subtitle="A comprehensive platform designed specifically for the unique challenges of child and youth welfare organizations."
        features={mainFeatures}
        columns={4}
      />

      <AIPhilosophy />

      {/* AI Solutions Preview */}
      <SectionWrapper background="white" id="solutions">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
            AI Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Powerful AI, Human Control
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Our AI tools are designed to assist, never to decide. Explore how Inkluvo
            can help your organization work more efficiently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card variant="bordered" padding="lg" hover>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  AI Supported Report Creation
                </h3>
                <p className="text-neutral-600 mb-4">
                  Transform your documentation workflow with intelligent writing assistance.
                  Get suggestions while maintaining complete editorial control.
                </p>
                <ul className="space-y-2 text-sm text-neutral-600 mb-6">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Smart text suggestions
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Template automation
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Full traceability
                  </li>
                </ul>
                <Link href="/ai/report-creation">
                  <Button variant="outline" size="sm">
                    Learn More
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          <Card variant="bordered" padding="lg" hover>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center text-secondary-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  AI Assisted Staffing & Shift Planning
                </h3>
                <p className="text-neutral-600 mb-4">
                  Optimize your workforce scheduling with intelligent recommendations
                  that consider qualifications, availability, and regulations.
                </p>
                <ul className="space-y-2 text-sm text-neutral-600 mb-6">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Smart shift optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Qualification matching
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Compliance checking
                  </li>
                </ul>
                <Link href="/ai/staffing-planning">
                  <Button variant="outline" size="sm">
                    Learn More
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </SectionWrapper>

      {/* Testimonial Section */}
      <SectionWrapper background="light">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <svg className="w-12 h-12 text-primary-300 mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium text-neutral-800 mb-8 leading-relaxed">
            &ldquo;Inkluvo has transformed how we handle documentation. What used to take
            hours now takes minutes, and the quality has improved because our team can
            focus on the content rather than the formatting.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-semibold text-lg">MK</span>
            </div>
            <div className="text-left">
              <p className="font-semibold text-neutral-900">Maria König</p>
              <p className="text-neutral-600">Director, Jugendhilfe Bremen</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <CTABanner
        title="Ready to transform your organization?"
        subtitle="Join welfare organizations across Germany who are working smarter with Inkluvo."
        primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
        secondaryCTA={{ label: 'Learn More', href: '/about' }}
      />
    </>
  );
}
