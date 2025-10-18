import React, { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

/**
 * HelpText component props
 */
export interface HelpTextProps extends HTMLAttributes<HTMLParagraphElement> {
  /**
   * Disabled state - changes text color to gray
   */
  disabled?: boolean;
  /**
   * Help text content
   */
  children: React.ReactNode;
}

/**
 * HelpText component following Animalia Design System specifications
 * Used to display helper text below form inputs
 *
 * From Figma: 14px, weight 400, line-height 1.5
 * Colors: #1d1d30 (normal), #69697c (disabled)
 *
 * @example
 * ```tsx
 * <HelpText>Enter your email address</HelpText>
 * <HelpText disabled>This field is disabled</HelpText>
 * ```
 */
export const HelpText = forwardRef<HTMLParagraphElement, HelpTextProps>(
  ({ disabled = false, children, className, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(
          // Typography
          'text-sm', // 14px
          'font-normal', // weight 400
          'leading-[1.5]',
          // Font family
          'font-["Inter",sans-serif]',
          // Colors based on state
          !disabled && 'text-[var(--help-text)]',
          disabled && 'text-[var(--help-text-disabled)]',
          // Custom className
          className
        )}
        {...props}
      >
        {children}
      </p>
    );
  }
);

HelpText.displayName = 'HelpText';
