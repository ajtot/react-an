import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { AniIconSize, AniIconWeight } from '@/types';

/**
 * AniIcon component props
 */
export interface AniIconProps {
  /** Icon name from Animalia icon library (e.g., 'cotton', 'acorn', 'airplane') */
  icon: string;
  /** Size of the icon */
  size?: AniIconSize;
  /** Additional CSS class names */
  className?: string;
  /** Icon weight/style - 'regular' or 'fill' */
  weight?: AniIconWeight;
}

/**
 * AniIcon component with three sizes (small, medium, large)
 * Based on Animalia Design System
 *
 * @example
 * ```tsx
 * <AniIcon icon="cotton" size="medium" />
 * <AniIcon icon="acorn" size="large" className="text-primary-600" />
 * <AniIcon icon="heart" weight="fill" size="small" />
 * ```
 */
export const AniIcon = forwardRef<HTMLElement, AniIconProps>(
  ({ icon, size = 'medium', className, weight = 'regular', ...props }, ref) => {
    // Size classes for icon font (using text size)
    const iconFontSizeStyles = {
      small: 'text-base', // 16px
      medium: 'text-2xl', // 24px
      large: 'text-4xl', // 32px
    };

    // Render icon font
    const baseClass = weight === 'fill' ? 'an-fill' : 'an';
    const iconClass = `an-${icon}`;
    return (
      <i
        ref={ref}
        className={cn(baseClass, iconClass, iconFontSizeStyles[size], className)}
        aria-hidden="true"
        {...props}
      />
    );
  }
);

AniIcon.displayName = 'AniIcon';
