import Hero from '@/components/sections/Hero';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function HomePage() {
  return (
    <>
      <Hero
        title="Digital support for organizations in"
        titleHighlight="child and youth welfare"
        claim="More time for people. Systems that support."
        subtitle="Inkluvo is a platform for documentation, planning, and organization in child and youth welfare – with AI as an assistive tool and clear human responsibility."
        primaryCTA={{ label: 'Request a demo', href: '/contact' }}
      />

      {/* Main Content Sections */}
      <SectionWrapper background="white" className="py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-0">
          <AnimatedSection animation="fade-up">
            <p className="text-xl md:text-2xl font-medium text-neutral-800 mb-8 leading-relaxed">
              Work in child and youth welfare is professionally demanding and associated with a high level of responsibility.
            </p>
            <p className="text-lg text-neutral-600 mb-6">
              Organization, documentation, and planning are integral parts of everyday work.
              Regardless of size or type of organization, many organizations face similar structural tensions.
              These challenges become apparent in daily work, among other things, through:
            </p>

            <ul className="space-y-4 mb-12">
              {[
                'time intensive documentation alongside professional work',
                'systems that are not fully connected and distributed information',
                'complex staffing and shift planning under real world conditions',
                'increased coordination requirements between professionals, administration, and management.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-lg text-neutral-600">{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-6 text-lg text-neutral-600 border-l-4 border-primary-200 pl-8 mb-16">
              <p>
                These challenges do not arise from a lack of competence, but from historically grown structures and requirements.
              </p>
              <p className="font-semibold text-neutral-900">
                This is exactly where Inkluvo comes in.
              </p>
              <p>
                Not as another standalone system, but as a coherent platform that meaningfully brings together organization, documentation, and planning in child and youth welfare.
              </p>
              <p>
                Inkluvo understands child and youth welfare as a connected working context. Information, processes, and responsibilities are bundled in a shared data foundation so that work steps remain traceable and support is provided where it is actually needed in everyday practice.
              </p>
              <p>
                Artificial intelligence is used in a targeted way as an assistive tool – transparent, traceable, and always under human responsibility.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Insights Section */}
      <SectionWrapper background="light" className="py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-0 text-center">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">
              Those who would like to explore further can find additional insights here:
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Link href="/ai" className="group">
                <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-100 h-full text-left">
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4 group-hover:text-primary-600 transition-colors">AI at Inkluvo</h3>
                  <p className="text-neutral-600 mb-6">How AI provides concrete support – from report creation to staffing and shift planning.</p>
                  <div className="flex items-center text-primary-600 font-semibold gap-2">
                    Learn more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>

              <Link href="/platform" className="group">
                <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-100 h-full text-left">
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4 group-hover:text-primary-600 transition-colors">Platform & Functions</h3>
                  <p className="text-neutral-600 mb-6">How work areas interact systemically.</p>
                  <div className="flex items-center text-primary-600 font-semibold gap-2">
                    Explore Platform
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            </div>

            <div className="bg-primary-50 p-12 rounded-[40px] text-center max-w-2xl mx-auto">
              <p className="text-xl text-neutral-800 mb-8 font-medium">
                If you would like to see whether Inkluvo is a good fit for your organization, we would be happy to show you the platform in a non binding demo.
              </p>
              <Link href="/contact">
                <Button variant="dark" size="lg">
                  Request a demo
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>
    </>
  );
}

