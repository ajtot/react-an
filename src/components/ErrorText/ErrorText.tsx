import React, { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';

/**
 * ErrorText component props
 */
export interface ErrorTextProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Icon name from Animalia icon set
   * @default "warning-circle"
   */
  icon?: string;
  /**
   * Show/hide icon
   * @default true
   */
  showIcon?: boolean;
  /**
   * Error message content
   */
  children: React.ReactNode;
}

/**
 * ErrorText component following Animalia Design System specifications
 * Used to display error messages below form inputs with an icon
 *
 * From Figma:
 * - Icon: 16px (small) vertically centered with text
 * - Text: 14px, weight 400, line-height 1.5
 * - Colors: Icon #be3e37, Text #9b2d27
 * - Gap: 8px between icon and text
 *
 * @example
 * ```tsx
 * <ErrorText>This field is required</ErrorText>
 * <ErrorText icon="warning">Invalid email format</ErrorText>
 * <ErrorText showIcon={false}>Error without icon</ErrorText>
 * ```
 */
export const ErrorText = forwardRef<HTMLDivElement, ErrorTextProps>(
  ({ icon = 'warning-circle', showIcon = true, children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // Layout
          'flex items-center gap-2', // 8px gap, align items center
          // Custom className
          className
        )}
        role="alert"
        aria-live="polite"
        {...props}
      >
        {/* Error Icon - 16px aligned with text */}
        {showIcon && (
          <div className="flex-shrink-0">
            <AniIcon
              icon={icon}
              size="small" // 16px
              className="text-[var(--error-icon)]" // #be3e37
            />
          </div>
        )}

        {/* Error Text */}
        <p
          className={cn(
            // Typography
            'text-sm', // 14px
            'font-normal', // weight 400
            'leading-[1.5]',
            // Font family
            'font-["Inter",sans-serif]',
            // Color
            'text-[var(--error-text)]' // #9b2d27
          )}
        >
          {children}
        </p>
      </div>
    );
  }
);

ErrorText.displayName = 'ErrorText';
