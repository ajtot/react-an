import { forwardRef, SelectHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';

/**
 * Select size variants based on Animalia Design System
 */
export type SelectSize = 'medium';

/**
 * Select state variants
 */
export type SelectState = 'normal' | 'hover' | 'focus' | 'disabled' | 'error';

/**
 * AniSelect component props
 */
export interface AniSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Select size */
  size?: SelectSize;
  /** Select state (for Storybook demos) */
  state?: SelectState;
  /** Placeholder text */
  placeholder?: string;
  /** Error state */
  error?: boolean;
  /** Additional CSS class names */
  className?: string;
  /** Options for the select */
  options?: Array<{ value: string; label: string }>;
  /** Test ID for testing */
  testId?: string;
}

/**
 * AniSelect component following Animalia Design System specifications
 * This is a controlled component that requires both `value` and `onChange` props
 * to function properly.
 *
 * @example
 * ```tsx
 * const [selected, setSelected] = useState('');
 *
 * <AniSelect
 *   placeholder="Choose an option"
 *   value={selected}
 *   onChange={(e) => setSelected(e.target.value)}
 *   options={[
 *     { value: '1', label: 'Option 1' },
 *     { value: '2', label: 'Option 2' }
 *   ]}
 * />
 * ```
 */
export const AniSelect = forwardRef<HTMLSelectElement, AniSelectProps>(
  (
    {
      size = 'medium',
      state = 'normal',
      placeholder = 'Choose an option',
      error = false,
      className,
      options = [],
      testId,
      disabled,
      value,
      ...props
    },
    ref
  ) => {
    // Determine actual disabled state
    const isDisabled = disabled || state === 'disabled';
    const hasError = error || state === 'error';
    // Check if a real option is selected (not empty string, undefined, or null)
    const hasValue = value !== undefined && value !== '' && value !== null;

    // Color configuration based on state and error
    const colorConfig = {
      normal: {
        base: hasError
          ? 'bg-[var(--select-bg)] border-[var(--select-border-error)] text-[var(--select-text)]'
          : 'bg-[var(--select-bg)] border-[var(--select-border)] text-[var(--select-text)]',
        interactive: hasError
          ? ''
          : 'hover:bg-[var(--select-bg-hover)] hover:border-[var(--select-border-hover)]',
      },
      hover: {
        base: hasError
          ? 'bg-[var(--select-bg)] border-[var(--select-border-error)] text-[var(--select-text)]'
          : 'bg-[var(--select-bg-hover)] border-[var(--select-border-hover)] text-[var(--select-text)]',
        interactive: '',
      },
      focus: {
        base: hasError
          ? 'bg-[var(--select-bg)] border-[var(--select-border-error)] text-[var(--select-text)]'
          : 'bg-[var(--select-bg)] border-[var(--select-border-focus)] text-[var(--select-text)]',
        interactive: '',
      },
      pressed: {
        base: hasError
          ? 'bg-[var(--select-bg)] border-[var(--select-border-error)] text-[var(--select-text)]'
          : 'bg-[var(--select-bg)] border-[var(--select-border-focus)] text-[var(--select-text)]',
        interactive: '',
      },
      disabled: {
        base: 'bg-[var(--select-bg-disabled)] border-[var(--select-border)] text-[var(--select-text-disabled)] cursor-not-allowed',
        interactive: '',
      },
      error: {
        base: 'bg-[var(--select-bg)] border-[var(--select-border-error)] text-[var(--select-text)]',
        interactive: 'hover:bg-[var(--select-bg-hover)]',
      },
    };

    // Get current color configuration
    const currentColorConfig = colorConfig[state];

    // Select element classes
    const selectClasses = cn(
      // Layout
      'min-h-[44px] px-2 py-2.5 pr-8',
      'box-border rounded',
      // Width - allow override via className, default to w-full
      !className?.includes('w-') && 'w-full',
      // Border
      'border',
      // Typography
      'font-sans text-base font-normal leading-normal',
      // Appearance
      'appearance-none',
      // Transitions
      'transition-colors duration-200',
      // Color configuration
      currentColorConfig.base,
      state === 'normal' && !isDisabled && currentColorConfig.interactive,
      // Placeholder color when no value selected
      !hasValue && 'text-[var(--select-text-placeholder)]',
      // Focus styles - remove default outline
      'focus:outline-none',
      // Custom className
      className
    );

    // Wrapper classes for focus ring with 2px offset
    const wrapperClasses = cn(
      'relative inline-block',
      // Width - allow override via className, default to w-full
      !className?.includes('w-') && 'w-full',
      state === 'focus' && !hasError && 'ring-4 ring-offset-2 ring-[var(--select-outline-focus)] rounded'
    );

    return (
      <div className={wrapperClasses}>
        <select
          ref={ref}
          className={selectClasses}
          disabled={isDisabled}
          value={value}
          data-testid={testId}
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

        {/* Caret icon */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
          <AniIcon
            icon="caret-down"
            size="small"
            weight="regular"
            className={cn(
              isDisabled ? 'text-[var(--select-text-disabled)]' : 'text-[var(--select-text)]'
            )}
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }
);

AniSelect.displayName = 'AniSelect';
