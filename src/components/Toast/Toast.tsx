import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';
import { AniButton } from '@/components/Button';

/**
 * AniToast type variants based on Animalia Design System
 */
export type AniToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * AniToast component props
 */
export interface AniToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /** Toast type - determines color scheme and icon */
  type?: AniToastType;
  /** Message text to display */
  message: string;
  /** Optional action button label */
  actionLabel?: string;
  /** Action button click handler */
  onAction?: () => void;
  /** Close button click handler */
  onClose?: () => void;
  /** Show action button (default: true if actionLabel provided) */
  showAction?: boolean;
  /** Additional CSS class names */
  className?: string;
}

/**
 * AniToast component following Animalia Design System specifications
 *
 * A notification component for displaying success, error, warning, and info messages.
 * Supports optional action button and close functionality.
 * Responsive layout: horizontal on desktop, stacked on mobile.
 *
 * @example
 * ```tsx
 * <AniToast type="success" message="Operation completed successfully" />
 * <AniToast
 *   type="error"
 *   message="An error occurred"
 *   actionLabel="Retry"
 *   onAction={() => console.log('Retry')}
 *   onClose={() => console.log('Close')}
 * />
 * ```
 */
export const AniToast = forwardRef<HTMLDivElement, AniToastProps>(
  (
    {
      type = 'success',
      message,
      actionLabel,
      onAction,
      onClose,
      showAction = actionLabel !== undefined,
      className,
      ...props
    },
    ref
  ) => {
    // Icon configurations for each type
    const iconConfig = {
      success: {
        icon: 'check-circle',
      },
      error: {
        icon: 'x-circle',
      },
      warning: {
        icon: 'warning-circle',
      },
      info: {
        icon: 'info',
      },
    };

    // Color configurations using CSS variables
    const colorConfig = {
      success: {
        bg: 'bg-[var(--toast-success-bg)]',
        border: 'border-[var(--toast-success-border)]',
        iconBg: 'bg-[var(--toast-success-icon-bg)]',
        iconColor: 'text-[var(--toast-success-icon)]',
        divider: 'bg-[var(--toast-success-border)]',
      },
      error: {
        bg: 'bg-[var(--toast-error-bg)]',
        border: 'border-[var(--toast-error-border)]',
        iconBg: 'bg-[var(--toast-error-icon-bg)]',
        iconColor: 'text-[var(--toast-error-icon)]',
        divider: 'bg-[var(--toast-error-border)]',
      },
      warning: {
        bg: 'bg-[var(--toast-warning-bg)]',
        border: 'border-[var(--toast-warning-border)]',
        iconBg: 'bg-[var(--toast-warning-icon-bg)]',
        iconColor: 'text-[var(--toast-warning-icon)]',
        divider: 'bg-[var(--toast-warning-border)]',
      },
      info: {
        bg: 'bg-[var(--toast-info-bg)]',
        border: 'border-[var(--toast-info-border)]',
        iconBg: 'bg-[var(--toast-info-icon-bg)]',
        iconColor: 'text-[var(--toast-info-icon)]',
        divider: 'bg-[var(--toast-info-border)]',
      },
    };

    const currentIcon = iconConfig[type];
    const currentColors = colorConfig[type];

    // Determine if we should show the action section
    const hasActions = showAction || onClose;

    return (
      <div
        ref={ref}
        className={cn(
          // Layout - horizontal flex container
          'inline-flex items-stretch',
          'rounded', // 4px border radius
          'overflow-hidden',
          'shadow-md',
          currentColors.bg,
          className
        )}
        role={type === 'error' ? 'alert' : 'status'}
        aria-live={type === 'error' ? 'assertive' : 'polite'}
        {...props}
      >
        {/* Icon Section - Colored left bar */}
        <div
          className={cn(
            'flex shrink-0 items-start',
            'p-4 md:p-4', // 16px padding on desktop, 8px on mobile could be: px-2 py-4 md:p-4
            currentColors.iconBg
          )}
        >
          <div
            className={cn(
              'flex items-center justify-center',
              'h-6 w-6', // 24px icon
              currentColors.iconColor
            )}
          >
            <AniIcon icon={currentIcon.icon} size="medium" weight="regular" />
          </div>
        </div>

        {/* Message Section */}
        <div
          className={cn(
            'flex flex-col md:flex-row md:items-center',
            'min-w-0 flex-1', // flex-1 to grow, min-w-0 for text overflow
            'gap-2'
          )}
        >
          {/* Message Text */}
          <div className="min-w-0 flex-1 p-4">
            <p
              className={cn(
                'font-["Inter",sans-serif]',
                'text-base', // 16px
                'font-normal', // 400
                'leading-[1.5]',
                'text-[var(--toast-text)]'
              )}
            >
              {message}
            </p>
          </div>

          {/* Action Button (mobile: below text) */}
          {showAction && actionLabel && onAction && (
            <div className="px-4 pb-4 md:flex md:items-center md:self-stretch md:px-0 md:pb-0">
              <AniButton
                variant="tertiary"
                size="medium"
                onClick={onAction}
                className="w-full md:w-auto"
              >
                {actionLabel}
              </AniButton>
            </div>
          )}
        </div>

        {/* Actions Section - Close button with optional divider */}
        {hasActions && (
          <div className="flex items-start justify-end self-stretch py-2 pr-2">
            {/* Vertical divider (rotated horizontal line) */}
            {showAction && actionLabel && (
              <div
                className={cn(
                  'hidden items-center justify-center md:flex',
                  'h-full w-[1px]',
                  'mr-2'
                )}
              >
                <div
                  className={cn('h-11 w-px', currentColors.divider, 'opacity-30')}
                  aria-hidden="true"
                />
              </div>
            )}

            {/* Close Button */}
            {onClose && (
              <AniButton
                variant="tertiary"
                size="medium"
                onClick={onClose}
                iconOnly
                iconLeft="x"
                showIconLeft
                aria-label="Close notification"
                className="shrink-0"
              />
            )}
          </div>
        )}
      </div>
    );
  }
);

AniToast.displayName = 'AniToast';
