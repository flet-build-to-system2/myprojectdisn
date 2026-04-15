import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'bg-white border border-neutral-200',
  elevated: 'bg-white border border-neutral-200 shadow-soft',
  outlined: 'bg-transparent border-2 border-neutral-300',
  dark: 'bg-dark border border-dark-700',
  subtle: 'bg-neutral-50 border border-neutral-100',
};

export const Card = React.forwardRef(({
  children,
  className,
  variant = 'default',
  padding = 'md',
  hover = false,
  ...props
}, ref) => {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-lg',
        'transition-all duration-300',
        variants[variant],
        paddingStyles[padding],
        hover && 'hover:shadow-medium hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export const CardHeader = ({ children, className, ...props }) => (
  <div className={cn('mb-4', className)} {...props}>
    {children}
  </div>
);

export const CardBody = ({ children, className, ...props }) => (
  <div className={cn('', className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ children, className, ...props }) => (
  <div className={cn('mt-6 pt-4 border-t border-neutral-100', className)} {...props}>
    {children}
  </div>
);

export default Card;
