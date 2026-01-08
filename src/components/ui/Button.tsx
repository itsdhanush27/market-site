import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'dark';
    size?: 'sm' | 'md' | 'lg';
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    isLoading?: boolean;
    fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = 'primary',
            size = 'md',
            icon,
            iconPosition = 'right',
            isLoading = false,
            fullWidth = false,
            children,
            disabled,
            ...props
        },
        ref
    ) => {
        const baseStyles = `
      inline-flex items-center justify-center gap-2
      font-semibold rounded-xl
      transition-all duration-300 ease-out
      focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      transform hover:scale-[1.02] active:scale-[0.98]
    `;

        const variants = {
            primary: `
        bg-primary-500 text-white
        hover:bg-primary-600
        focus-visible:ring-primary-500
        shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30
      `,
            secondary: `
        bg-neutral-100 text-neutral-900
        hover:bg-neutral-200
        focus-visible:ring-neutral-400
      `,
            ghost: `
        bg-transparent text-neutral-700
        hover:bg-neutral-100
        focus-visible:ring-neutral-300
      `,
            outline: `
        bg-transparent text-neutral-900
        border-2 border-neutral-300
        hover:bg-neutral-50 hover:border-neutral-400
        focus-visible:ring-neutral-400
      `,
            dark: `
        bg-neutral-900 text-white
        hover:bg-neutral-800
        focus-visible:ring-neutral-700
        shadow-lg shadow-neutral-900/25 hover:shadow-xl hover:shadow-neutral-900/30
      `,
        };

        const sizes = {
            sm: 'text-sm px-5 py-2.5',
            md: 'text-base px-7 py-3.5',
            lg: 'text-lg px-10 py-4',
        };

        return (
            <button
                ref={ref}
                className={cn(
                    baseStyles,
                    variants[variant],
                    sizes[size],
                    fullWidth && 'w-full',
                    className
                )}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading ? (
                    <>
                        <svg
                            className="animate-spin h-5 w-5"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                        </svg>
                        <span>Loading...</span>
                    </>
                ) : (
                    <>
                        {icon && iconPosition === 'left' && <span>{icon}</span>}
                        {children}
                        {icon && iconPosition === 'right' && <span>{icon}</span>}
                    </>
                )}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
