import type { Meta, StoryObj } from '@storybook/react';
import { Tag, TagRemovable } from '@/components/Tag';
import { useState } from 'react';

/**
 * Tag component for labels, categories, and status indicators.
 * Supports multiple color variants and optional icons.
 */
const meta = {
  title: 'Components/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'danger', 'warning', 'info'],
      description: 'Color variant of the tag',
    },
    icon: {
      control: 'text',
      description: 'Icon name from Animalia icon library',
    },
    children: {
      control: 'text',
      description: 'Tag label text',
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default tag with neutral gray styling
 */
export const Default: Story = {
  args: {
    children: 'Label',
  },
};

/**
 * Default tag with icon
 */
export const DefaultWithIcon: Story = {
  args: {
    children: 'Label',
    icon: 'tag',
  },
};

/**
 * Success tag with positive feedback styling
 */
export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Label',
    icon: 'check-circle',
  },
};

/**
 * Danger tag with negative feedback styling
 */
export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Label',
    icon: 'x-circle',
  },
};

/**
 * Warning tag with warning feedback styling
 */
export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Label',
    icon: 'alert-triangle',
  },
};

/**
 * Info tag with info feedback styling
 */
export const Info: Story = {
  args: {
    variant: 'info',
    children: 'Label',
    icon: 'info-circle',
  },
};

/**
 * All tag variants displayed together
 */
export const AllVariants: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Tag>Label</Tag>
        <Tag icon="tag">Label</Tag>
      </div>
      <div className="flex items-center gap-2">
        <Tag variant="success">Label</Tag>
        <Tag variant="success" icon="check-circle">
          Label
        </Tag>
      </div>
      <div className="flex items-center gap-2">
        <Tag variant="danger">Label</Tag>
        <Tag variant="danger" icon="x-circle">
          Label
        </Tag>
      </div>
      <div className="flex items-center gap-2">
        <Tag variant="warning">Label</Tag>
        <Tag variant="warning" icon="exclamation-mark">
          Label
        </Tag>
      </div>
      <div className="flex items-center gap-2">
        <Tag variant="info">Label</Tag>
        <Tag variant="info" icon="tag">
          Label
        </Tag>
      </div>
    </div>
  ),
};

/**
 * Tags with various text lengths
 */
export const VariousLengths: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag variant="default">S</Tag>
      <Tag variant="success" icon="check">
        OK
      </Tag>
      <Tag variant="info">Status</Tag>
      <Tag variant="warning" icon="alert-triangle">
        Medium Length
      </Tag>
      <Tag variant="danger" icon="x-circle">
        This is a longer tag label
      </Tag>
    </div>
  ),
};

/**
 * Tags in a practical use case (status labels)
 */
export const StatusLabels: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <div className="bg-neutral-light-5 flex flex-col gap-3 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <span className="text-neutral-dark-90">Active</span>
        <Tag variant="success" icon="check-circle">
          Active
        </Tag>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-neutral-dark-90">Pending</span>
        <Tag variant="warning" icon="clock">
          Pending
        </Tag>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-neutral-dark-90">Inactive</span>
        <Tag variant="default" icon="minus-circle">
          Inactive
        </Tag>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-neutral-dark-90">Error</span>
        <Tag variant="danger" icon="alert-circle">
          Error
        </Tag>
      </div>
    </div>
  ),
};

// ========== TagRemovable Stories ==========

/**
 * Removable tag in normal state with close button
 */
export const RemovableDefault: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <TagRemovable
      label="Label"
      onRemove={() => alert('Tag removed!')}
    />
  ),
};

/**
 * Removable tag in disabled state
 */
export const RemovableDisabled: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <TagRemovable
      label="Label"
      disabled
      onRemove={() => alert('This should not fire')}
    />
  ),
};

/**
 * All removable tag states displayed together
 */
export const RemovableAllStates: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-neutral-dark-70">Normal</span>
        <TagRemovable label="Label" onRemove={() => console.log('Removed')} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-neutral-dark-70">Hover (hover over tag)</span>
        <TagRemovable label="Label" onRemove={() => console.log('Removed')} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-neutral-dark-70">Focus (click to focus)</span>
        <TagRemovable label="Label" onRemove={() => console.log('Removed')} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-neutral-dark-70">Disabled</span>
        <TagRemovable label="Label" disabled onRemove={() => console.log('Removed')} />
      </div>
    </div>
  ),
};

/**
 * Interactive example with multiple removable tags
 */
export const RemovableInteractive: Story = {
  args: {
    children: 'Label',
  },
  render: function RemovableInteractiveExample() {
    const [tags, setTags] = useState([
      { id: 1, label: 'React' },
      { id: 2, label: 'TypeScript' },
      { id: 3, label: 'Tailwind' },
      { id: 4, label: 'Storybook' },
      { id: 5, label: 'Vite' },
    ]);

    const removeTag = (id: number) => {
      setTags(tags.filter((tag) => tag.id !== id));
    };

    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TagRemovable
              key={tag.id}
              label={tag.label}
              onRemove={() => removeTag(tag.id)}
            />
          ))}
        </div>
        {tags.length === 0 && (
          <p className="text-neutral-dark-50 text-sm">
            All tags removed! Refresh to reset.
          </p>
        )}
      </div>
    );
  },
};

/**
 * Removable tags with various text lengths
 */
export const RemovableVariousLengths: Story = {
  args: {
    children: 'Label',
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <TagRemovable label="S" onRemove={() => console.log('Removed')} />
      <TagRemovable label="Tag" onRemove={() => console.log('Removed')} />
      <TagRemovable label="Medium Length" onRemove={() => console.log('Removed')} />
      <TagRemovable label="This is a longer tag label" onRemove={() => console.log('Removed')} />
    </div>
  ),
};

/**
 * Practical use case: Filter tags that can be removed
 */
export const RemovableFilters: Story = {
  args: {
    children: 'Label',
  },
  render: function RemovableFiltersExample() {
    const [filters, setFilters] = useState([
      { id: 1, label: 'Category: Electronics' },
      { id: 2, label: 'Price: $100-$500' },
      { id: 3, label: 'Brand: Apple' },
      { id: 4, label: 'In Stock' },
    ]);

    const removeFilter = (id: number) => {
      setFilters(filters.filter((filter) => filter.id !== id));
    };

    const clearAll = () => {
      setFilters([]);
    };

    return (
      <div className="bg-neutral-light-5 flex flex-col gap-3 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-neutral-dark-90">Active Filters</span>
          {filters.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-primary-600 hover:text-primary-700 underline"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <TagRemovable
              key={filter.id}
              label={filter.label}
              onRemove={() => removeFilter(filter.id)}
            />
          ))}
          {filters.length === 0 && (
            <p className="text-neutral-dark-50 text-sm">No filters applied</p>
          )}
        </div>
      </div>
    );
  },
};
