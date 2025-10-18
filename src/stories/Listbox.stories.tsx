import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AniListbox } from '@/components/Listbox';

/**
 * AniListbox is a list component following the Animalia Design System.
 * It provides three types of lists: option (simple selection), action (clickable actions), and check (multi-select with checkboxes).
 *
 * ## Features
 * - Three types: option, action, and check
 * - Reuses AniCheckbox component for check type
 * - Hover states with background color change
 * - Single and multi-selection support
 * - CSS variable-based theming
 * - ARIA-compliant accessibility
 *
 * ## Component Reuse
 * - **AniCheckbox**: Used in check type for multi-select functionality
 */
const meta = {
  title: 'Components/Ani Listbox',
  component: AniListbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['option', 'action', 'check'],
      description: 'Listbox type',
    },
  },
} satisfies Meta<typeof AniListbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data
const sampleItems = [
  { id: '1', label: 'Option 1', value: '1' },
  { id: '2', label: 'Option 2', value: '2' },
  { id: '3', label: 'Option 3', value: '3' },
  { id: '4', label: 'Option 4', value: '4' },
  { id: '5', label: 'Option 5', value: '5' },
  { id: '6', label: 'Option 6', value: '6' },
];

const actionItems = [
  { id: '1', label: 'Action 1', value: 'action1' },
  { id: '2', label: 'Action 2', value: 'action2' },
  { id: '3', label: 'Action 3', value: 'action3' },
  { id: '4', label: 'Action 4', value: 'action4' },
  { id: '5', label: 'Action 5', value: 'action5' },
  { id: '6', label: 'Action 6', value: 'action6' },
];

/**
 * Option type - simple selection list
 */
export const OptionType: Story = {
  args: {
    type: 'option',
    items: sampleItems,
  },
};

/**
 * Action type - blue action links
 */
export const ActionType: Story = {
  args: {
    type: 'action',
    items: actionItems,
  },
};

/**
 * Check type - multi-select with checkboxes
 */
export const CheckType: Story = {
  args: {
    type: 'check',
    items: sampleItems,
  },
};

/**
 * Interactive option list with selection feedback
 */
export const InteractiveOption: Story = {
  render: () => {
    const [selected, setSelected] = useState<string>('');

    return (
      <div className="flex flex-col gap-4">
        <AniListbox
          type="option"
          items={sampleItems}
          selectedValues={selected}
          onSelect={(value) => setSelected(value as string)}
        />
        <div className="text-sm text-gray-600">
          {selected ? (
            <>
              Selected: <strong>{selected}</strong>
            </>
          ) : (
            <em>No selection</em>
          )}
        </div>
      </div>
    );
  },
};

/**
 * Interactive action list with selection feedback
 */
export const InteractiveAction: Story = {
  render: () => {
    const [selected, setSelected] = useState<string>('');

    return (
      <div className="flex flex-col gap-4">
        <AniListbox
          type="action"
          items={actionItems}
          selectedValues={selected}
          onSelect={(value) => setSelected(value as string)}
        />
        <div className="text-sm text-gray-600">
          {selected ? (
            <>
              Clicked: <strong>{selected}</strong>
            </>
          ) : (
            <em>No action clicked</em>
          )}
        </div>
      </div>
    );
  },
};

/**
 * Interactive check list with multi-selection feedback
 */
export const InteractiveCheck: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);

    return (
      <div className="flex flex-col gap-4">
        <AniListbox
          type="check"
          items={sampleItems}
          selectedValues={selected}
          onSelect={(values) => setSelected(values as string[])}
        />
        <div className="text-sm text-gray-600">
          {selected.length > 0 ? (
            <>
              Selected ({selected.length}): <strong>{selected.join(', ')}</strong>
            </>
          ) : (
            <em>No items selected</em>
          )}
        </div>
      </div>
    );
  },
};

/**
 * All three types displayed side by side
 */
export const AllTypes: Story = {
  render: () => (
    <div className="flex gap-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">Option Type</h3>
        <AniListbox type="option" items={sampleItems} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">Action Type</h3>
        <AniListbox type="action" items={actionItems} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">Check Type</h3>
        <AniListbox type="check" items={sampleItems} />
      </div>
    </div>
  ),
};

/**
 * With disabled items
 */
