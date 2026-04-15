import React from 'react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef(({
  className,
  type = 'text',
  label,
  error,
  helperText,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  ...props
}, ref) => {
  return (
    <div className={cn('flex flex-col gap-2', fullWidth && 'w-full')}>
      {label && (
        <label className="text-caption font-medium text-dark">
          {label}
          {props.required && <span className="text-primary-600 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          ref={ref}
          className={cn(
            'w-full px-4 py-3',
            'bg-white',
            'border border-neutral-300 rounded-lg',
            'text-body text-dark placeholder:text-neutral-400',
            'transition-all duration-200',
            'focus:outline-none focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,53,69,0.15)]',
            'disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed',
            error && 'border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,53,69,0.15)]',
            icon && iconPosition === 'left' && 'pl-10',
            icon && iconPosition === 'right' && 'pr-10',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        />
        {icon && iconPosition === 'right' && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {icon}
          </div>
        )}
      </div>
      {(error || helperText) && (
        <p className={cn(
          'text-caption-sm',
          error ? 'text-red-500' : 'text-neutral-500'
        )}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export const Textarea = React.forwardRef(({
  className,
  label,
  error,
  helperText,
  rows = 4,
  fullWidth = false,
  ...props
}, ref) => {
  return (
    <div className={cn('flex flex-col gap-2', fullWidth && 'w-full')}>
      {label && (
        <label className="text-caption font-medium text-dark">
          {label}
          {props.required && <span className="text-primary-600 ml-1">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          'w-full px-4 py-3',
          'bg-white',
          'border border-neutral-300 rounded-lg',
          'text-body text-dark placeholder:text-neutral-400',
          'transition-all duration-200',
          'focus:outline-none focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,53,69,0.15)]',
          'disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed',
          'resize-y min-h-[100px]',
          error && 'border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,53,69,0.15)]',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />
      {(error || helperText) && (
        <p className={cn(
          'text-caption-sm',
          error ? 'text-red-500' : 'text-neutral-500'
        )}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Input;
