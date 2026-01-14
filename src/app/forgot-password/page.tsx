'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate password reset - replace with actual logic
        setTimeout(() => {
            console.log('Password reset request for:', email);
            setIsLoading(false);
            setIsSubmitted(true);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4 py-24 sm:py-12">
            <div className="w-full max-w-md">
                {/* Forgot Password Card */}
                <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-8">
                    {!isSubmitted ? (
                        <>
                            <div className="mb-8">
                                <h1 className="text-2xl font-bold text-neutral-900 mb-2">
                                    Forgot your password?
                                </h1>
                                <p className="text-neutral-600">
                                    Enter your email address and we'll send you a link to reset your password.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Email Field */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-neutral-900 mb-2">
                                        E-mail
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition-all"
                                        required
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Sending...' : 'Send reset link'}
                                </button>
                            </form>

                            {/* Back to Login Link */}
                            <div className="mt-6 text-center">
                                <Link href="/login" className="text-sm text-neutral-600 hover:text-neutral-900">
                                    ← Back to login
                                </Link>
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-neutral-900 mb-2">Check your email</h2>
                            <p className="text-neutral-600 mb-6">
                                We've sent a password reset link to <span className="font-medium">{email}</span>
                            </p>
                            <Link href="/login" className="text-neutral-900 font-semibold hover:underline">
                                Back to login
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
