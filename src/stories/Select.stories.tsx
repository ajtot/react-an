import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AniSelect } from '@/components/Select';

/**
 * AniSelect is a dropdown component following the Animalia Design System.
 * It supports different states (normal, hover, focus, error, disabled) and provides
 * accessible form control functionality.
 *
 * ## Features
 * - Multiple states: normal, hover, focus, error, disabled
 * - Placeholder support
 * - Custom options
 * - CSS variable-based theming
 * - Keyboard navigation support
 * - ARIA-compliant
 */
const meta = {
  title: 'Components/Ani Select',
  component: AniSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['medium'],
      description: 'Select size',
    },
    state: {
      control: 'select',
      options: ['normal', 'hover', 'focus', 'disabled', 'error'],
      description: 'Select state (for Storybook demos)',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    error: {
      control: 'boolean',
      description: 'Error state',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
} satisfies Meta<typeof AniSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample options for stories
const sampleOptions = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
  { value: '4', label: 'Option 4' },
];

/**
 * Default select component with placeholder
 */
export const Default: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    state: 'normal',
    size: 'medium',
  },
};

/**
 * Select with a value already selected
 */
export const WithValue: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    value: '2',
    state: 'normal',
    size: 'medium',
  },
};

/**
 * Hover state - shows how the select looks when hovered
 */
export const Hover: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    state: 'hover',
    size: 'medium',
  },
};

/**
 * Hover state with selected value
 */
export const HoverWithValue: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    value: '2',
    state: 'hover',
    size: 'medium',
  },
};

/**
 * Focus state - shows the focus ring
 */
export const Focus: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    state: 'focus',
    size: 'medium',
  },
};

/**
 * Focus state with selected value
 */
export const FocusWithValue: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    value: '2',
    state: 'focus',
    size: 'medium',
  },
};

/**
 * Error state - red border indicating validation error
 */
export const Error: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    state: 'error',
    size: 'medium',
  },
};

/**
 * Error state with selected value
 */
export const ErrorWithValue: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    value: '2',
    state: 'error',
    size: 'medium',
  },
};

/**
 * Disabled state with placeholder
 */
export const Disabled: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    state: 'disabled',
    size: 'medium',
  },
};

/**
 * Disabled state with selected value
 */
export const DisabledWithValue: Story = {
  args: {
    placeholder: 'Choose an option',
    options: sampleOptions,
    value: '2',
    state: 'disabled',
    size: 'medium',
  },
};

/**
 * All states displayed together - without selected value
 */
export const AllStatesEmpty: Story = {
  render: () => (
    <div className="flex w-[356px] flex-col gap-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Normal (Empty)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} state="normal" />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Hover (Empty)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} state="hover" />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Focus (Empty)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} state="focus" />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Disabled (Empty)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} state="disabled" />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Error (Empty)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} state="error" />
      </div>
    </div>
  ),
};

/**
 * All states displayed together - with selected value
 */
export const AllStatesSelected: Story = {
  render: () => (
    <div className="flex w-[356px] flex-col gap-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Normal (Selected)</h3>
        <AniSelect
          placeholder="Choose an option"
          options={sampleOptions}
          value="2"
          state="normal"
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Hover (Selected)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} value="2" state="hover" />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Focus (Selected)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} value="2" state="focus" />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Disabled (Selected)</h3>
        <AniSelect
          placeholder="Choose an option"
          options={sampleOptions}
          value="2"
          state="disabled"
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Error (Selected)</h3>
        <AniSelect placeholder="Choose an option" options={sampleOptions} value="2" state="error" />
      </div>
    </div>
  ),
};

/**
 * Interactive example showing all states side by side
 */
export const Comparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Empty States</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="mb-2 text-sm text-gray-600">Normal</p>
            <AniSelect placeholder="Choose an option" options={sampleOptions} state="normal" />
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Hover</p>
            <AniSelect placeholder="Choose an option" options={sampleOptions} state="hover" />
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Focus</p>
            <AniSelect placeholder="Choose an option" options={sampleOptions} state="focus" />
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Error</p>
            <AniSelect placeholder="Choose an option" options={sampleOptions} state="error" />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold">Selected States</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="mb-2 text-sm text-gray-600">Normal</p>
            <AniSelect
              placeholder="Choose an option"
              options={sampleOptions}
              value="2"
              state="normal"
            />
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Hover</p>
            <AniSelect
              placeholder="Choose an option"
              options={sampleOptions}
              value="2"
              state="hover"
            />
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Focus</p>
            <AniSelect
              placeholder="Choose an option"
              options={sampleOptions}
              value="2"
              state="focus"
            />
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Error</p>
            <AniSelect
              placeholder="Choose an option"
              options={sampleOptions}
              value="2"
              state="error"
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * Interactive controlled example demonstrating how to use AniSelect with state management.
 * This is the recommended pattern for using the component in your application.
 * The component requires both `value` and `onChange` props to function as a controlled component.
 */
export const Interactive: Story = {
  render: () => {
    const InteractiveExample = () => {
      const [selectedValue, setSelectedValue] = useState('');
      const [selectedFruit, setSelectedFruit] = useState('');

      const countryOptions = [
        { value: 'us', label: 'United States' },
        { value: 'uk', label: 'United Kingdom' },
        { value: 'ca', label: 'Canada' },
        { value: 'au', label: 'Australia' },
        { value: 'de', label: 'Germany' },
      ];

      const fruitOptions = [
        { value: 'apple', label: 'Apple' },
        { value: 'banana', label: 'Banana' },
        { value: 'orange', label: 'Orange' },
        { value: 'grape', label: 'Grape' },
        { value: 'mango', label: 'Mango' },
      ];

      return (
        <div className="flex w-[400px] flex-col gap-6">
          <div>
            <h3 className="mb-2 text-sm font-semibold">Select a country</h3>
            <AniSelect
              placeholder="Choose a country"
              options={countryOptions}
              value={selectedValue}
              onChange={(e) => setSelectedValue(e.target.value)}
            />
            {selectedValue && (
              <p className="mt-2 text-sm text-gray-600">
                Selected: <strong>{countryOptions.find((c) => c.value === selectedValue)?.label}</strong>
              </p>
            )}
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold">Select a fruit</h3>
            <AniSelect
              placeholder="Choose a fruit"
              options={fruitOptions}
              value={selectedFruit}
              onChange={(e) => setSelectedFruit(e.target.value)}
            />
            {selectedFruit && (
              <p className="mt-2 text-sm text-gray-600">
                Selected: <strong>{fruitOptions.find((f) => f.value === selectedFruit)?.label}</strong>
              </p>
            )}
          </div>

          <div className="rounded bg-gray-100 p-4">
            <h4 className="mb-2 text-sm font-semibold">Usage Example:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`const [value, setValue] = useState('');

<AniSelect
  placeholder="Choose an option"
  options={options}
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>`}</code>
            </pre>
          </div>
        </div>
      );
    };

    return <InteractiveExample />;
  },
};
