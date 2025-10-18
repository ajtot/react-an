import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { AniIcon } from '@/components/AniIcon';
import { AniIconWeight } from '@/types';

/**
 * Button size variants based on Animalia Design System
 */
export type ButtonSize = 'medium' | 'large';

/**
 * Button state variants
 */
export type ButtonState = 'normal' | 'hover' | 'focus' | 'pressed' | 'disabled';

/**
 * Button variant types
 */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

/**
 * AniButton component props
 */
export interface AniButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button size */
  size?: ButtonSize;
  /** Button state */
  state?: ButtonState;
  /** Button variant */
  variant?: ButtonVariant;
  /** Button text content */
  children?: React.ReactNode;
  /** Icon name for left position (AniIcon) */
  iconLeft?: string;
  /** Icon name for right position (AniIcon) */
  iconRight?: string;
  /** Icon weight/style - 'regular' or 'fill' */
  iconWeight?: AniIconWeight;
  /** Show left icon */
  showIconLeft?: boolean;
  /** Show right icon */
  showIconRight?: boolean;
  /** Danger mode - changes color scheme to red for destructive actions */
  danger?: boolean;
  /** Icon-only mode - renders a square button with only an icon (no text) */
  iconOnly?: boolean;
  /** Additional CSS class names */
  className?: string;
}

/**
 * AniButton component following Animalia Design System specifications
 * with Shadcn/ui patterns and AniIcon integration
 *
 * @example
 * ```tsx
 * <AniButton variant="primary" size="medium">
 *   Primary Button
 * </AniButton>
 * <AniButton variant="secondary" iconLeft="cotton" showIconLeft>
 *   Add Item
 * </AniButton>
 * <AniButton variant="primary" danger size="large" iconRight="heart" showIconRight>
 *   Delete
 * </AniButton>
 * ```
 */
