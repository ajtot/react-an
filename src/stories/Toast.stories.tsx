import type { Meta, StoryObj } from '@storybook/react';
import { AniToast } from '@/components/Toast';

/**
 * AniToast component from Animalia Design System
 *
 * A notification component for displaying success, error, warning, and info messages.
 * Features:
 * - Four types: success, error, warning, info
 * - Optional action button
 * - Close functionality
 * - Responsive layout (horizontal on desktop, stacked on mobile)
 * - Accessibility support with ARIA attributes
 */
const meta: Meta<typeof AniToast> = {
  title: 'Components/AniToast',
  component: AniToast,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
      description: 'Toast type - determines color scheme and icon',
    },
    message: {
      control: 'text',
      description: 'Message text to display',
    },
    actionLabel: {
      control: 'text',
      description: 'Optional action button label',
    },
    showAction: {
      control: 'boolean',
      description: 'Show action button (default: true if actionLabel provided)',
    },
    onAction: {
      action: 'action clicked',
      description: 'Action button click handler',
    },
    onClose: {
      action: 'close clicked',
      description: 'Close button click handler',
    },
  },
};

export default meta;
type Story = StoryObj<typeof AniToast>;

/**
 * Success toast with action button
 */
export const Success: Story = {
  args: {
    type: 'success',
    message: 'Success message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Error toast with action button
 */
export const Error: Story = {
  args: {
    type: 'error',
    message: 'Error message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Warning toast with action button
 */
export const Warning: Story = {
  args: {
    type: 'warning',
    message: 'Warning message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Info toast with action button
 */
export const Info: Story = {
  args: {
    type: 'info',
    message: 'Info message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast without action button (close only)
 */
export const WithoutAction: Story = {
  args: {
    type: 'success',
    message: 'This toast has no action button, only close',
    showAction: false,
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast with long message to test text wrapping
 */
export const LongMessage: Story = {
  args: {
    type: 'info',
    message:
      'This is a very long message that demonstrates how the toast component handles text wrapping and maintains proper layout when the content is much longer than usual. The toast should grow to accommodate the text while maintaining its visual design.',
    actionLabel: 'Dismiss',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast without any buttons
 */
export const MessageOnly: Story = {
  args: {
    type: 'success',
    message: 'This toast displays only a message with no interaction buttons',
  },
};

/**
 * All toast types displayed together
 */
export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-8">
      <h3 className="text-lg font-bold mb-4">All AniToast Types</h3>

      <AniToast
        type="success"
        message="Operation completed successfully"
        actionLabel="View"
        onAction={() => console.log('View')}
        onClose={() => console.log('Close')}
      />

      <AniToast
        type="error"
        message="An error occurred while processing your request"
        actionLabel="Retry"
        onAction={() => console.log('Retry')}
        onClose={() => console.log('Close')}
      />

      <AniToast
        type="warning"
        message="Please review your changes before continuing"
        actionLabel="Review"
        onAction={() => console.log('Review')}
        onClose={() => console.log('Close')}
      />

      <AniToast
        type="info"
        message="New features are now available in your dashboard"
        actionLabel="Learn More"
        onAction={() => console.log('Learn More')}
        onClose={() => console.log('Close')}
      />
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};

/**
 * Mobile layout demonstration (resize viewport to see stacked layout)
 */
export const MobileLayout: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4 max-w-[375px]">
      <h3 className="text-sm font-bold mb-2">Mobile Layout</h3>
      <p className="text-xs text-gray-600 mb-4">
        On mobile, the action button appears below the message
      </p>

      <AniToast
        type="success"
        message="Success message mobile"
        actionLabel="action"
        onAction={() => console.log('Action')}
        onClose={() => console.log('Close')}
      />

      <AniToast
        type="error"
        message="Error message mobile"
        actionLabel="action"
        onAction={() => console.log('Action')}
        onClose={() => console.log('Close')}
      />

      <AniToast
        type="warning"
        message="Warning message mobile"
        actionLabel="action"
        onAction={() => console.log('Action')}
        onClose={() => console.log('Close')}
      />

      <AniToast
        type="info"
        message="Info message mobile"
        actionLabel="action"
        onAction={() => console.log('Action')}
        onClose={() => console.log('Close')}
      />
    </div>
  ),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

/**
 * Real-world examples with contextual messages
 */
export const RealWorldExamples: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-8 max-w-2xl">
      <h3 className="text-lg font-bold mb-2">Real-World Examples</h3>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">File Upload Success</h4>
        <AniToast
          type="success"
          message="Your file has been uploaded successfully"
          actionLabel="View File"
          onAction={() => console.log('View file')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Network Error</h4>
        <AniToast
          type="error"
          message="Connection failed. Please check your internet connection"
          actionLabel="Retry"
          onAction={() => console.log('Retry connection')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Unsaved Changes Warning</h4>
        <AniToast
          type="warning"
          message="You have unsaved changes that will be lost"
          actionLabel="Save Now"
          onAction={() => console.log('Save changes')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">System Update Available</h4>
        <AniToast
          type="info"
          message="A new version is available. Update to get the latest features"
          actionLabel="Update"
          onAction={() => console.log('Update system')}
          onClose={() => console.log('Close')}
        />
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};

/**
 * Interactive playground for testing different configurations
 */
export const Playground: Story = {
  args: {
    type: 'success',
    message: 'Customize this toast using the controls below',
    actionLabel: 'action',
    showAction: true,
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};
