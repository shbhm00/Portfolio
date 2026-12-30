/**
 * Input, Textarea & Select Components — WCAG AA Compliant Contrast
 */

import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils';

interface InputBaseProps {
  label: string;
  helperText?: string;
  error?: string;
  hideLabel?: boolean;
  fullWidth?: boolean;
}

type InputProps = InputBaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>;

type TextareaProps = InputBaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> & {
    rows?: number;
  };

const inputBaseStyles = cn(
  'w-full px-3.5 py-2.5 rounded-lg text-sm',
  'bg-canvas',
  'border border-line-strong',
  'text-ink',
  'placeholder:text-ink-muted',
  'focus:outline-none focus:ring-2 focus:ring-signal focus:border-transparent',
  'transition-all duration-150',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-surface-elevated'
);

const errorStyles = cn(
  'border-red-600 dark:border-red-400',
  'focus:ring-red-600 dark:focus:ring-red-400'
);

const labelStyles = cn('block text-xs font-mono uppercase tracking-wider mb-1.5 text-ink-muted');

const helperStyles = cn('mt-1.5 text-sm text-ink-muted');

const errorMessageStyles = cn('mt-1.5 text-sm font-medium text-red-700 dark:text-red-400');

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helperText, error, hideLabel = false, fullWidth = true, id: providedId, ...props },
  ref
) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const hasError = Boolean(error);

  return (
    <div className={cn(fullWidth && 'w-full')}>
      <label htmlFor={id} className={cn(labelStyles, hideLabel && 'sr-only')}>
        {label}
        {props.required && (
          <span className="text-red-700 dark:text-red-400 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <input
        ref={ref}
        id={id}
        className={cn(inputBaseStyles, hasError && errorStyles)}
        aria-invalid={hasError}
        aria-describedby={cn(hasError && errorId, helperText && helperId)}
        {...props}
      />

      {hasError && (
        <p id={errorId} className={errorMessageStyles} role="alert">
          {error}
        </p>
      )}

      {!hasError && helperText && (
        <p id={helperId} className={helperStyles}>
          {helperText}
        </p>
      )}
    </div>
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    helperText,
    error,
    hideLabel = false,
    fullWidth = true,
    rows = 4,
    id: providedId,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const hasError = Boolean(error);

  return (
    <div className={cn(fullWidth && 'w-full')}>
      <label htmlFor={id} className={cn(labelStyles, hideLabel && 'sr-only')}>
        {label}
        {props.required && (
          <span className="text-red-700 dark:text-red-400 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={cn(inputBaseStyles, 'resize-y min-h-[110px]', hasError && errorStyles)}
        aria-invalid={hasError}
        aria-describedby={cn(hasError && errorId, helperText && helperId)}
        {...props}
      />

      {hasError && (
        <p id={errorId} className={errorMessageStyles} role="alert">
          {error}
        </p>
      )}

      {!hasError && helperText && (
        <p id={helperId} className={helperStyles}>
          {helperText}
        </p>
      )}
    </div>
  );
});

interface SelectProps extends InputBaseProps {
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
}

type SelectFullProps = SelectProps &
  Omit<InputHTMLAttributes<HTMLSelectElement>, 'className' | 'children'>;

export const Select = forwardRef<HTMLSelectElement, SelectFullProps>(function Select(
  {
    label,
    helperText,
    error,
    hideLabel = false,
    fullWidth = true,
    options,
    placeholder,
    id: providedId,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const hasError = Boolean(error);

  return (
    <div className={cn(fullWidth && 'w-full')}>
      <label htmlFor={id} className={cn(labelStyles, hideLabel && 'sr-only')}>
        {label}
        {props.required && (
          <span className="text-red-700 dark:text-red-400 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <select
        ref={ref}
        id={id}
        className={cn(inputBaseStyles, 'cursor-pointer', hasError && errorStyles)}
        aria-invalid={hasError}
        aria-describedby={cn(hasError && errorId, helperText && helperId)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {hasError && (
        <p id={errorId} className={errorMessageStyles} role="alert">
          {error}
        </p>
      )}

      {!hasError && helperText && (
        <p id={helperId} className={helperStyles}>
          {helperText}
        </p>
      )}
    </div>
  );
});
