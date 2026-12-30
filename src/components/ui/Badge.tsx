/**
 * Badge Component — Crisp Architectural Monochrome & Semantic Pills
 */

import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-ink text-canvas border border-ink',
  secondary: 'bg-surface-elevated text-ink-secondary border border-line',
  success:
    'bg-emerald-50 text-emerald-900 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
  warning:
    'bg-amber-50 text-amber-900 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  danger:
    'bg-red-50 text-red-900 border border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/70',
  info: 'bg-signal-soft text-signal border border-signal/25',
};

const sizeStyles: Record<'sm' | 'md', string> = {
  sm: 'px-2 py-0.5 text-[11px] font-mono',
  md: 'px-2.5 py-0.5 text-xs font-mono',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'secondary', size = 'md', className, children, ...props },
  ref
) {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center font-medium rounded-md',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
});
