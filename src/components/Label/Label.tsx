import { forwardRef, LabelHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

/**
 * Label type variants
 */
export type LabelType = 'basic' | 'field';

/**
 * Label state variants
 */
export type LabelState = 'normal' | 'disabled';

/**
 * AniLabel component props
 */
export interface AniLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Label type - basic (regular text) or field (bold for form labels) */
  type?: LabelType;
  /** Label state */
  state?: LabelState;
  /** Show required text indicator */
  required?: boolean;
  /** Custom required text (default: "(obrigatório)") */
  requiredText?: string;
  /** Label text */
  children?: React.ReactNode;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * AniLabel component following Animalia Design System specifications
 * Used for form field labels and general text labels
 *
 * @example
 * ```tsx
 * // Basic label
 * <AniLabel>Label</AniLabel>
 *
 * // Field label (bold)
 * <AniLabel type="field">Nome</AniLabel>
 *
 * // Field label with required indicator
 * <AniLabel type="field" required>
 *   Email
 * </AniLabel>
 *
 * // Disabled label
 * <AniLabel state="disabled">Disabled Label</AniLabel>
 * ```
 */
export const AniLabel = forwardRef<HTMLLabelElement, AniLabelProps>(
  (
    {
      type = 'basic',
      state = 'normal',
      required = false,
      requiredText = '(obrigatório)',
      children,
      className,
      testId,
      ...props
    },
    ref
  ) => {
    const isDisabled = state === 'disabled';

    // Base label classes
    const labelClasses = cn(
      // Display
      'inline-flex items-center gap-1',
      // Typography
      'text-base leading-[1.5]',
      // Font weight based on type
      type === 'basic' && 'font-normal',
      type === 'field' && 'font-semibold',
      // Text color based on state
      !isDisabled && 'text-[var(--label-text)]',
      isDisabled && 'text-[var(--label-text-disabled)]',
      // Custom className
      className
    );

    // Required text classes
    const requiredTextClasses = cn(
      'text-sm leading-[1.4] font-normal',
      !isDisabled && 'text-[var(--label-text-required)]',
      isDisabled && 'text-[var(--label-text-disabled)]'
    );

    return (
      <label ref={ref} className={labelClasses} data-testid={testId} {...props}>
        <span>{children}</span>
        {required && <span className={requiredTextClasses}>{requiredText}</span>}
      </label>
    );
  }
);

AniLabel.displayName = 'AniLabel';