export const WithDisabledItems: Story = {
  render: () => {
    const itemsWithDisabled = [
      { id: '1', label: 'Option 1', value: '1' },
      { id: '2', label: 'Option 2 (disabled)', value: '2', disabled: true },
      { id: '3', label: 'Option 3', value: '3' },
      { id: '4', label: 'Option 4 (disabled)', value: '4', disabled: true },
      { id: '5', label: 'Option 5', value: '5' },
    ];

    return (
      <div className="flex gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Option with Disabled</h3>
          <AniListbox type="option" items={itemsWithDisabled} />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Check with Disabled</h3>
          <AniListbox type="check" items={itemsWithDisabled} />
        </div>
      </div>
    );
  },
};

/**
 * With pre-selected items
 */
export const WithPreselectedItems: Story = {
  render: () => {
    const [checkedItems, setCheckedItems] = useState<string[]>(['1', '3', '5']);

    return (
      <div className="flex flex-col gap-4">
        <AniListbox
          type="check"
          items={sampleItems}
          selectedValues={checkedItems}
          onSelect={(values) => setCheckedItems(values as string[])}
        />
        <div className="text-sm text-gray-600">Pre-selected items: 1, 3, 5</div>
      </div>
    );
  },
};

/**
 * Different list sizes
 */
export const DifferentSizes: Story = {
  render: () => {
    const shortList = sampleItems.slice(0, 3);
    const longList = [
      ...sampleItems,
      { id: '7', label: 'Option 7', value: '7' },
      { id: '8', label: 'Option 8', value: '8' },
      { id: '9', label: 'Option 9', value: '9' },
      { id: '10', label: 'Option 10', value: '10' },
    ];

    return (
      <div className="flex gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Short List (3 items)</h3>
          <AniListbox type="option" items={shortList} />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Standard List (6 items)</h3>
          <AniListbox type="option" items={sampleItems} />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Long List (10 items)</h3>
          <AniListbox type="option" items={longList} />
        </div>
      </div>
    );
  },
};

/**
 * Real-world example: Settings menu
 */
export const SettingsMenu: Story = {
  render: () => {
    const [lastAction, setLastAction] = useState<string>('');

    const settingsActions = [
      { id: '1', label: 'Edit Profile', value: 'edit-profile' },
      { id: '2', label: 'Change Password', value: 'change-password' },
      { id: '3', label: 'Notifications', value: 'notifications' },
      { id: '4', label: 'Privacy Settings', value: 'privacy' },
      { id: '5', label: 'Help & Support', value: 'help' },
      { id: '6', label: 'Sign Out', value: 'signout' },
    ];

    return (
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Settings</h3>
        <AniListbox
          type="action"
          items={settingsActions}
          onSelect={(value) => {
            setLastAction(value as string);
            console.log('Action clicked:', value);
          }}
        />
        {lastAction && (
          <div className="text-sm text-gray-600">
            Last action: <strong>{lastAction}</strong>
          </div>
        )}
      </div>
    );
  },
};

/**
 * Real-world example: Filter selection
 */
export const FilterSelection: Story = {
  render: () => {
    const [filters, setFilters] = useState<string[]>(['active']);

    const filterOptions = [
      { id: '1', label: 'Active', value: 'active' },
      { id: '2', label: 'Pending', value: 'pending' },
      { id: '3', label: 'Completed', value: 'completed' },
      { id: '4', label: 'Archived', value: 'archived' },
      { id: '5', label: 'Deleted', value: 'deleted' },
    ];

    return (
      <div className="flex w-80 flex-col gap-4">
        <div>
          <h3 className="mb-1 text-lg font-semibold">Filter Tasks</h3>
          <p className="text-sm text-gray-600">Select one or more status filters</p>
        </div>
        <AniListbox
          type="check"
          items={filterOptions}
          selectedValues={filters}
          onSelect={(values) => setFilters(values as string[])}
        />
        <div className="rounded bg-gray-50 p-3 text-sm">
          <strong>Active filters:</strong>
          {filters.length > 0 ? (
            <ul className="mt-2 list-inside list-disc">
              {filters.map((filter) => (
                <li key={filter}>{filter}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 italic text-gray-500">No filters selected</p>
          )}
        </div>
      </div>
    );
  },
};
