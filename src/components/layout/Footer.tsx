import React from 'react';
import Link from 'next/link';

const footerLinks = {
    solutions: [
        { label: 'AI Overview', href: '/ai' },
        { label: 'Report Creation', href: '/ai/report-creation' },
        { label: 'Staffing & Planning', href: '/ai/staffing-planning' },
        { label: 'Platform', href: '/platform' },
    ],
    company: [
        { label: 'About Inkluvo', href: '/about' },
        { label: 'Security & Data Protection', href: '/security' },
        { label: 'Contact', href: '/contact' },
    ],
    legal: [
        { label: 'Imprint', href: '/imprint' },
        { label: 'Privacy Policy', href: '/privacy' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-8">
                            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-neutral-900" viewBox="0 0 24 24" fill="none">
                                    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" transform="rotate(45 12 12)" />
                                </svg>
                            </div>
                            <span className="text-2xl font-bold text-white font-heading">
                                Inkluvo
                            </span>
                        </Link>
                        <p className="text-neutral-400 mb-8 leading-relaxed text-sm">
                            Empowering child and youth welfare organizations with AI-assisted
                            solutions that prioritize human responsibility.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center hover:bg-neutral-700 transition-colors"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center hover:bg-neutral-700 transition-colors"
                                aria-label="Twitter"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Solutions Column */}
                    <div>
                        <h4 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Solutions</h4>
                        <ul className="space-y-4">
                            {footerLinks.solutions.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Company</h4>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal & Contact Column */}
                    <div>
                        <h4 className="text-sm font-semibold mb-6 text-white uppercase tracking-wider">Legal</h4>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8">
                            <h4 className="text-sm font-semibold mb-4 text-white uppercase tracking-wider">Contact</h4>
                            <p className="text-neutral-400 text-sm">
                                info@inkluvo.de
                                <br />
                                +49 (0) 123 456 789
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-neutral-500 text-sm">
                        © {new Date().getFullYear()} Inkluvo. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-neutral-500 text-sm flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            GDPR Compliant
                        </span>
                        <span className="text-neutral-500 text-sm">Made in Germany</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
