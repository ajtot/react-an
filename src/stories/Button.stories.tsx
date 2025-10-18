import type { Meta, StoryObj } from '@storybook/react';
import { AniButton } from '../components/Button';

/**
 * AniButton component documentation
 *
 * The AniButton component follows the Animalia Design System specifications with Shadcn/ui patterns.
 * It supports multiple states, sizes, variants, and AniIcon integration.
 *
 * ## Features
 * - **States**: normal, hover, focus, pressed, disabled
 * - **Sizes**: medium (44px), large (56px)
 * - **Variants**: primary (filled), secondary (outlined), tertiary (text-only)
 * - **Danger Modifier**: Adds danger styling (red) to primary and secondary variants
 * - **AniIcon Integration**: left/right icons with customizable weights
 * - **Accessibility**: proper focus states, ARIA attributes, keyboard navigation
 *
 * ## Design System Colors
 * - Primary: #4545a1 (normal), #1f1f7a (hover), #0d0d59 (pressed)
 * - Primary Danger: #9b2d27 (normal), #72211d (hover), #4a1512 (pressed)
 * - Secondary: #4545a1 border (normal), #c2c2e5 bg (hover), #9898cd bg (pressed)
 * - Secondary Danger: #9b2d27 border (normal), #e3aeab bg (hover), #d58581 bg (pressed)
 * - Tertiary: #4545a1 text (normal), #030330 text (hover), #9898cd bg + #0d0d59 text (pressed)
 * - Disabled: #b4b4c0 (background), #515162 (text)
 * - Focus: #030330 (ring color)
 */
const meta = {
  title: 'Components/Ani Button',
  component: AniButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A flexible AniButton component following Animalia Design System with Shadcn/ui patterns and AniIcon integration.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['medium', 'large'],
      description: 'The size of the button',
    },
    state: {
      control: 'select',
      options: ['normal', 'hover', 'focus', 'pressed', 'disabled'],
      description: 'The visual state of the button',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
      description: 'The visual style variant of the button',
    },
    danger: {
      control: 'boolean',
      description: 'Danger mode - changes color scheme to red for destructive actions',
    },
    iconOnly: {
      control: 'boolean',
      description: 'Icon-only mode - renders square button with only an icon',
    },
    children: {
      control: 'text',
      description: 'AniButton text content',
    },
    iconLeft: {
      control: 'text',
      description: 'Icon name for left position (AniIcon)',
    },
    iconRight: {
      control: 'text',
      description: 'Icon name for right position (AniIcon)',
    },
    iconWeight: {
      control: 'select',
      options: ['regular', 'fill'],
      description: 'Icon weight/style - regular or fill',
    },
    showIconLeft: {
      control: 'boolean',
      description: 'Show left icon',
    },
    showIconRight: {
      control: 'boolean',
      description: 'Show right icon',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button when true',
    },
  },
} satisfies Meta<typeof AniButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default primary AniButton
 */
export const Default: Story = {
  args: {
    children: 'Primary AniButton',
    variant: 'primary',
    size: 'medium',
    state: 'normal',
  },
};

/**
 * All AniButton sizes
 */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <AniButton size="medium">Medium AniButton</AniButton>
        <AniButton size="large">Large AniButton</AniButton>
      </div>
    </div>
  ),
};

/**
 * All button variants with danger modifier
 */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Primary Variant (Filled)</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="primary">Primary</AniButton>
          <AniButton variant="primary" danger>
            Primary Danger
          </AniButton>
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Secondary Variant (Outlined)</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="secondary">Secondary</AniButton>
          <AniButton variant="secondary" danger>
            Secondary Danger
          </AniButton>
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Tertiary Variant (Text-only)</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="tertiary">Tertiary</AniButton>
        </div>
      </div>
    </div>
  ),
};

/**
 * All button states - Primary
 */
export const PrimaryStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <AniButton variant="primary" state="normal">
          Normal
        </AniButton>
        <AniButton variant="primary" state="hover">
          Hover
        </AniButton>
        <AniButton variant="primary" state="focus">
          Focus
        </AniButton>
        <AniButton variant="primary" state="pressed">
          Pressed
        </AniButton>
        <AniButton variant="primary" state="disabled">
          Disabled
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * All button states - Primary Danger
 */