export const AniButton = forwardRef<HTMLButtonElement, AniButtonProps>(
  (
    {
      size = 'medium',
      state = 'normal',
      variant = 'primary',
      children,
      iconLeft,
      iconRight,
      iconWeight = 'regular',
      showIconLeft = false,
      showIconRight = false,
      danger = false,
      iconOnly = false,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    // Determine if button is disabled
    const isDisabled = disabled || state === 'disabled';

    // Size configurations
    const sizeConfig = {
      medium: {
        height: 'h-11', // 44px
        width: iconOnly ? 'w-11' : '', // 44px for icon-only
        padding: iconOnly ? 'p-0' : 'px-4', // No padding for icon-only, 16px for regular
        textSize: 'text-base', // 16px
        iconSize: 'medium' as const,
        gap: 'gap-2', // 8px
      },
      large: {
        height: 'h-14', // 56px
        width: iconOnly ? 'w-14' : '', // 56px for icon-only
        padding: iconOnly ? 'p-0' : 'px-6', // No padding for icon-only, 24px for regular
        textSize: 'text-base', // 16px
        iconSize: 'medium' as const,
        gap: 'gap-2', // 8px
      },
    };

    // Color configurations based on Animalia Design System using CSS variables
    // Split into base styles (for forced states) and interactive styles (for real interactions)
    const colorConfig = {
      primary: {
        normal: {
          base: danger
            ? 'bg-[var(--btn-danger-bg)] text-[var(--btn-danger-text)]'
            : 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]',
          interactive: danger
            ? 'hover:bg-[var(--btn-danger-bg-hover)] active:bg-[var(--btn-danger-bg-pressed)] focus:ring-4 focus:ring-[var(--btn-focus-ring)] focus:ring-offset-2'
            : 'hover:bg-[var(--btn-primary-bg-hover)] active:bg-[var(--btn-primary-bg-pressed)] focus:ring-4 focus:ring-[var(--btn-focus-ring)] focus:ring-offset-2',
        },
        hover: {
          base: danger
            ? 'bg-[var(--btn-danger-bg-hover)] text-[var(--btn-danger-text)]'
            : 'bg-[var(--btn-primary-bg-hover)] text-[var(--btn-primary-text)]',
          interactive: '',
        },
        focus: {
          base: danger
            ? 'bg-[var(--btn-danger-bg)] text-[var(--btn-danger-text)] ring-4 ring-[var(--btn-focus-ring)] ring-offset-2'
            : 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] ring-4 ring-[var(--btn-focus-ring)] ring-offset-2',
          interactive: '',
        },
        pressed: {
          base: danger
            ? 'bg-[var(--btn-danger-bg-pressed)] text-[var(--btn-danger-text)]'
            : 'bg-[var(--btn-primary-bg-pressed)] text-[var(--btn-primary-text)]',
          interactive: '',
        },
        disabled: {
          base: 'bg-[var(--btn-disabled-bg)] text-[var(--btn-disabled-text)] cursor-not-allowed',
          interactive: '',
        },
      },
      secondary: {
        normal: {
          base: danger
            ? 'bg-transparent text-[var(--btn-secondary-danger-text)] border-2 border-[var(--btn-secondary-danger-border)]'
            : 'bg-transparent text-[var(--btn-secondary-text)] border-2 border-[var(--btn-secondary-border)]',
          interactive: danger
            ? 'hover:bg-[var(--btn-secondary-danger-bg-hover)] hover:text-[var(--btn-secondary-danger-text-hover)] hover:border-[var(--btn-secondary-danger-border-hover)] active:bg-[var(--btn-secondary-danger-bg-pressed)] active:text-[var(--btn-secondary-danger-text-pressed)] active:border-[var(--btn-secondary-danger-border-pressed)] focus:ring-4 focus:ring-[var(--btn-focus-ring)] focus:ring-offset-2'
            : 'hover:bg-[var(--btn-secondary-bg-hover)] hover:text-[var(--btn-secondary-text-hover)] hover:border-[var(--btn-secondary-border-hover)] active:bg-[var(--btn-secondary-bg-pressed)] active:text-[var(--btn-secondary-text-pressed)] active:border-[var(--btn-secondary-border-pressed)] focus:ring-4 focus:ring-[var(--btn-focus-ring)] focus:ring-offset-2',
        },
        hover: {
          base: danger
            ? 'bg-[var(--btn-secondary-danger-bg-hover)] text-[var(--btn-secondary-danger-text-hover)] border-2 border-[var(--btn-secondary-danger-border-hover)]'
            : 'bg-[var(--btn-secondary-bg-hover)] text-[var(--btn-secondary-text-hover)] border-2 border-[var(--btn-secondary-border-hover)]',
          interactive: '',
        },
        focus: {
          base: danger
            ? 'bg-transparent text-[var(--btn-secondary-danger-text)] border-2 border-[var(--btn-secondary-danger-border)] ring-4 ring-[var(--btn-focus-ring)] ring-offset-2'
            : 'bg-transparent text-[var(--btn-secondary-text)] border-2 border-[var(--btn-secondary-border)] ring-4 ring-[var(--btn-focus-ring)] ring-offset-2',
          interactive: '',
        },
        pressed: {
          base: danger
            ? 'bg-[var(--btn-secondary-danger-bg-pressed)] text-[var(--btn-secondary-danger-text-pressed)] border-2 border-[var(--btn-secondary-danger-border-pressed)]'
            : 'bg-[var(--btn-secondary-bg-pressed)] text-[var(--btn-secondary-text-pressed)] border-2 border-[var(--btn-secondary-border-pressed)]',
          interactive: '',
        },
        disabled: {
          base: 'bg-transparent text-[var(--btn-disabled-text-secondary)] border-0 cursor-not-allowed',
          interactive: '',
        },
      },
      tertiary: {
        normal: {
          base: 'bg-transparent text-[var(--btn-tertiary-text)]',
          interactive:
            'hover:bg-[var(--btn-tertiary-bg-hover)] hover:text-[var(--btn-tertiary-text-hover)] active:bg-[var(--btn-tertiary-bg-pressed)] active:text-[var(--btn-tertiary-text-pressed)] focus:ring-4 focus:ring-[var(--btn-focus-ring)] focus:ring-offset-2',
        },
        hover: {
          base: 'bg-[var(--btn-tertiary-bg-hover)] text-[var(--btn-tertiary-text-hover)]',
          interactive: '',
        },
        focus: {
          base: 'bg-transparent text-[var(--btn-tertiary-text)] ring-4 ring-[var(--btn-focus-ring)] ring-offset-2',
          interactive: '',
        },
        pressed: {
          base: 'bg-[var(--btn-tertiary-bg-pressed)] text-[var(--btn-tertiary-text-pressed)] ring-4 ring-[var(--btn-focus-ring)] ring-offset-2',
          interactive: '',
        },
        disabled: {
          base: 'bg-transparent text-[var(--btn-disabled-text-secondary)] cursor-not-allowed',
          interactive: '',
        },
      },
    };

    // Get current size config
    const currentSize = sizeConfig[size];

    // Get current color config based on state
    // Returns both base styles and interactive pseudo-classes
    const getColorClasses = () => {
      if (isDisabled) {
        const config = colorConfig[variant].disabled;
        return `${config.base} ${config.interactive}`;
      }

      const stateConfig = colorConfig[variant][state];
      return `${stateConfig.base} ${stateConfig.interactive}`;
    };

    // Base button classes
    const baseClasses = cn(
      // Layout
      'inline-flex items-center justify-center',
      'font-bold font-["Inter_Variable:Bold",sans-serif]',
      'rounded-md', // 4px border radius
      'transition-all duration-200',
      'focus:outline-none',
      'disabled:pointer-events-none',

      // Size
      currentSize.height,
      currentSize.width,
      currentSize.padding,
      currentSize.textSize,
      iconOnly ? '' : currentSize.gap,

      // Colors
      getColorClasses(),

      className
    );

    return (
      <button ref={ref} className={baseClasses} disabled={isDisabled} {...props}>
        {/* Icon-only mode: render single centered icon */}
        {iconOnly && iconLeft && (
          <AniIcon
            icon={iconLeft}
            size={currentSize.iconSize}
            weight={iconWeight}
            className="shrink-0"
            aria-hidden="true"
          />
        )}

        {/* Regular mode: left icon, text, right icon */}
        {!iconOnly && (
          <>
            {/* Left Icon */}
            {showIconLeft && iconLeft && (
              <AniIcon
                icon={iconLeft}
                size={currentSize.iconSize}
                weight={iconWeight}
                className="shrink-0"
                aria-hidden="true"
              />
            )}

            {/* Button Text */}
            {children && <span className="whitespace-nowrap leading-none">{children}</span>}

            {/* Right Icon */}
            {showIconRight && iconRight && (
              <AniIcon
                icon={iconRight}
                size={currentSize.iconSize}
                weight={iconWeight}
                className="shrink-0"
                aria-hidden="true"
              />
            )}
          </>
        )}
      </button>
    );
  }
);

AniButton.displayName = 'AniButton';
