import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';

/**
 * AniCheckbox component props
 */
export interface AniCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label text for the checkbox */
  label?: string;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * AniCheckbox component following Animalia Design System specifications
 *
 * @example
 * ```tsx
 * <AniCheckbox label="Option 1" />
 * <AniCheckbox label="Agreed to terms" checked onChange={(e) => console.log(e.target.checked)} />
 * ```
 */
export const AniCheckbox = forwardRef<HTMLInputElement, AniCheckboxProps>(
  (
    {
      label,
      className,
      testId,
      checked,
      disabled,
      ...props
    },
    ref
  ) => {
    // Wrapper classes
    const wrapperClasses = cn(
      'inline-flex items-center gap-2',
      disabled && 'cursor-not-allowed opacity-50',
      !disabled && 'cursor-pointer',
      className
    );

    // Checkbox container classes
    const checkboxClasses = cn(
      'relative flex items-center justify-center',
      'w-6 h-6 shrink-0',
      'rounded border-2',
      'transition-colors duration-200',
      // Unchecked state
      !checked && 'bg-[var(--checkbox-bg)] border-[var(--checkbox-border)]',
      // Checked state
      checked && 'bg-[var(--checkbox-bg-checked)] border-[var(--checkbox-border-checked)]',
      // Hover state
      !disabled && !checked && 'hover:border-[var(--checkbox-border-checked)]',
      // Disabled state
      disabled && 'opacity-50 cursor-not-allowed'
    );

    return (
      <label className={wrapperClasses} data-testid={testId}>
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="sr-only"
            checked={checked}
            disabled={disabled}
            {...props}
          />
          <div className={checkboxClasses}>
            {checked && (
              <AniIcon
                icon="check"
                size="small"
                weight="regular"
                className="text-[var(--checkbox-checkmark)]"
                aria-hidden="true"
              />
            )}
          </div>
        </div>
        {label && (
          <span className="text-base font-normal leading-[1.5] text-[var(--listbox-item-option-text)]">
            {label}
          </span>
        )}
      </label>
    );
  }
);

AniCheckbox.displayName = 'AniCheckbox';
