import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  subtle: 'text-neutral-500 hover:text-neutral-700 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-500',
  accent: 'text-accent-500 hover:text-accent-600 underline underline-offset-4 decoration-accent-300 hover:decoration-accent-500',
  dark: 'text-dark hover:text-primary-600 underline underline-offset-4 decoration-dark/30 hover:decoration-primary-600',
  light: 'text-white/80 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white',
  primary: 'text-primary-600 hover:text-primary-700 underline underline-offset-4 decoration-primary-300 hover:decoration-primary-600',
};

export const Link = React.forwardRef(({
  children,
  className,
  variant = 'subtle',
  external = false,
  ...props
}, ref) => {
  return (
    <a
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1',
        'transition-colors duration-200',
        variants[variant],
        className
      )}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
      {external && (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      )}
    </a>
  );
});

Link.displayName = 'Link';

export default Link;
