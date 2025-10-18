import clsx, { ClassValue } from 'clsx';

/**
 * Utility function to merge class names with clsx
 * Combines multiple class names and handles conditional classes
 *
 * @param inputs - Class names to merge
 * @returns Merged class name string
 *
 * @example
 * cn('base-class', isActive && 'active-class', 'another-class')
 * // Returns: 'base-class active-class another-class' (if isActive is true)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
