import type { Meta, StoryObj } from '@storybook/react';
import { HelpText } from '@/components/HelpText';

const meta = {
  title: 'Components/HelpText',
  component: HelpText,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disabled state - changes text color to gray',
    },
    children: {
      control: 'text',
      description: 'Help text content',
    },
  },
} satisfies Meta<typeof HelpText>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default help text in normal state
 */
export const Default: Story = {
  args: {
    children: 'Help text',
  },
};

/**
 * Help text in disabled state with gray color
 */
export const Disabled: Story = {
  args: {
    children: 'Help text',
    disabled: true,
  },
};

/**
 * Help text with longer content
 */
export const LongText: Story = {
  args: {
    children: 'This is a longer help text that provides more detailed information to the user about what they should enter in the field.',
  },
  render: (args) => (
    <div className="w-96">
      <HelpText {...args} />
    </div>
  ),
};

/**
 * Help text for email field
 */
export const EmailHelp: Story = {
  args: {
    children: 'We will never share your email with anyone else.',
  },
  render: (args) => (
    <div className="w-96">
      <HelpText {...args} />
    </div>
  ),
};

/**
 * Help text for password field
 */
export const PasswordHelp: Story = {
  args: {
    children: 'Must be at least 8 characters with uppercase, lowercase, and numbers.',
  },
  render: (args) => (
    <div className="w-96">
      <HelpText {...args} />
    </div>
  ),
};

/**
 * All states side by side
 */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-8">
      <div>
        <h3 className="text-sm font-semibold mb-2 text-gray-700">Normal State</h3>
        <HelpText>This is help text in normal state</HelpText>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2 text-gray-700">Disabled State</h3>
        <HelpText disabled>This is help text in disabled state</HelpText>
      </div>

      <div className="w-96">
        <h3 className="text-sm font-semibold mb-2 text-gray-700">Long Text Example</h3>
        <HelpText>
          This is a longer help text that wraps to multiple lines when the content exceeds the
          available width. It provides detailed guidance to the user.
        </HelpText>
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};
