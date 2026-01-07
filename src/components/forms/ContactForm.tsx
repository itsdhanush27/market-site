'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface FormData {
    name: string;
    organization: string;
    email: string;
    role: string;
    phone: string;
    message: string;
    // Honeypot field
    website: string;
}

interface FormErrors {
    [key: string]: string;
}

export default function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        organization: '',
        email: '',
        role: '',
        phone: '',
        message: '',
        website: '', // Honeypot
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.organization.trim()) {
            newErrors.organization = 'Organization is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.role.trim()) {
            newErrors.role = 'Role is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Honeypot check - if website field is filled, it's a bot
        if (formData.website) {
            // Silently reject but show success to confuse bots
            setSubmitStatus('success');
            return;
        }

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    organization: formData.organization,
                    email: formData.email,
                    role: formData.role,
                    phone: formData.phone,
                    message: formData.message,
                }),
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({
                    name: '',
                    organization: '',
                    email: '',
                    role: '',
                    phone: '',
                    message: '',
                    website: '',
                });
            } else {
                setSubmitStatus('error');
            }
        } catch {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClasses = (fieldName: string) =>
        cn(
            'w-full px-4 py-3 rounded-lg border transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            errors[fieldName]
                ? 'border-red-300 bg-red-50'
                : 'border-neutral-200 bg-white hover:border-neutral-300'
        );

    if (submitStatus === 'success') {
        return (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-xl font-semibold text-green-800 mb-2">Thank you for your inquiry!</h3>
                <p className="text-green-700">
                    We&apos;ve received your message and will get back to you within 1-2 business days.
                </p>
                <button
                    onClick={() => setSubmitStatus('idle')}
                    className="mt-4 text-green-600 hover:text-green-700 font-medium underline"
                >
                    Submit another inquiry
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                    Something went wrong. Please try again or contact us directly at info@inkluvo.de
                </div>
            )}

            {/* Honeypot field - hidden from real users */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                        Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputClasses('name')}
                        placeholder="Your full name"
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-neutral-700 mb-2">
                        Organization <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        className={inputClasses('organization')}
                        placeholder="Your organization name"
                    />
                    {errors.organization && <p className="mt-1 text-sm text-red-600">{errors.organization}</p>}
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClasses('email')}
                        placeholder="you@organization.de"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="role" className="block text-sm font-medium text-neutral-700 mb-2">
                        Your Role <span className="text-red-500">*</span>
                    </label>
                    <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className={inputClasses('role')}
                    >
                        <option value="">Select your role</option>
                        <option value="management">Management / Director</option>
                        <option value="it">IT / Technical</option>
                        <option value="social-worker">Social Worker</option>
                        <option value="administration">Administration</option>
                        <option value="other">Other</option>
                    </select>
                    {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role}</p>}
                </div>
            </div>

            <div>
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                    Phone Number <span className="text-neutral-400">(optional)</span>
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClasses('phone')}
                    placeholder="+49 123 456789"
                />
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Message <span className="text-neutral-400">(optional)</span>
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={inputClasses('message')}
                    placeholder="Tell us about your organization and what you're looking for..."
                />
            </div>

            <div className="flex items-start gap-3">
                <input
                    type="checkbox"
                    id="privacy"
                    required
                    className="mt-1 w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="privacy" className="text-sm text-neutral-600">
                    I agree to the processing of my data as described in the{' '}
                    <a href="/privacy" className="text-primary-600 hover:underline">
                        Privacy Policy
                    </a>
                    . <span className="text-red-500">*</span>
                </label>
            </div>

            <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
            >
                Request a Demo
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
            </Button>

            <p className="text-xs text-neutral-500 text-center">
                We typically respond within 1-2 business days. Your data is handled securely and never shared.
            </p>
        </form>
    );
}
