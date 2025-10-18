import type { Meta, StoryObj } from '@storybook/react';
import { AniIcon } from '@/components/AniIcon';

const meta: Meta<typeof AniIcon> = {
  title: 'Components/Ani Icon',
  component: AniIcon,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'AniIcon component with Animalia icon font support and three sizes (small, medium, large) based on Animalia Design System.',
      },
    },
  },
  argTypes: {
    icon: {
      control: { type: 'text' },
      description: 'Icon name from Animalia icon library (e.g., cotton, acorn, airplane)',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'Size of the icon',
    },
    weight: {
      control: { type: 'select' },
      options: ['regular', 'fill'],
      description: 'Icon weight/style',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS class names',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default AniIcon with medium size
 */
export const Default: Story = {
  args: {
    icon: 'cotton',
    size: 'medium',
  },
};

/**
 * Icon Font Usage - Cotton
 */
export const IconFontCotton: Story = {
  args: {
    icon: 'cotton',
    size: 'medium',
  },
};

/**
 * Icon Font Usage - Acorn
 */
export const IconFontAcorn: Story = {
  args: {
    icon: 'acorn',
    size: 'medium',
  },
};

/**
 * Icon Font Usage - Airplane
 */
export const IconFontAirplane: Story = {
  args: {
    icon: 'airplane',
    size: 'medium',
  },
};

/**
 * Icon Font Sizes
 */
export const IconFontSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="cotton" size="small" />
        <span className="text-xs text-gray-600">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="cotton" size="medium" />
        <span className="text-xs text-gray-600">Medium</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="cotton" size="large" />
        <span className="text-xs text-gray-600">Large</span>
      </div>
    </div>
  ),
};

/**
 * Icon Font Weights
 */
export const IconFontWeights: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="cotton" weight="regular" size="medium" />
        <span className="text-xs text-gray-600">Regular</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="cotton" weight="fill" size="medium" />
        <span className="text-xs text-gray-600">Fill</span>
      </div>
    </div>
  ),
};

/**
 * Icon Font with Custom Color
 */
export const IconFontWithColor: Story = {
  args: {
    icon: 'cotton',
    size: 'medium',
    className: 'text-primary-600',
  },
};

/**
 * Icon with Custom Styling
 */
export const CustomStyling: Story = {
  args: {
    icon: 'star',
    size: 'large',
    weight: 'fill',
    className: 'text-yellow-500',
  },
};

/**
 * Icon Gallery - Popular Animalia Icons
 */
export const IconGallery: Story = {
  render: () => (
    <div className="grid grid-cols-6 gap-4 p-4">
      {[
        'cotton',
        'acorn',
        'airplane',
        'heart',
        'star',
        'home',
        'user',
        'settings',
        'search',
        'bell',
        'mail',
        'phone',
        'calendar',
        'clock',
        'camera',
        'music',
        'video',
        'book',
      ].map((iconName) => (
        <div key={iconName} className="flex flex-col items-center gap-2">
          <AniIcon icon={iconName} size="medium" />
          <span className="text-xs capitalize text-gray-600">{iconName}</span>
        </div>
      ))}
    </div>
  ),
};

/**
 * All Sizes Comparison
 */
export const AllSizesComparison: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="heart" size="small" />
        <span className="text-xs text-gray-600">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="heart" size="medium" />
        <span className="text-xs text-gray-600">Medium</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <AniIcon icon="heart" size="large" />
        <span className="text-xs text-gray-600">Large</span>
      </div>
    </div>
  ),
};
