'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface ExpandableDetailsProps {
    title: string;
    children: React.ReactNode;
    className?: string;
    defaultOpen?: boolean;
}

export default function ExpandableDetails({
    title,
    children,
    className,
    defaultOpen = false,
}: ExpandableDetailsProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className={cn('border-b border-neutral-200', className)}>
            <button
                className="w-full py-4 flex items-center justify-between text-left group"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <span className="text-lg font-medium text-neutral-800 group-hover:text-primary-600 transition-colors">
                    {title}
                </span>
                <span className="flex-shrink-0 ml-4">
                    <svg
                        className={cn(
                            'w-5 h-5 text-neutral-400 transition-transform duration-300',
                            isOpen && 'rotate-180'
                        )}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </span>
            </button>
            <div
                className={cn(
                    'overflow-hidden transition-all duration-300 ease-out',
                    isOpen ? 'max-h-[1000px] opacity-100 pb-6' : 'max-h-0 opacity-0'
                )}
            >
                <div className="text-neutral-600 leading-relaxed">{children}</div>
            </div>
        </div>
    );
}
