import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'elevated' | 'bordered' | 'glass';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    hover?: boolean;
}

export default function Card({
    children,
    className,
    variant = 'default',
    padding = 'md',
    hover = false,
}: CardProps) {
    const variants = {
        default: 'bg-white',
        elevated: 'bg-white shadow-lg',
        bordered: 'bg-white border border-neutral-200',
        glass: 'bg-white/80 backdrop-blur-sm border border-neutral-100',
    };

    const paddings = {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };

    return (
        <div
            className={cn(
                'rounded-xl transition-all duration-300',
                variants[variant],
                paddings[padding],
                hover && 'hover:shadow-xl hover:-translate-y-1',
                className
            )}
        >
            {children}
        </div>
    );
}
