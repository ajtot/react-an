import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@/components/Input';
import { useState } from 'react';

const meta = {
  title: 'Components/Ani Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text displayed above input',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    readOnly: {
      control: 'boolean',
      description: 'Read-only state',
    },
    error: {
      control: 'boolean',
      description: 'Error state',
    },
    helperText: {
      control: 'text',
      description: 'Helper text or error message',
    },
    showClear: {
      control: 'boolean',
      description: 'Show clear button when input has value',
    },
    trailingIcon: {
      control: 'text',
      description: 'Trailing action icon name',
    },
    value: {
      control: 'text',
      description: 'Controlled value',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Basic input with placeholder - matches Figma "with text=off, State=Default"
 */
export const Default: Story = {
  args: {
    placeholder: 'Placeholder',
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Input with label
 */
export const WithLabel: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Complete field with label and help text
 */
export const WithLabelAndHelp: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    helperText: 'Help text',
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Complete field with label and error text
 */
export const WithLabelAndError: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    error: true,
    helperText: 'Text error',
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Input with value and clear button - matches Figma "with text=on, State=Default"
 */
export const WithValue: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    value: 'Input text',
    showClear: true,
    trailingIcon: 'eye-slash',
    helperText: 'Help text',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Focused input state - matches Figma "with text=on, State=focus"
 */
export const Focused: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    value: 'Input text',
    showClear: true,
    trailingIcon: 'eye-slash',
    helperText: 'Help text',
    autoFocus: true,
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Disabled empty input - matches Figma "with text=off, State=Disabled"
 */
export const DisabledEmpty: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    disabled: true,
    trailingIcon: 'eye-slash',
    helperText: 'Help text',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Disabled input with value - matches Figma "with text=on, State=Disabled"
 */
export const DisabledWithValue: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    value: 'Input text',
    disabled: true,
    trailingIcon: 'eye-slash',
    helperText: 'Help text',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Read-only input - matches Figma "with text=on, State=read-only"
 */
export const ReadOnly: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    value: 'Input text',
    readOnly: true,
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Error state empty - matches Figma "with text=off, State=Erro"
 */
export const ErrorEmpty: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    error: true,
    helperText: 'Text error',
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Error state with value - matches Figma "with text=on, State=Erro"
 */
export const ErrorWithValue: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    value: 'Input text',
    error: true,
    helperText: 'Text error',
    showClear: true,
    trailingIcon: 'eye-slash',
  },
  render: (args) => (
    <div className="w-96">
      <Input {...args} />
    </div>
  ),
};

/**
 * Interactive password input with toggle visibility
 */
export const PasswordInput: Story = {
  render: () => {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('mypassword123');

    return (
      <div className="w-96">
        <Input
          label="Password"
          id="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          showClear={true}
          onClear={() => setPassword('')}
          trailingIcon={showPassword ? 'eye' : 'eye-slash'}
          trailingActionAriaLabel={showPassword ? 'Hide password' : 'Show password'}
          onTrailingActionClick={() => setShowPassword(!showPassword)}
          helperText="Must be at least 8 characters"
        />
      </div>
    );
  },
};

/**
 * Interactive search input
 */
export const SearchInput: Story = {
  render: () => {
    const [searchValue, setSearchValue] = useState('');

    return (
      <div className="w-96">
        <Input
          label="Search"
          id="search"
          type="search"
          placeholder="Search..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          showClear={true}
          onClear={() => setSearchValue('')}
          trailingIcon="magnifying-glass"
          trailingActionAriaLabel="Search"
        />
      </div>
    );
  },
};

/**
 * Interactive email input with validation
 */
export const EmailValidation: Story = {
  render: () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState(false);

    const validateEmail = (value: string) => {
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      setError(value.length > 0 && !isValid);
    };

    return (
      <div className="w-96">
        <Input
          label="Email Address"
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            validateEmail(e.target.value);
          }}
          showClear={true}
          onClear={() => {
            setEmail('');
            setError(false);
          }}
          error={error}
          helperText={
            error ? 'Please enter a valid email address' : 'We will never share your email'
          }
        />
      </div>
    );
  },
};

/**
 * Input with label (text) trailing action - matches Figma "Label, State=Default"
 */
export const WithLabelAction: Story = {
  render: () => {
    const [message, setMessage] = useState('');

    const handleSend = () => {
      alert(`Sending message: ${message}`);
      setMessage('');
    };

    return (
      <div className="w-96">
        <Input
          label="Message"
          id="message"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          showClear={true}
          onClear={() => setMessage('')}
          trailingActionType="label"
          trailingActionLabel="Send"
          onTrailingActionClick={handleSend}
          trailingActionAriaLabel="Send message"
          helperText="Press Send to submit"
        />
      </div>
    );
  },
};

/**
 * Label action states - Default, Hover, Disabled from Figma
 */