export const PrimaryDangerStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <AniButton variant="primary" danger state="normal">
          Normal
        </AniButton>
        <AniButton variant="primary" danger state="hover">
          Hover
        </AniButton>
        <AniButton variant="primary" danger state="focus">
          Focus
        </AniButton>
        <AniButton variant="primary" danger state="pressed">
          Pressed
        </AniButton>
        <AniButton variant="primary" danger state="disabled">
          Disabled
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * AniButtons with AniIcons - Left icons
 */
export const WithLeftIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <AniButton iconLeft="cotton" showIconLeft variant="primary">
          Add Item
        </AniButton>
        <AniButton iconLeft="heart" showIconLeft variant="primary" danger>
          Delete
        </AniButton>
        <AniButton iconLeft="airplane" showIconLeft variant="primary" size="large">
          Travel
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * AniButtons with AniIcons - Right icons
 */
export const WithRightIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <AniButton iconRight="acorn" showIconRight variant="primary">
          Next
        </AniButton>
        <AniButton iconRight="heart" showIconRight variant="primary" danger>
          Remove
        </AniButton>
        <AniButton iconRight="cotton" showIconRight variant="primary" size="large">
          Continue
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * AniButtons with both left and right icons
 */
export const WithBothIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <AniButton iconLeft="cotton" iconRight="acorn" showIconLeft showIconRight variant="primary">
          Action
        </AniButton>
        <AniButton
          iconLeft="heart"
          iconRight="heart"
          showIconLeft
          showIconRight
          variant="primary"
          danger
        >
          Delete All
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * Icon weight variants
 */
export const IconWeights: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <AniButton iconLeft="heart" showIconLeft iconWeight="regular" variant="primary">
          Regular Heart
        </AniButton>
        <AniButton iconLeft="heart" showIconLeft iconWeight="fill" variant="primary">
          Fill Heart
        </AniButton>
        <AniButton iconRight="heart" showIconRight iconWeight="regular" variant="primary" danger>
          Regular
        </AniButton>
        <AniButton iconRight="heart" showIconRight iconWeight="fill" variant="primary" danger>
          Fill
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * Complete state matrix - Primary Medium
 */
export const PrimaryMediumStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">Primary Medium States</h3>
      <div className="grid grid-cols-5 gap-4">
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" size="medium" state="normal">
            Normal
          </AniButton>
          <span className="text-xs text-gray-500">Normal</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" size="medium" state="hover">
            Hover
          </AniButton>
          <span className="text-xs text-gray-500">Hover</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" size="medium" state="focus">
            Focus
          </AniButton>
          <span className="text-xs text-gray-500">Focus</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" size="medium" state="pressed">
            Pressed
          </AniButton>
          <span className="text-xs text-gray-500">Pressed</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" size="medium" state="disabled">
            Disabled
          </AniButton>
          <span className="text-xs text-gray-500">Disabled</span>
        </div>
      </div>
    </div>
  ),
};

/**
 * Complete state matrix - Primary Danger Large
 */
export const PrimaryDangerLargeStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">Primary Danger Large States</h3>
      <div className="grid grid-cols-5 gap-4">
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" danger size="large" state="normal">
            Normal
          </AniButton>
          <span className="text-xs text-gray-500">Normal</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" danger size="large" state="hover">
            Hover
          </AniButton>
          <span className="text-xs text-gray-500">Hover</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" danger size="large" state="focus">
            Focus
          </AniButton>
          <span className="text-xs text-gray-500">Focus</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" danger size="large" state="pressed">
            Pressed
          </AniButton>
          <span className="text-xs text-gray-500">Pressed</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="primary" danger size="large" state="disabled">
            Disabled
          </AniButton>
          <span className="text-xs text-gray-500">Disabled</span>
        </div>
      </div>
    </div>
  ),
};

/**
 * Interactive example with all features
 */
export const Interactive: Story = {
  args: {
    children: 'Interactive AniButton',
    variant: 'primary',
    size: 'medium',
    state: 'normal',
    iconLeft: 'cotton',
    iconRight: 'acorn',
    showIconLeft: true,
    showIconRight: true,
    iconWeight: 'regular',
  },
};

