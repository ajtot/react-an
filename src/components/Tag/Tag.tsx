import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { TagVariant } from '@/types';
import { AniIcon } from '@/components/AniIcon';

/**
 * Tag component props
 */
export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Tag color variant */
  variant?: TagVariant;
  /** Icon name from Animalia icon library (displayed on the left) */
  icon?: string;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Tag label text */
  children: React.ReactNode;
}

/**
 * Tag component following Animalia Design System specifications
 * Used for labels, categories, status indicators, and metadata
 *
 * @example
 * ```tsx
 * // Default tag
 * <Tag>Label</Tag>
 *
 * // Success tag with icon
 * <Tag variant="success" icon="check-circle">Success</Tag>
 *
 * // Danger tag
 * <Tag variant="danger" icon="x-circle">Error</Tag>
 *
 * // Warning tag
 * <Tag variant="warning" icon="alert-triangle">Warning</Tag>
 *
 * // Info tag
 * <Tag variant="info" icon="info-circle">Info</Tag>
 * ```
 */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ variant = 'default', icon, className, testId, children, ...props }, ref) => {
    // Variant-based styling
    const variantClasses = {
      default: {
        bg: 'bg-neutral-light-10',
        text: 'text-neutral-dark-90',
        icon: 'text-neutral-dark-70',
      },
      success: {
        bg: 'bg-feedback-positive-lightest',
        text: 'text-feedback-positive-darkest',
        icon: 'text-feedback-positive-dark',
      },
      danger: {
        bg: 'bg-feedback-negative-lightest',
        text: 'text-feedback-negative-darkest',
        icon: 'text-feedback-negative-dark',
      },
      warning: {
        bg: 'bg-feedback-warning-lightest',
        text: 'text-feedback-warning-darkest',
        icon: 'text-feedback-warning-dark',
      },
      info: {
        bg: 'bg-feedback-info-lightest',
        text: 'text-feedback-info-darkest',
        icon: 'text-feedback-info-dark',
      },
    };

    const colors = variantClasses[variant];

    const tagClasses = cn(
      // Layout
      'inline-flex items-center gap-1',
      // Height
      'h-[24px]',
      // Spacing
      'px-2 py-1',
      // Typography
      'text-sm font-medium leading-none',
      // Visual
      'rounded-full',
      // Colors
      colors.bg,
      colors.text,
      // Custom className
      className
    );

    return (
      <span ref={ref} className={tagClasses} data-testid={testId} {...props}>
        {icon && <AniIcon icon={icon} size="small" className={colors.icon} />}
        <span>{children}</span>
      </span>
    );
  }
);

Tag.displayName = 'Tag';