export const LabelActionStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-8">
      <div className="w-96">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Label Action - Default State</h3>
        <Input
          label="Message"
          placeholder="Type your message..."
          value="Hello world"
          showClear={true}
          trailingActionType="label"
          trailingActionLabel="Send"
          onTrailingActionClick={() => alert('Send clicked')}
          helperText="Click Send to submit"
        />
      </div>

      <div className="w-96">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Label Action - Hover State</h3>
        <p className="mb-2 text-xs text-gray-500">Hover over the Send button to see hover state</p>
        <Input
          label="Message"
          placeholder="Type your message..."
          value="Hello world"
          showClear={true}
          trailingActionType="label"
          trailingActionLabel="Send"
          onTrailingActionClick={() => alert('Send clicked')}
          helperText="Hover color changes to #030330"
        />
      </div>

      <div className="w-96">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Label Action - Disabled State</h3>
        <Input
          label="Message"
          placeholder="Type your message..."
          value="Hello world"
          disabled
          trailingActionType="label"
          trailingActionLabel="Send"
          helperText="Disabled state with grayed out action"
        />
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};

/**
 * Comparison of Icon vs Label trailing actions side by side
 */
export const TrailingActionComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-8">
      <div className="grid grid-cols-2 gap-8">
        {/* Icon Actions */}
        <div className="flex flex-col gap-6">
          <h2 className="text-lg font-bold text-gray-800">Icon Trailing Actions</h2>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Icon - Default</h3>
            <Input
              label="Password"
              type="password"
              placeholder="Enter password"
              value="mypassword"
              showClear={true}
              trailingIcon="eye-slash"
              onTrailingActionClick={() => alert('Toggle password visibility')}
              helperText="Icon action with eye-slash icon"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Icon - Hover</h3>
            <p className="mb-2 text-xs text-gray-500">Hover over the icon to see hover state</p>
            <Input
              label="Search"
              placeholder="Search..."
              value="query"
              showClear={true}
              trailingIcon="magnifying-glass"
              onTrailingActionClick={() => alert('Search')}
              helperText="Icon changes color on hover"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Icon - Disabled</h3>
            <Input
              label="Password"
              type="password"
              placeholder="Enter password"
              value="mypassword"
              disabled
              trailingIcon="eye-slash"
              helperText="Disabled icon action"
            />
          </div>
        </div>

        {/* Label Actions */}
        <div className="flex flex-col gap-6">
          <h2 className="text-lg font-bold text-gray-800">Label Trailing Actions</h2>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Label - Default</h3>
            <Input
              label="Message"
              placeholder="Type your message..."
              value="Hello world"
              showClear={true}
              trailingActionType="label"
              trailingActionLabel="Send"
              onTrailingActionClick={() => alert('Send message')}
              helperText="Text action with Send label"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Label - Hover</h3>
            <p className="mb-2 text-xs text-gray-500">Hover over Send to see hover state</p>
            <Input
              label="Comment"
              placeholder="Add a comment..."
              value="Great work!"
              showClear={true}
              trailingActionType="label"
              trailingActionLabel="Post"
              onTrailingActionClick={() => alert('Post comment')}
              helperText="Label changes color on hover"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Label - Disabled</h3>
            <Input
              label="Message"
              placeholder="Type your message..."
              value="Hello world"
              disabled
              trailingActionType="label"
              trailingActionLabel="Send"
              helperText="Disabled text action"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};

/**
 * All states from Figma design side by side
 */
export const AllFigmaStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-8">
      <div className="grid grid-cols-2 gap-8">
        {/* Left column: Empty states (with text=off) */}
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Empty - Default (with text=off, State=Default)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Empty - Hover (with text=off, State=hover)
            </h3>
            <p className="mb-2 text-xs text-gray-500">
              Hover over the input to see the hover state
            </p>
            <Input
              label="Label"
              placeholder="Placeholder"
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Empty - Disabled (with text=off, State=Disabled)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              disabled
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Empty - Error (with text=off, State=Erro)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              error
              helperText="Text error"
              trailingIcon="eye-slash"
            />
          </div>
        </div>

        {/* Right column: Filled states (with text=on) */}
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Filled - Default (with text=on, State=Default)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              value="Input text"
              showClear
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Filled - Hover (with text=on, State=hover)
            </h3>
            <p className="mb-2 text-xs text-gray-500">
              Hover over the input to see the hover state
            </p>
            <Input
              label="Label"
              placeholder="Placeholder"
              value="Input text"
              showClear
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Filled - Focus (with text=on, State=focus)
            </h3>
            <p className="mb-2 text-xs text-gray-500">Click the input to see the focus state</p>
            <Input
              label="Label"
              placeholder="Placeholder"
              value="Input text"
              showClear
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Filled - Disabled (with text=on, State=Disabled)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              value="Input text"
              disabled
              trailingIcon="eye-slash"
              helperText="Help text"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Filled - Read-only (with text=on, State=read-only)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              value="Input text"
              readOnly
              trailingIcon="eye-slash"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Filled - Error (with text=on, State=Erro)
            </h3>
            <Input
              label="Label"
              placeholder="Placeholder"
              value="Input text"
              error
              helperText="Text error"
              showClear
              trailingIcon="eye-slash"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};
