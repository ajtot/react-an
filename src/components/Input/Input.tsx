import React, { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';
import { AniLabel } from '@/components/Label';
import { HelpText } from '@/components/HelpText';
import { ErrorText } from '@/components/ErrorText';

/**
 * Input component props following Animalia Design System
 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * Label text displayed above input
   */
  label?: string;
  /**
   * Input id for label association
   */
  id?: string;
  /**
   * Error state for the input
   */
  error?: boolean;
  /**
   * Helper text or error message displayed below the input
   */
  helperText?: string;
  /**
   * Show clear button when input has value
   */
  showClear?: boolean;
  /**
   * Callback when clear button is clicked
   */
  onClear?: () => void;
  /**
   * Type of trailing action: 'icon' or 'label' (text button)
   * @default 'icon'
   */
  trailingActionType?: 'icon' | 'label';
  /**
   * Trailing action icon name (from Animalia icon set)
   * Used when trailingActionType='icon'
   */
  trailingIcon?: string;
  /**
   * Label text for text-based trailing action
   * Used when trailingActionType='label'
   */
  trailingActionLabel?: string;
  /**
   * Callback when trailing action is clicked
   */
  onTrailingActionClick?: () => void;
  /**
   * Aria label for the trailing action button (for accessibility)
   */
  trailingActionAriaLabel?: string;
  /**
   * Additional class name for the input container (not the input element itself)
   */
  containerClassName?: string;
}

