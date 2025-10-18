import { forwardRef, HTMLAttributes, useState } from 'react';
import { cn } from '@/utils/cn';
import { AniCheckbox } from '@/components/Checkbox';

/**
 * Listbox type variants
 */
export type ListboxType = 'option' | 'action' | 'check';

/**
 * Listbox item interface
 */
export interface ListboxItem {
  /** Unique identifier for the item */
  id: string;
  /** Display label */
  label: string;
  /** Item value */
  value: string;
  /** Whether the item is disabled */
  disabled?: boolean;
}

/**
 * AniListbox component props
 */
export interface AniListboxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Listbox type */
  type?: ListboxType;
  /** Array of items to display */
  items: ListboxItem[];
  /** Selected item(s) - single value for option/action, array for check */
  selectedValues?: string | string[];
  /** Callback when an item is selected */
  onSelect?: (value: string | string[]) => void;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * AniListbox component following Animalia Design System specifications
 * Reuses AniCheckbox component for check type
 *
 * @example
 * ```tsx
 * // Option list
 * <AniListbox
 *   type="option"
 *   items={[
 *     { id: '1', label: 'Option 1', value: '1' },
 *     { id: '2', label: 'Option 2', value: '2' }
 *   ]}
 *   onSelect={(value) => console.log(value)}
 * />
 *
 * // Action list
 * <AniListbox
 *   type="action"
 *   items={[...]}
 *   onSelect={(value) => console.log(value)}
 * />
 *
 * // Check list (multi-select)
 * <AniListbox
 *   type="check"
 *   items={[...]}
 *   selectedValues={['1', '2']}
 *   onSelect={(values) => console.log(values)}
 * />
 * ```
 */
export const AniListbox = forwardRef<HTMLDivElement, AniListboxProps>(
  (
    {
      type = 'option',
      items,
      selectedValues = type === 'check' ? [] : '',
      onSelect,
      className,
      testId,
      ...props
    },
    ref
  ) => {
    // For check type, maintain internal state for checked items
    const [checkedItems, setCheckedItems] = useState<string[]>(
      Array.isArray(selectedValues) ? selectedValues : []
    );

    // Handle item click for option/action types
    const handleItemClick = (value: string) => {
      if (type === 'option' || type === 'action') {
        onSelect?.(value);
      }
    };

    // Handle checkbox change for check type
    const handleCheckChange = (value: string, checked: boolean) => {
      let newCheckedItems: string[];

      if (checked) {
        newCheckedItems = [...checkedItems, value];
      } else {
        newCheckedItems = checkedItems.filter((item) => item !== value);
      }

      setCheckedItems(newCheckedItems);
      onSelect?.(newCheckedItems);
    };

    // Base listbox classes
    const listboxClasses = cn(
      'bg-[var(--listbox-bg)] border border-[var(--listbox-border)] rounded',
      'flex flex-col',
      'w-fit min-w-[200px]',
      className
    );

    // Item classes based on type
    const getItemClasses = (itemType: ListboxType, isDisabled: boolean, isSelected: boolean) => {
      return cn(
        'flex items-center min-h-[44px] px-4',
        'box-border w-full',
        'transition-colors duration-200',
        // Type-specific styles
        itemType === 'option' && [
          'text-base leading-[1.5]',
          'text-[var(--listbox-item-option-text)]',
          // Selected state
          isSelected ? [
            'font-bold',
            'bg-[var(--listbox-item-option-bg-selected)]',
            !isDisabled && 'hover:bg-[var(--listbox-item-option-bg-hover)]',
          ] : [
            'font-normal',
            !isDisabled && 'hover:bg-[var(--listbox-item-option-bg-hover)]',
          ],
          // Interactive states
          !isDisabled && [
            'cursor-pointer',
            'focus:outline focus:outline-2 focus:outline-[var(--listbox-item-option-outline-focus)]',
          ],
          isDisabled && 'text-[var(--listbox-item-option-text-disabled)]',
        ],
        itemType === 'action' && [
          'text-base font-bold leading-[1.5]',
          'text-[var(--listbox-item-action-text)]',
          'gap-2.5 rounded',
          // Interactive states for action items
          !isDisabled && [
            'cursor-pointer',
            'hover:bg-[var(--listbox-item-action-bg-hover)] hover:text-[var(--listbox-item-action-text-hover)]',
            'active:bg-[var(--listbox-item-action-bg-pressed)] active:text-[var(--listbox-item-action-text-pressed)]',
            'focus:outline focus:outline-2 focus:outline-[var(--listbox-item-action-outline-focus)]',
          ],
          isDisabled && 'text-[var(--listbox-item-action-text-disabled)]',
        ],
        itemType === 'check' && [
          'gap-2',
        ],
        // Disabled state
        isDisabled && 'opacity-50 cursor-not-allowed'
      );
    };

    return (
      <div ref={ref} className={listboxClasses} data-testid={testId} role="listbox" {...props}>
        {items.map((item) => {
          const isDisabled = item.disabled || false;

          // Render check type with checkbox
          if (type === 'check') {
            const isChecked = checkedItems.includes(item.value);

            return (
              <div key={item.id} className={getItemClasses(type, isDisabled)}>
                <AniCheckbox
                  label={item.label}
                  checked={isChecked}
                  disabled={isDisabled}
                  onChange={(e) => handleCheckChange(item.value, e.target.checked)}
                />
              </div>
            );
          }

          // Render option or action type
          return (
            <button
              key={item.id}
              type="button"
              className={getItemClasses(type, isDisabled)}
              onClick={() => !isDisabled && handleItemClick(item.value)}
              disabled={isDisabled}
              role="option"
              aria-selected={selectedValues === item.value}
            >
              <div className="flex-1 flex flex-col justify-center leading-[0] min-h-[1px] min-w-[1px]">
                <p className="leading-[1.5]">{item.label}</p>
              </div>
            </button>
          );
        })}
      </div>
    );
  }
);

AniListbox.displayName = 'AniListbox';
