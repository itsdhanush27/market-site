'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import useScrollAnimation from '@/lib/useScrollAnimation';

type AnimationType =
    | 'fade-up'
    | 'fade-down'
    | 'fade-left'
    | 'fade-right'
    | 'zoom-in'
    | 'zoom-out'
    | 'slide-up'
    | 'slide-down'
    | 'flip-up'
    | 'blur-in';

interface AnimatedSectionProps {
    children: React.ReactNode;
    className?: string;
    animation?: AnimationType;
    delay?: number;
    duration?: number;
    triggerOnce?: boolean;
    threshold?: number;
    style?: React.CSSProperties;
}

export default function AnimatedSection({
    children,
    className,
    animation = 'fade-up',
    delay = 0,
    duration = 600,
    triggerOnce = false,
    threshold = 0.1,
    style,
}: AnimatedSectionProps) {
    const { ref, isVisible } = useScrollAnimation({ threshold, triggerOnce });

    const animationClasses: Record<AnimationType, { initial: string; animate: string }> = {
        'fade-up': {
            initial: 'opacity-0 translate-y-8',
            animate: 'opacity-100 translate-y-0',
        },
        'fade-down': {
            initial: 'opacity-0 -translate-y-8',
            animate: 'opacity-100 translate-y-0',
        },
        'fade-left': {
            initial: 'opacity-0 translate-x-8',
            animate: 'opacity-100 translate-x-0',
        },
        'fade-right': {
            initial: 'opacity-0 -translate-x-8',
            animate: 'opacity-100 translate-x-0',
        },
        'zoom-in': {
            initial: 'opacity-0 scale-90',
            animate: 'opacity-100 scale-100',
        },
        'zoom-out': {
            initial: 'opacity-0 scale-110',
            animate: 'opacity-100 scale-100',
        },
        'slide-up': {
            initial: 'opacity-0 translate-y-16',
            animate: 'opacity-100 translate-y-0',
        },
        'slide-down': {
            initial: 'opacity-0 -translate-y-16',
            animate: 'opacity-100 translate-y-0',
        },
        'flip-up': {
            initial: 'opacity-0 translate-y-8',
            animate: 'opacity-100 translate-y-0',
        },
        'blur-in': {
            initial: 'opacity-0 blur-sm',
            animate: 'opacity-100 blur-0',
        },
    };

    const { initial, animate } = animationClasses[animation];

    return (
        <div
            ref={ref}
            className={cn(
                'transition-all ease-out will-change-transform',
                isVisible ? animate : initial,
                className
            )}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`,
                ...style,
            }}
        >
            {children}
        </div>
    );
}
