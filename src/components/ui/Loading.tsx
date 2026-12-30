/**
 * Loading & Skeleton Components
 */

import { cn } from '@/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const spinnerSizes = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

export function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <svg
      className={cn('animate-spin text-ink', spinnerSizes[size], className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

interface PageLoadingProps {
  message?: string;
}

export function PageLoading({ message = 'Loading...' }: PageLoadingProps) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-canvas"
      role="status"
      aria-live="polite"
    >
      <Spinner size="lg" />
      <p className="mt-4 text-ink-muted">{message}</p>
      <span className="sr-only">{message}</span>
    </div>
  );
}

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

export function Skeleton({
  width = 'w-full',
  height = 'h-4',
  rounded = 'md',
  className,
}: SkeletonProps) {
  const roundedStyles = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  return (
    <div
      className={cn(
        'animate-pulse bg-zinc-200 dark:bg-zinc-800',
        width,
        height,
        roundedStyles[rounded],
        className
      )}
      aria-hidden="true"
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="surface-card p-6">
      <Skeleton height="h-48" rounded="lg" className="mb-4" />
      <Skeleton width="w-3/4" height="h-6" className="mb-2" />
      <Skeleton width="w-full" height="h-4" className="mb-2" />
      <Skeleton width="w-5/6" height="h-4" className="mb-4" />
      <div className="flex gap-2">
        <Skeleton width="w-16" height="h-6" rounded="full" />
        <Skeleton width="w-20" height="h-6" rounded="full" />
        <Skeleton width="w-14" height="h-6" rounded="full" />
      </div>
    </div>
  );
}

export function BlogPostSkeleton() {
  return (
    <div className="surface-card p-6">
      <Skeleton height="h-52" rounded="lg" className="mb-4" />
      <div className="flex items-center gap-4 mb-3">
        <Skeleton width="w-24" height="h-4" />
        <Skeleton width="w-20" height="h-4" />
      </div>
      <Skeleton width="w-full" height="h-7" className="mb-2" />
      <Skeleton width="w-2/3" height="h-7" className="mb-3" />
      <Skeleton width="w-full" height="h-4" className="mb-2" />
      <Skeleton width="w-full" height="h-4" className="mb-2" />
      <Skeleton width="w-4/5" height="h-4" />
    </div>
  );
}
