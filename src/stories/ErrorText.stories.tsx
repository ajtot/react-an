import type { Meta, StoryObj } from '@storybook/react';
import { ErrorText } from '@/components/ErrorText';

const meta = {
  title: 'Components/ErrorText',
  component: ErrorText,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'Icon name from Animalia icon set',
    },
    showIcon: {
      control: 'boolean',
      description: 'Show/hide icon',
    },
    children: {
      control: 'text',
      description: 'Error message content',
    },
  },
} satisfies Meta<typeof ErrorText>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default error text with exclamation icon
 */
export const Default: Story = {
  args: {
    children: 'Text error',
  },
};

/**
 * Error text without icon
 */
export const WithoutIcon: Story = {
  args: {
    children: 'Text error',
    showIcon: false,
  },
};

/**
 * Error text with custom warning icon
 */
export const CustomIcon: Story = {
  args: {
    children: 'Warning message',
    icon: 'warning',
  },
};

/**
 * Required field error
 */
export const RequiredFieldError: Story = {
  args: {
    children: 'This field is required',
  },
  render: (args) => (
    <div className="w-96">
      <ErrorText {...args} />
    </div>
  ),
};

/**
 * Email validation error
 */
export const EmailValidationError: Story = {
  args: {
    children: 'Please enter a valid email address',
  },
  render: (args) => (
    <div className="w-96">
      <ErrorText {...args} />
    </div>
  ),
};

/**
 * Password strength error
 */
export const PasswordError: Story = {
  args: {
    children: 'Password must be at least 8 characters with uppercase, lowercase, and numbers',
  },
  render: (args) => (
    <div className="w-96">
      <ErrorText {...args} />
    </div>
  ),
};

/**
 * Long error message that wraps to multiple lines
 */
export const LongErrorMessage: Story = {
  args: {
    children:
      'This is a longer error message that provides detailed information about what went wrong and what the user needs to do to fix the issue. It wraps to multiple lines when necessary.',
  },
  render: (args) => (
    <div className="w-96">
      <ErrorText {...args} />
    </div>
  ),
};

/**
 * Multiple error messages stacked
 */
export const MultipleErrors: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-2">
      <ErrorText>Username is already taken</ErrorText>
      <ErrorText>Email format is invalid</ErrorText>
      <ErrorText>Password is too weak</ErrorText>
    </div>
  ),
};

/**
 * All variants side by side
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-8">
      <div className="w-96">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Default with Exclamation Icon</h3>
        <ErrorText>This field is required</ErrorText>
      </div>

      <div className="w-96">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Without Icon</h3>
        <ErrorText showIcon={false}>Error message without icon</ErrorText>
      </div>

      <div className="w-96">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Custom Warning Icon</h3>
        <ErrorText icon="warning">Warning message with custom icon</ErrorText>
      </div>

      <div className="w-96">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Long Error Message</h3>
        <ErrorText>
          This is a longer error message that wraps to multiple lines. It provides detailed
          information about the validation error and helps users understand what went wrong.
        </ErrorText>
      </div>

      <div className="w-96">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Multiple Errors</h3>
        <div className="flex flex-col gap-2">
          <ErrorText>Password must be at least 8 characters</ErrorText>
          <ErrorText>Password must contain uppercase letters</ErrorText>
          <ErrorText>Password must contain numbers</ErrorText>
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};
