/**
 * Button Component — Stark Monochrome Craft (18.9:1–19.9:1 Contrast)
 */

import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

interface ButtonAsButton extends ButtonBaseProps {
  as?: 'button';
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}

interface ButtonAsAnchor extends ButtonBaseProps {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
  onClick?: AnchorHTMLAttributes<HTMLAnchorElement>['onClick'];
}

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const baseStyles = cn(
  'inline-flex items-center justify-center gap-2',
  'font-medium tracking-tight',
  'rounded-lg',
  'transition-all duration-150',
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
  'focus-visible:ring-signal focus-visible:ring-offset-canvas',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
);

const variantStyles: Record<ButtonVariant, string> = {
  // Pure Monochrome Primary: #09090B on #FFF (19.9:1) | #FAFAFA on #09090B (18.9:1)
  primary: cn('bg-ink text-canvas', 'hover:opacity-90 active:opacity-80'),
  secondary: cn(
    'bg-surface text-ink border border-line',
    'hover:border-line-strong hover:bg-surface-elevated'
  ),
  ghost: cn('bg-transparent text-ink-muted', 'hover:bg-surface-elevated hover:text-ink'),
  danger: cn('bg-red-700 text-white hover:bg-red-800', 'dark:bg-red-600 dark:hover:bg-red-500'),
  outline: cn('bg-transparent border border-line-strong text-ink', 'hover:bg-surface-elevated'),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
};

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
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

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    isLoading = false,
    leftIcon,
    rightIcon,
    children,
    className,
    as = 'button',
  } = props;

  const combinedClassName = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && 'w-full',
    isLoading && 'cursor-wait',
    className
  );

  const content = (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </>
  );

  if (as === 'a') {
    const { href, target, rel, onClick } = props as ButtonAsAnchor;
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={combinedClassName}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  const { type = 'button', disabled, onClick } = props as ButtonAsButton;
  return (
    <motion.button
      type={type}
      disabled={isLoading || disabled}
      onClick={onClick}
      className={combinedClassName}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
