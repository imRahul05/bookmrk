import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?:
    | 'primary'
    | 'secondary'
    | 'error'
    | 'warning'
    | 'info'
    | 'success'
    | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

const baseStyles =
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500',
    secondary:
        'bg-gray-600 text-white hover:bg-gray-700 focus-visible:ring-gray-500',
    error: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
    warning:
        'bg-yellow-500 text-black hover:bg-yellow-600 focus-visible:ring-yellow-400',
    info: 'bg-cyan-600 text-white hover:bg-cyan-700 focus-visible:ring-cyan-500',
    success:
        'bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-500',
    ghost:
        'bg-transparent hover:bg-gray-100 text-gray-900 focus-visible:ring-gray-400',
};

const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-base',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        { className, variant = 'primary', size = 'md', type = 'button', ...props },
        ref
    ) => {
        return (
            <button
                ref={ref}
                type={type}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
