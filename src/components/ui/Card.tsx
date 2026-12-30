/**
 * Card Component — Minimal Architectural Hairline Container
 */

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  clickable?: boolean;
  glass?: boolean;
  noPadding?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    hover = false,
    clickable = false,
    glass = false,
    noPadding = false,
    className,
    children,
    ...props
  },
  ref
) {
  const cardClassName = cn(
    'rounded-xl overflow-hidden',
    glass ? 'bg-surface/80 backdrop-blur-md border border-line' : 'bg-surface border border-line',
    hover && 'transition-colors duration-200 hover:border-line-strong hover:bg-surface-elevated/60',
    clickable && 'cursor-pointer',
    !noPadding && 'p-5',
    className
  );

  return (
    <div ref={ref} className={cardClassName} {...props}>
      {children}
    </div>
  );
});

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  withBorder?: boolean;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { withBorder = false, className, children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('mb-3', withBorder && 'pb-3 border-b border-line', className)}
      {...props}
    >
      {children}
    </div>
  );
});

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { as: Component = 'h3', className, children, ...props },
  ref
) {
  return (
    <Component ref={ref} className={cn('text-base font-semibold text-ink', className)} {...props}>
      {children}
    </Component>
  );
});

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(function CardDescription({ className, children, ...props }, ref) {
  return (
    <p ref={ref} className={cn('text-sm text-ink-muted mt-1', className)} {...props}>
      {children}
    </p>
  );
});

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardContent({ className, children, ...props }, ref) {
    return (
      <div ref={ref} className={cn('text-ink-secondary', className)} {...props}>
        {children}
      </div>
    );
  }
);

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  withBorder?: boolean;
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { withBorder = false, className, children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'mt-4 flex items-center gap-3',
        withBorder && 'pt-4 border-t border-line',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  aspectRatio?: 'video' | 'square' | 'portrait';
}

export const CardImage = forwardRef<HTMLDivElement, CardImageProps>(function CardImage(
  { src, alt, aspectRatio = 'video', className, ...props },
  ref
) {
  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-portrait',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden -mx-5 -mt-5 mb-4',
        aspectClasses[aspectRatio],
        className
      )}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
});
