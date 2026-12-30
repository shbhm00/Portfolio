/**
 * Section Component — Focused Architectural Rail Band
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  align?: 'left' | 'center';
  noPadding?: boolean;
  alternate?: boolean;
  wide?: boolean;
  children: ReactNode;
}

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  {
    eyebrow,
    title,
    subtitle,
    action,
    align = 'left',
    noPadding = false,
    alternate = false,
    wide = false,
    className,
    children,
    ...props
  },
  ref
) {
  const hasHeader = Boolean(eyebrow ?? title ?? subtitle ?? action);

  return (
    <section
      ref={ref}
      className={cn(!noPadding && 'py-10 md:py-14', alternate && 'border-t border-line', className)}
      {...props}
    >
      <div className={wide ? 'container-wide' : 'container-custom'}>
        {hasHeader && (
          <div
            className={cn(
              'mb-6',
              align === 'center' ? 'text-center' : 'flex items-baseline justify-between gap-4'
            )}
          >
            <div>
              {eyebrow && (
                <p className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-1">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2 className="text-base font-semibold text-ink tracking-tight">{title}</h2>
              )}
              {subtitle && <p className="text-sm text-ink-muted mt-1">{subtitle}</p>}
            </div>
            {action && align === 'left' && <div className="shrink-0">{action}</div>}
          </div>
        )}

        {children}
      </div>
    </section>
  );
});
