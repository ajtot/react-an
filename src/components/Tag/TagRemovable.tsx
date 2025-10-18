import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';

/**
 * TagRemovable component props
 */
export interface TagRemovableProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Tag label text */
  label: string;
  /** Callback when remove button is clicked */
  onRemove?: () => void;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Disabled state */
  disabled?: boolean;
}

/**
 * TagRemovable component following Animalia Design System specifications
 * An interactive tag with a close/remove button
 *
 * @example
 * ```tsx
 * // Basic removable tag
 * <TagRemovable label="Label" onRemove={() => console.log('Removed')} />
 *
 * // Disabled removable tag
 * <TagRemovable label="Label" disabled onRemove={() => {}} />
 * ```
 */
export const TagRemovable = forwardRef<HTMLButtonElement, TagRemovableProps>(
  ({ label, onRemove, className, testId, disabled = false, ...props }, ref) => {
    const containerClasses = cn(
      // Layout
      'inline-flex items-center justify-center gap-[4px]',
      // Height and sizing
      'h-[24px]',
      // Spacing - left padding for label, no right padding (close button extends to edge)
      'pl-2 pr-1',
      // Typography
      'text-[14px] font-normal leading-none',
      // Visual - pill shape on left, rounded on right
      'rounded-full',
      // Border
      'border',
      // Transition
      'transition-colors',
      // Focus outline
      'focus:outline-none',
      // Colors - Normal state
      !disabled && ['bg-[#ebebf5]', 'text-[#36364a]', 'border-[#c2c2e5]'],
      // Colors - Disabled state
      disabled && ['bg-[#d0d0d7]', 'text-[#515162]', 'border-[#b4b4c0]', 'cursor-not-allowed'],
      // Custom className
      className
    );

    const dividerClasses = cn(
      'w-px h-[16px] self-center',
      !disabled ? 'bg-[#c2c2e5]' : 'bg-[#b4b4c0]'
    );

    const closeButtonAreaClasses = cn(
      // Size and shape - positioned to the right edge
      'relative flex items-center justify-center shrink-0',
      'w-[24px] h-[24px]',
      'rounded-full',
      '-mr-px', // Offset border
      // Transition
      'transition-colors',
      // Hover state (only when not disabled)
      !disabled && 'group-hover:bg-[#c2c2e5]',
      // Focus state with border
      !disabled && 'group-focus-visible:border-2 group-focus-visible:border-[#030330]'
    );

    return (
      <button
        ref={ref}
        type="button"
        className={cn(containerClasses, 'group')}
        onClick={onRemove}
        disabled={disabled}
        data-testid={testId}
        aria-label={`Remove ${label}`}
        {...props}
      >
        {/* Label */}
        <span className="flex items-center whitespace-nowrap">{label}</span>

        {/* Divider */}
        <div className={dividerClasses} aria-hidden="true" />

        {/* Close button area */}
        <div className={closeButtonAreaClasses}>
          <AniIcon
            icon="x"
            size="small"
            className={cn('transition-colors', !disabled ? 'text-[#4545a1]' : 'text-[#b4b4c0]')}
            aria-hidden="true"
          />
        </div>
      </button>
    );
  }
);

TagRemovable.displayName = 'TagRemovable';
