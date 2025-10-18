import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';
import { AniButton } from '@/components/Button';

/**
 * AniToastInline type variants based on Animalia Design System
 */
export type AniToastInlineType = 'success' | 'error' | 'warning' | 'info';

/**
 * AniToastInline component props
 */
export interface AniToastInlineProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
  /** Toast type - determines color scheme and icon */
  type?: AniToastInlineType;
  /** Title/main message text */
  title: string;
  /** Optional support/secondary message text */
  supportText?: string;
  /** Show support text (default: true if supportText provided) */
  showSupportText?: boolean;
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
 * AniToastInline (Inline Banner) component following Animalia Design System specifications
 *
 * An inline banner notification component for displaying success, error, warning, and info messages.
 * Features a 4px left border, circular icon, title + support text, and optional action buttons.
 * Suitable for page-level notifications and feedback.
 *
 * @example
 * ```tsx
 * <AniToastInline type="success" title="Operation completed" supportText="Your changes have been saved" />
 * <AniToastInline
 *   type="error"
 *   title="Error occurred"
 *   supportText="Please try again"
 *   actionLabel="Retry"
 *   onAction={() => console.log('Retry')}
 *   onClose={() => console.log('Close')}
 * />
 * ```
 */
export const AniToastInline = forwardRef<HTMLDivElement, AniToastInlineProps>(
  (
    {
      type = 'error',
      title,
      supportText,
      showSupportText = supportText !== undefined,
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
        icon: 'check',
      },
      error: {
        icon: 'x',
      },
      warning: {
        icon: 'exclamation-mark',
      },
      info: {
        icon: 'info',
      },
    };

    // Color configurations using CSS variables
    const colorConfig = {
      success: {
        bg: 'bg-[var(--toast-success-bg)]',
        border: 'bg-[var(--toast-success-icon-bg)]', // Left 4px border uses main icon bg color
        iconBg: 'bg-[var(--toast-inline-success-icon-bg)]', // Darker shade for circular icon
        iconColor: 'text-white',
        divider: 'bg-[var(--toast-success-border)]',
      },
      error: {
        bg: 'bg-[var(--toast-error-bg)]',
        border: 'bg-[var(--toast-error-icon-bg)]',
        iconBg: 'bg-[var(--toast-inline-error-icon-bg)]',
        iconColor: 'text-white',
        divider: 'bg-[var(--toast-error-border)]',
      },
      warning: {
        bg: 'bg-[var(--toast-warning-bg)]',
        border: 'bg-[var(--toast-warning-icon-bg)]',
        iconBg: 'bg-[var(--toast-inline-warning-icon-bg)]',
        iconColor: 'text-[#473400]', // Dark warning icon color from Figma
        divider: 'bg-[var(--toast-warning-border)]',
      },
      info: {
        bg: 'bg-[var(--toast-info-bg)]',
        border: 'bg-[var(--toast-info-icon-bg)]',
        iconBg: 'bg-[var(--toast-inline-info-icon-bg)]',
        iconColor: 'text-white',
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
          'w-full',
          'rounded', // 4px border radius
          'overflow-hidden',
          'shadow-sm',
          currentColors.bg,
          className
        )}
        role={type === 'error' ? 'alert' : 'status'}
        aria-live={type === 'error' ? 'assertive' : 'polite'}
        {...props}
      >
        {/* Left Border Decoration - 4px colored stripe */}
        <div
          className={cn(
            'w-1', // 4px
            'shrink-0',
            'rounded-bl rounded-tl',
            currentColors.border
          )}
          aria-hidden="true"
        />

        {/* Icon Section - 56px width with circular icon */}
        <div className="flex w-14 shrink-0 items-start p-4">
          <div
            className={cn(
              'flex items-center justify-center',
              'h-6 w-6', // 24px
              'rounded-full',
              currentColors.iconBg,
              currentColors.iconColor
            )}
          >
            <AniIcon icon={currentIcon.icon} size="small" weight="regular" />
          </div>
        </div>

        {/* Content Section - Title and Support Text */}
        <div className="flex min-w-0 flex-1 items-center p-4">
          <div className="flex w-full flex-col leading-[1.5]">
            {/* Title */}
            <p
              className={cn(
                'font-["Inter",sans-serif]',
                'text-base', // 16px
                'font-bold', // 700
                'text-[var(--toast-inline-title)]'
              )}
            >
              {title}
            </p>

            {/* Support Text */}
            {showSupportText && supportText && (
              <p
                className={cn(
                  'font-["Inter",sans-serif]',
                  'text-base', // 16px
                  'font-normal', // 400
                  'text-[var(--toast-inline-support)]'
                )}
              >
                {supportText}
              </p>
            )}
          </div>
        </div>

        {/* Actions Section - Action button and close button with divider */}
        {hasActions && (
          <div className="flex items-start justify-end self-stretch py-2 pr-2">
            {/* Action Button */}
            {showAction && actionLabel && onAction && (
              <AniButton variant="tertiary" size="medium" onClick={onAction} className="shrink-0">
                {actionLabel}
              </AniButton>
            )}

            {/* Vertical divider */}
            {showAction && actionLabel && onClose && (
              <div className="mx-2 flex h-full items-center justify-center" aria-hidden="true">
                <div className={cn('h-16 w-px', currentColors.divider, 'opacity-30')} />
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

AniToastInline.displayName = 'AniToastInline';
