import React from 'react';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    background?: 'white' | 'light' | 'dark' | 'gradient';
    containerWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export default function SectionWrapper({
    children,
    className,
    id,
    background = 'white',
    containerWidth = 'lg',
}: SectionWrapperProps) {
    const backgrounds = {
        white: 'bg-white',
        light: 'bg-neutral-50',
        dark: 'bg-primary-600 text-white',
        gradient: 'bg-gradient-to-b from-white to-neutral-50',
    };

    const containerWidths = {
        sm: 'max-w-3xl',
        md: 'max-w-5xl',
        lg: 'max-w-6xl',
        xl: 'max-w-7xl',
        full: 'max-w-full',
    };

    return (
        <section
            id={id}
            className={cn(
                'section-padding',
                backgrounds[background],
                className
            )}
        >
            <div className={cn('mx-auto px-4', containerWidths[containerWidth])}>
                {children}
            </div>
        </section>
    );
}
