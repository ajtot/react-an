import { forwardRef, InputHTMLAttributes, useState } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';

/**
 * AniSwitch component props
 */
export interface AniSwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label text for the switch */
  label?: string;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * AniSwitch component following Animalia Design System specifications
 *
 * A toggle switch component that allows users to switch between checked and unchecked states.
 * Follows shadcn/ui patterns with custom Animalia Design System styling.
 *
 * @example
 * ```tsx
 * <AniSwitch label="Enable notifications" />
 * <AniSwitch label="Airplane mode" checked onChange={(e) => console.log(e.target.checked)} />
 * ```
 */
export const AniSwitch = forwardRef<HTMLInputElement, AniSwitchProps>(
  ({ label, className, testId, checked: controlledChecked, disabled, onChange, ...props }, ref) => {
    // Handle controlled/uncontrolled state
    const [uncontrolledChecked, setUncontrolledChecked] = useState(false);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : uncontrolledChecked;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setUncontrolledChecked(event.target.checked);
      }
      onChange?.(event);
    };

    // Wrapper classes
    const wrapperClasses = cn(
      'inline-flex items-center gap-2',
      disabled && 'cursor-not-allowed',
      !disabled && 'cursor-pointer',
      className
    );

    // Switch container classes (48x24px - matches Figma)
    const containerClasses = cn(
      'group relative inline-flex h-6 w-12 shrink-0 items-center',
      'focus-within:outline focus-within:outline-[4px] focus-within:outline-[#030330] focus-within:outline-offset-[-8px] focus-within:rounded',
      !disabled && 'cursor-pointer'
    );

    // Switch track classes (16px height, centered vertically in 24px container)
    const trackClasses = cn(
      'absolute inset-x-0 h-4 rounded-full transition-colors duration-200 ease-in-out',
      'top-1/2 -translate-y-1/2',
      // Unchecked state
      !isChecked && !disabled && 'bg-[#d0d0d7]',
      // Checked state
      isChecked && !disabled && 'bg-[#9898cd]',
      // Disabled state (both checked and unchecked use same color)
      disabled && 'bg-[#d0d0d7]',
      // Hover state
      !disabled && !isChecked && 'hover:bg-[#bfbfc9]',
      !disabled && isChecked && 'hover:bg-[#7e7eb3]'
    );

    // Switch key (thumb container) classes - spans left or right half of container
    // Unchecked: left-0 right-1/2 (left half)
    // Checked: left-1/2 right-0 (right half)
    const keyClasses = cn(
      'pointer-events-none absolute top-0 bottom-0 flex items-center transition-all duration-200 ease-in-out',
      isChecked ? 'left-1/2 right-0 justify-start' : 'left-0 right-1/2 justify-start'
    );

    // White circle inside the key (24x24px)
    const thumbClasses = cn(
      'h-6 w-6 rounded-full flex items-center justify-center transition-colors duration-200',
      'border',
      // Disabled state (thumb keeps neutral colors)
      disabled && 'bg-[#D0D0D7] border-[#B4B4C0]',
      // Checked state (filled thumb with brand border)
      !disabled && isChecked && 'bg-[#4545a1] border-[#4545a1]',
      // Unchecked state (white thumb with subtle border)
      !disabled && !isChecked && 'bg-white border-[#8e8ea9]',
      // Hover border (same color for checked/unchecked)
      !disabled && 'group-hover:border-[#4545a1]'
    );

    return (
      <label className={wrapperClasses} data-testid={testId}>
        <div className={containerClasses}>
          <input
            ref={ref}
            type="checkbox"
            className="sr-only"
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            {...props}
          />
          {/* Track (background bar - 16px height) */}
          <span className={trackClasses} />
          {/* Key container - spans left or right half */}
          <span className={keyClasses}>
            {/* White circle (thumb) inside key - 24x24px */}
            <span className={thumbClasses}>
              {/* Checkmark icon - visible when checked */}
              <AniIcon
                icon="check"
                size="small"
                weight="regular"
                className={cn(
                  'transition-opacity duration-200',
                  isChecked ? 'text-white opacity-100' : 'text-[#4545a1] opacity-0'
                )}
                aria-hidden="true"
              />
            </span>
          </span>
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

AniSwitch.displayName = 'AniSwitch';