/**
 * All button states - Secondary
 */
export const SecondaryStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <AniButton variant="secondary" state="normal">
          Normal
        </AniButton>
        <AniButton variant="secondary" state="hover">
          Hover
        </AniButton>
        <AniButton variant="secondary" state="focus">
          Focus
        </AniButton>
        <AniButton variant="secondary" state="pressed">
          Pressed
        </AniButton>
        <AniButton variant="secondary" state="disabled">
          Disabled
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * All button states - Secondary Danger
 */
export const SecondaryDangerStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <AniButton variant="secondary" danger state="normal">
          Normal
        </AniButton>
        <AniButton variant="secondary" danger state="hover">
          Hover
        </AniButton>
        <AniButton variant="secondary" danger state="focus">
          Focus
        </AniButton>
        <AniButton variant="secondary" danger state="pressed">
          Pressed
        </AniButton>
        <AniButton variant="secondary" danger state="disabled">
          Disabled
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * All button states - Tertiary
 */
export const TertiaryStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <AniButton variant="tertiary" state="normal">
          Normal
        </AniButton>
        <AniButton variant="tertiary" state="hover">
          Hover
        </AniButton>
        <AniButton variant="tertiary" state="focus">
          Focus
        </AniButton>
        <AniButton variant="tertiary" state="pressed">
          Pressed
        </AniButton>
        <AniButton variant="tertiary" state="disabled">
          Disabled
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * Complete state matrix - Secondary Medium
 */
export const SecondaryMediumStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-semibold">Secondary Medium States</h3>
      <div className="grid grid-cols-5 gap-4">
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="medium" state="normal">
            Normal
          </AniButton>
          <span className="text-xs text-gray-500">Normal</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="medium" state="hover">
            Hover
          </AniButton>
          <span className="text-xs text-gray-500">Hover</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="medium" state="focus">
            Focus
          </AniButton>
          <span className="text-xs text-gray-500">Focus</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="medium" state="pressed">
            Pressed
          </AniButton>
          <span className="text-xs text-gray-500">Pressed</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="medium" state="disabled">
            Disabled
          </AniButton>
          <span className="text-xs text-gray-500">Disabled</span>
        </div>
      </div>
    </div>
  ),
};

/**
 * Complete state matrix - Secondary Large
 */
export const SecondaryLargeStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-semibold">Secondary Large States</h3>
      <div className="grid grid-cols-5 gap-4">
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="large" state="normal">
            Normal
          </AniButton>
          <span className="text-xs text-gray-500">Normal</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="large" state="hover">
            Hover
          </AniButton>
          <span className="text-xs text-gray-500">Hover</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="large" state="focus">
            Focus
          </AniButton>
          <span className="text-xs text-gray-500">Focus</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="large" state="pressed">
            Pressed
          </AniButton>
          <span className="text-xs text-gray-500">Pressed</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <AniButton variant="secondary" size="large" state="disabled">
            Disabled
          </AniButton>
          <span className="text-xs text-gray-500">Disabled</span>
        </div>
      </div>
    </div>
  ),
};

/**
 * Secondary buttons with icons
 */
export const SecondaryWithIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">Secondary with Icons</h3>
      <div className="flex items-center gap-4">
        <AniButton variant="secondary" iconLeft="cotton" showIconLeft>
          Left Icon
        </AniButton>
        <AniButton variant="secondary" iconRight="acorn" showIconRight>
          Right Icon
        </AniButton>
        <AniButton
          variant="secondary"
          iconLeft="cotton"
          iconRight="acorn"
          showIconLeft
          showIconRight
        >
          Both Icons
        </AniButton>
      </div>
      <h3 className="text-lg font-semibold">Secondary Danger with Icons</h3>
      <div className="flex items-center gap-4">
        <AniButton variant="secondary" danger iconLeft="heart" showIconLeft>
          Left Icon
        </AniButton>
        <AniButton variant="secondary" danger iconRight="acorn" showIconRight>
          Right Icon
        </AniButton>
        <AniButton
          variant="secondary"
          danger
          iconLeft="heart"
          iconRight="acorn"
          showIconLeft
          showIconRight
        >
          Both Icons
        </AniButton>
      </div>
    </div>
  ),
};

