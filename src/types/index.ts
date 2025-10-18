import { ReactNode } from 'react';

/**
 * Base props that all components should extend
 */
export interface BaseComponentProps {
  /** Additional CSS class names */
  className?: string;
  /** Child elements */
  children?: ReactNode;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Size variants for components
 */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Color variants for components
 */
export type ColorVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

/**
 * Button variant types (legacy - use Button component types instead)
 */
export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';

/**
 * Badge variant types
 */
export type BadgeVariant = 'solid' | 'outline' | 'subtle';

/**
 * Status types for components
 */
export type Status = 'success' | 'warning' | 'danger' | 'info';

/**
 * AniIcon size variants
 */
export type AniIconSize = 'small' | 'medium' | 'large';

/**
 * AniIcon weight variants
 */
export type AniIconWeight = 'regular' | 'fill';

/**
 * Select size variants
 */
export type SelectSize = 'medium';

/**
 * Select state variants
 */
export type SelectState = 'normal' | 'hover' | 'focus' | 'disabled' | 'error';

/**
 * Calendar day cell state variants
 */
export type CalendarDayState = 'normal' | 'today' | 'nextMonth' | 'hover' | 'selected' | 'focus' | 'disabled' | 'interval';

/**
 * Label type variants
 */
export type LabelType = 'basic' | 'field';

/**
 * Label state variants
 */
export type LabelState = 'normal' | 'disabled';

/**
 * Listbox type variants
 */
export type ListboxType = 'option' | 'action' | 'check';

/**
 * Tag variant types
 */
export type TagVariant = 'default' | 'success' | 'danger' | 'warning' | 'info';
