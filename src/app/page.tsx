import Hero from '@/components/sections/Hero';
import BentoFeatures from '@/components/sections/BentoFeatures';
import WallOfLove from '@/components/sections/WallOfLove';
import FAQ from '@/components/sections/FAQ';
import Link from 'next/link';
import Button from '@/components/ui/Button';

const bentoFeatures = [
  {
    number: '01',
    label: 'AI REPORTS',
    title: 'AI-Supported Report Creation',
    description: 'Transform your documentation workflow with intelligent AI suggestions. Create compliant reports in minutes, not hours. AI assists while you maintain full control and responsibility.',
    backgroundText: 'documentation made simple',
    reverse: false,
  },
  {
    number: '02',
    label: 'SMART PLANNING',
    title: 'AI-Assisted Shift Planning',
    description: 'Optimize staff scheduling with AI recommendations based on qualifications, availability, and client needs. Ensure every shift is covered with the right team members.',
    backgroundText: 'intelligent workforce planning',
    reverse: true,
  },
  {
    number: '03',
    label: 'SECURITY',
    title: 'Enterprise-Grade Security',
    description: 'Your data stays in Germany. Full GDPR compliance, end-to-end encryption, and comprehensive audit trails. Designed for the highest standards of data protection in social services.',
    backgroundText: 'trust and transparency',
    reverse: false,
  },
];

const testimonials = [
  {
    name: 'Maria König',
    handle: 'Caritas München',
    content: 'The Inkluvo platform has simplified our documentation process beyond belief. Reports that took hours are now completed in minutes.',
    date: 'Jan 2, 2026',
  },
  {
    name: 'Thomas Müller',
    handle: 'Diakonie Hamburg',
    content: 'AI assistance that actually helps without trying to replace human judgment. This is exactly what our sector needs.',
    date: 'Dec 15, 2025',
  },
  {
    name: 'Sarah Weber',
    handle: 'AWO Berlin',
    content: 'Finally, software that understands the unique challenges of youth welfare. The shift planning feature alone saves us countless hours.',
    date: 'Nov 28, 2025',
  },
  {
    name: 'Klaus Fischer',
    handle: 'Lebenshilfe Bayern',
    content: 'Secure, compliant, and intuitive. Inkluvo ticks all the boxes for our organization. Highly recommended!',
    date: 'Oct 10, 2025',
  },
];

const faqs = [
  {
    question: 'How does AI assist without replacing human decisions?',
    answer: 'Inkluvo AI provides suggestions and recommendations, but all final decisions remain with qualified professionals. The AI is designed to support, not replace, human expertise and judgment in child and youth welfare.',
  },
  {
    question: 'Is my data secure and GDPR compliant?',
    answer: 'Absolutely. All data is stored in EU-certified data centers in Germany. We maintain full GDPR compliance with end-to-end encryption, comprehensive audit trails, and transparent data handling practices.',
  },
  {
    question: 'Can Inkluvo integrate with our existing systems?',
    answer: 'Yes, Inkluvo offers API integrations with common welfare management systems. Our team works with you to ensure seamless data flow while maintaining security standards.',
  },
  {
    question: 'What training and support do you provide?',
    answer: 'We provide comprehensive onboarding, training sessions, and ongoing support. Our dedicated customer success team ensures your organization gets maximum value from the platform.',
  },
  {
    question: 'How can I request a demo?',
    answer: 'Simply fill out our contact form or call us directly. We offer personalized demos tailored to your organization\'s specific needs and workflows.',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        title="Empowering child and youth welfare with"
        titleHighlight="AI assistance"
        subtitle="Streamline documentation, optimize staffing, and focus on what matters most — the people you serve. AI that assists, never decides."
        primaryCTA={{ label: 'Request a Demo', href: '/contact' }}
      />

      <BentoFeatures features={bentoFeatures} />

      <WallOfLove testimonials={testimonials} />

      <FAQ faqs={faqs} />

      {/* Final CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Ready to transform your <span className="text-highlight">organization</span>?
          </h2>
          <p className="text-lg text-neutral-500 mb-10 max-w-2xl mx-auto">
            Join welfare organizations across Germany who are working smarter with Inkluvo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="dark" size="lg">
                Request a Demo
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