/**
 * Input component following Animalia Design System specifications
 * Matches Figma "Ani Text Field (Single)" design with Label, HelpText, and ErrorText
 * Supports both icon and label (text) trailing actions
 *
 * @example
 * ```tsx
 * // Basic input with label
 * <Input label="Email" placeholder="Enter email" />
 *
 * // With icon action (e.g., password toggle)
 * <Input
 *   label="Password"
 *   type="password"
 *   trailingIcon="eye-slash"
 *   onTrailingActionClick={toggleVisibility}
 * />
 *
 * // With label action (e.g., "Send" button)
 * <Input
 *   label="Message"
 *   trailingActionType="label"
 *   trailingActionLabel="Send"
 *   onTrailingActionClick={handleSend}
 * />
 *
 * // With error
 * <Input
 *   label="Email"
 *   error
 *   helperText="Please enter a valid email"
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      id,
      className,
      containerClassName,
      error = false,
      helperText,
      showClear = false,
      onClear,
      trailingActionType = 'icon',
      trailingIcon,
      trailingActionLabel,
      onTrailingActionClick,
      trailingActionAriaLabel,
      disabled = false,
      readOnly = false,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const hasValue = value !== undefined && value !== null && String(value).length > 0;
    const shouldShowClear = showClear && hasValue && !disabled && !readOnly;

    // Determine if we should show trailing action
    const hasTrailingAction =
      (trailingActionType === 'icon' && trailingIcon) ||
      (trailingActionType === 'label' && trailingActionLabel);

    const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();

      onClear?.();

      // Create a synthetic event for onChange to clear the input
      if (onChange) {
        const syntheticEvent = {
          target: { value: '' },
          currentTarget: { value: '' },
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      }
    };

    // Determine container styles based on state
    const containerStyles = cn(
      // Base layout
      'inline-flex items-center',
      'h-11', // 44px - Target Size from Figma
      'w-full',
      'rounded', // 4px - border-radius/md from Figma
      'border border-solid',
      'font-["Inter",sans-serif]',
      'transition-all duration-200',

      // Default state
      'bg-[var(--input-bg)]',
      'border-[var(--input-border)]',

      // Focus-within state
      !error &&
        !disabled &&
        !readOnly &&
        'focus-within:border-[var(--input-border-focus)] focus-within:outline focus-within:outline-4 focus-within:outline-[var(--input-outline-focus)]/10',

      // Error state
      error && !disabled && 'border-[var(--input-border-error)]',

      // Disabled state
      disabled && 'bg-[var(--input-bg-disabled)] border-[var(--input-border-disabled)] cursor-not-allowed',

      // Read-only state
      readOnly && 'cursor-default',

      containerClassName
    );

    // Input element styles
    const inputStyles = cn(
      // Base styles
      'flex-1',
      'h-full',
      'px-4', // 16px - spacing/sm from Figma
      'bg-transparent',
      'outline-none',
      'border-none',
      'text-base', // 16px - Font/size from Figma
      'font-normal', // 400 - font-weight/normal from Figma
      'leading-none',
      'transition-colors duration-200',

      // Text colors
      'text-[var(--input-text)]',
      'placeholder:text-[var(--input-text-placeholder)]',

      // Hover state (only on the input element itself)
      !error && !disabled && !readOnly && 'hover:bg-[var(--input-bg-hover)]',

      // Disabled state
      disabled && 'text-[var(--input-text-disabled)] cursor-not-allowed',

      // Read-only state
      readOnly && 'text-[var(--input-text-readonly)] cursor-default',

      className
    );

    return (
      <div className="flex flex-col gap-2 w-full">
        {/* Label - uses AniLabel */}
        {label && (
          <AniLabel htmlFor={id} state={disabled ? 'disabled' : 'normal'} type="basic">
            {label}
          </AniLabel>
        )}

        {/* Input Container */}
        <div className={containerStyles}>
          {/* Input element */}
          <input
            ref={ref}
            id={id}
            value={value}
            onChange={onChange}
            disabled={disabled}
            readOnly={readOnly}
            className={inputStyles}
            {...props}
          />

          {/* Clear button with divider */}
          {shouldShowClear && (
            <div className="flex items-center gap-2 pr-0">
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center justify-center w-6 h-6 text-[var(--input-action-icon)] hover:text-[var(--input-action-icon-hover)] transition-colors"
                aria-label="Clear input"
                tabIndex={-1}
              >
                <AniIcon icon="x-circle" size="medium" />
              </button>
              {/* Vertical divider - 24px height as shown in Figma */}
              <div className="h-6 w-px bg-[var(--input-divider)]" aria-hidden="true" />
            </div>
          )}

          {/* Trailing action - Icon or Label */}
          {hasTrailingAction && (
            <button
              type="button"
              onClick={onTrailingActionClick}
              disabled={disabled}
              className={cn(
                'flex items-center justify-center',
                'px-4 h-full', // 16px padding from Figma
                'transition-all duration-200',
                'rounded-r', // Match input border radius on right side

                // Icon type styles
                trailingActionType === 'icon' && [
                  'text-[var(--input-action-icon)]',
                  !disabled && 'hover:text-[var(--input-action-icon-hover)] hover:bg-[var(--input-action-icon-bg-hover)]',
                  disabled && 'text-[var(--input-action-icon-disabled)]',
                ],

                // Label type styles
                trailingActionType === 'label' && [
                  'font-bold text-base leading-none', // 700 weight, 16px size
                  'text-[var(--input-action-label)]',
                  !disabled && 'hover:text-[var(--input-action-label-hover)]',
                  disabled && 'text-[var(--input-action-label-disabled)]',
                ],

                disabled && 'cursor-not-allowed'
              )}
              aria-label={trailingActionAriaLabel || trailingActionLabel || 'Action'}
              tabIndex={-1}
            >
              {/* Render icon for icon type */}
              {trailingActionType === 'icon' && trailingIcon && (
                <AniIcon icon={trailingIcon} size="medium" />
              )}

              {/* Render text for label type */}
              {trailingActionType === 'label' && trailingActionLabel}
            </button>
          )}
        </div>

        {/* Error Text OR Help Text (mutually exclusive) */}
        {error && helperText && <ErrorText icon="exclamation-mark">{helperText}</ErrorText>}
        {!error && helperText && <HelpText disabled={disabled}>{helperText}</HelpText>}
      </div>
    );
  }
);

Input.displayName = 'Input';