/**
 * Complete comparison of all variants and sizes
 */
export const CompleteComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Medium Size</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="primary" size="medium">
            Primary
          </AniButton>
          <AniButton variant="primary" size="medium" danger>
            Primary Danger
          </AniButton>
          <AniButton variant="secondary" size="medium">
            Secondary
          </AniButton>
          <AniButton variant="secondary" size="medium" danger>
            Secondary Danger
          </AniButton>
          <AniButton variant="tertiary" size="medium">
            Tertiary
          </AniButton>
        </div>
      </div>
      <div>
        <h3 className="mb-4 text-lg font-semibold">Large Size</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="primary" size="large">
            Primary
          </AniButton>
          <AniButton variant="primary" size="large" danger>
            Primary Danger
          </AniButton>
          <AniButton variant="secondary" size="large">
            Secondary
          </AniButton>
          <AniButton variant="secondary" size="large" danger>
            Secondary Danger
          </AniButton>
          <AniButton variant="tertiary" size="large">
            Tertiary
          </AniButton>
        </div>
      </div>
    </div>
  ),
};

/**
 * Icon-only buttons - Primary variant
 */
export const IconOnlyPrimary: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Primary Icon-only</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="primary" iconLeft="heart" iconOnly size="medium" />
          <AniButton variant="primary" iconLeft="heart" iconOnly size="large" />
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Primary Danger Icon-only</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="primary" danger iconLeft="heart" iconOnly size="medium" />
          <AniButton variant="primary" danger iconLeft="heart" iconOnly size="large" />
        </div>
      </div>
    </div>
  ),
};

/**
 * Icon-only buttons - Secondary variant
 */
export const IconOnlySecondary: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Secondary Icon-only</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="secondary" iconLeft="cotton" iconOnly size="medium" />
          <AniButton variant="secondary" iconLeft="cotton" iconOnly size="large" />
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Secondary Danger Icon-only</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="secondary" danger iconLeft="cotton" iconOnly size="medium" />
          <AniButton variant="secondary" danger iconLeft="cotton" iconOnly size="large" />
        </div>
      </div>
    </div>
  ),
};

/**
 * Icon-only buttons - Tertiary variant
 */
export const IconOnlyTertiary: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold">Tertiary Icon-only</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly size="medium" />
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly size="large" />
        </div>
      </div>
    </div>
  ),
};

/**
 * Icon-only buttons - All states
 */
export const IconOnlyAllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-4 text-sm font-semibold">Primary Icon-only States (Medium)</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="primary" iconLeft="heart" iconOnly state="normal" />
          <AniButton variant="primary" iconLeft="heart" iconOnly state="hover" />
          <AniButton variant="primary" iconLeft="heart" iconOnly state="focus" />
          <AniButton variant="primary" iconLeft="heart" iconOnly state="pressed" />
          <AniButton variant="primary" iconLeft="heart" iconOnly state="disabled" />
        </div>
      </div>
      <div>
        <h3 className="mb-4 text-sm font-semibold">Secondary Icon-only States (Medium)</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="secondary" iconLeft="cotton" iconOnly state="normal" />
          <AniButton variant="secondary" iconLeft="cotton" iconOnly state="hover" />
          <AniButton variant="secondary" iconLeft="cotton" iconOnly state="focus" />
          <AniButton variant="secondary" iconLeft="cotton" iconOnly state="pressed" />
          <AniButton variant="secondary" iconLeft="cotton" iconOnly state="disabled" />
        </div>
      </div>
      <div>
        <h3 className="mb-4 text-sm font-semibold">Tertiary Icon-only States (Medium)</h3>
        <div className="flex items-center gap-4">
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly state="normal" />
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly state="hover" />
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly state="focus" />
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly state="pressed" />
          <AniButton variant="tertiary" iconLeft="acorn" iconOnly state="disabled" />
        </div>
      </div>
    </div>
  ),
};
