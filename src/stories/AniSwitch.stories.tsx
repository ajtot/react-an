import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { AniSwitch } from '../components/AniSwitch';

/**
 * AniSwitch component documentation
 *
 * The AniSwitch component follows the Animalia Design System specifications with shadcn/ui patterns.
 * It provides a toggle switch control for binary on/off states.
 *
 * ## Features
 * - **States**: checked (on), unchecked (off), disabled
 * - **Interaction states**: normal, hover, focus, disabled
 * - **Smooth animations**: Animated thumb sliding with checkmark icon
 * - **Accessibility**: proper focus states, ARIA attributes, keyboard navigation (Space/Enter)
 * - **Controlled/Uncontrolled**: Supports both controlled and uncontrolled usage
 *
 * ## Design System Colors
 * - Unchecked track: #d0d0d7 (neutral gray)
 * - Checked track: #9898cd (primary purple)
 * - Thumb: #ffffff (white) with shadow
 * - Checkmark: #4545a1 (primary purple)
 * - Focus ring: #030330 (dark purple)
 */
const meta = {
  title: 'Components/Ani Switch',
  component: AniSwitch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A toggle switch component following Animalia Design System with shadcn/ui patterns. Provides smooth animations and full accessibility support.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Controlled checked state of the switch',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the switch when true',
    },
    label: {
      control: 'text',
      description: 'Label text displayed next to the switch',
    },
    onChange: {
      action: 'changed',
      description: 'Callback fired when the switch state changes',
    },
  },
} satisfies Meta<typeof AniSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default unchecked switch
 */
export const Default: Story = {
  args: {
    label: 'Toggle setting',
  },
};

/**
 * Checked switch
 */
export const Checked: Story = {
  args: {
    label: 'Toggle setting',
    checked: true,
  },
};

/**
 * Disabled unchecked switch
 */
export const DisabledUnchecked: Story = {
  args: {
    label: 'Disabled setting',
    disabled: true,
    checked: false,
  },
};

/**
 * Disabled checked switch
 */
export const DisabledChecked: Story = {
  args: {
    label: 'Disabled setting',
    disabled: true,
    checked: true,
  },
};

/**
 * Switch without label
 */
export const WithoutLabel: Story = {
  args: {
    'aria-label': 'Toggle setting',
  },
};

/**
 * Multiple switches demonstrating various states
 */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <AniSwitch label="Unchecked (default)" />
      <AniSwitch label="Checked" checked />
      <AniSwitch label="Disabled unchecked" disabled />
      <AniSwitch label="Disabled checked" disabled checked />
      <AniSwitch label="Switch with long label text that wraps to multiple lines to demonstrate layout behavior" />
    </div>
  ),
};

/**
 * Interactive example with state management
 */
export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);

    return (
      <div className="flex flex-col gap-4">
        <AniSwitch
          label="Enable notifications"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        <p className="text-sm text-gray-600">
          Status: {checked ? 'On' : 'Off'}
        </p>
      </div>
    );
  },
};
