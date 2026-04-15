import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  primary: {
    base: 'bg-primary-600 text-white border border-transparent',
    hover: 'hover:bg-primary-700 hover:border-primary-700',
    active: 'active:bg-primary-800',
    focus: 'focus-visible:shadow-focus-primary',
  },
  dark: {
    base: 'bg-dark text-white border border-dark',
    hover: 'hover:bg-dark-700 hover:border-dark-700',
    active: 'active:bg-dark-800',
    focus: 'focus-visible:shadow-focus',
  },
  accent: {
    base: 'bg-accent text-dark border border-transparent',
    hover: 'hover:bg-accent-300 hover:border-accent-300',
    active: 'active:bg-accent-400',
    focus: 'focus-visible:shadow-focus',
  },
  light: {
    base: 'bg-white/80 text-dark border border-neutral-200 backdrop-blur-sm',
    hover: 'hover:bg-neutral-100 hover:border-neutral-300',
    active: 'active:bg-neutral-200',
    focus: 'focus-visible:shadow-focus',
  },
  ghost: {
    base: 'bg-transparent text-neutral-600 border border-transparent',
    hover: 'hover:bg-neutral-100 hover:text-dark',
    active: 'active:bg-neutral-200',
    focus: 'focus-visible:shadow-focus',
  },
  outline: {
    base: 'bg-transparent text-dark border border-neutral-300',
    hover: 'hover:bg-neutral-50 hover:border-neutral-400',
    active: 'active:bg-neutral-100',
    focus: 'focus-visible:shadow-focus',
  },
};

const sizes = {
  sm: 'px-4 py-2 text-caption-sm font-medium',
  md: 'px-6 py-3 text-caption font-medium',
  lg: 'px-8 py-4 text-body font-semibold',
};

export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  isLoading = false,
  ...props
}, ref) => {
  const variantStyles = variants[variant];
  const sizeStyles = sizes[size];

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-lg',
        'transition-all duration-200 ease-out',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        variantStyles.base,
        variantStyles.hover,
        variantStyles.active,
        variantStyles.focus,
        sizeStyles,
        fullWidth && 'w-full',
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {icon && iconPosition === 'left' && !isLoading && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
