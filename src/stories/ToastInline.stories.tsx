import type { Meta, StoryObj } from '@storybook/react';
import { AniToastInline } from '@/components/ToastInline';

/**
 * AniToastInline (Inline Banner) component from Animalia Design System
 *
 * An inline banner notification component for page-level feedback.
 * Features:
 * - Four types: success, error, warning, info
 * - 4px left colored border
 * - Circular icon with darker background
 * - Title + optional support text
 * - Optional action button and close button
 * - Full-width layout (no mobile stacking)
 */
const meta: Meta<typeof AniToastInline> = {
  title: 'Components/AniToastInline',
  component: AniToastInline,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
      description: 'Toast type - determines color scheme and icon',
    },
    title: {
      control: 'text',
      description: 'Title/main message text',
    },
    supportText: {
      control: 'text',
      description: 'Optional support/secondary message text',
    },
    showSupportText: {
      control: 'boolean',
      description: 'Show support text (default: true if supportText provided)',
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
type Story = StoryObj<typeof AniToastInline>;

/**
 * Error toast inline with title and support text
 */
export const Error: Story = {
  args: {
    type: 'error',
    title: 'Title message',
    supportText: 'Support message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Success toast inline with title and support text
 */
export const Success: Story = {
  args: {
    type: 'success',
    title: 'Title message',
    supportText: 'Support message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Warning toast inline with title and support text
 */
export const Warning: Story = {
  args: {
    type: 'warning',
    title: 'Title message',
    supportText: 'Support message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Info toast inline with title and support text
 */
export const Info: Story = {
  args: {
    type: 'info',
    title: 'Title message',
    supportText: 'Support message',
    actionLabel: 'action',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast inline without support text (title only)
 */
export const WithoutSupportText: Story = {
  args: {
    type: 'success',
    title: 'Operation completed successfully',
    showSupportText: false,
    actionLabel: 'View',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast inline without action button (close only)
 */
export const WithoutAction: Story = {
  args: {
    type: 'info',
    title: 'Information message',
    supportText: 'This notification has no action button',
    showAction: false,
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast inline with long text to test wrapping
 */
export const LongText: Story = {
  args: {
    type: 'warning',
    title: 'This is a very long title message that might wrap to multiple lines when the container width is limited',
    supportText:
      'This is a very long support message that demonstrates how the component handles text wrapping and maintains proper layout when the content is much longer than usual. The inline toast should expand vertically to accommodate the text while maintaining its design integrity.',
    actionLabel: 'Dismiss',
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};

/**
 * Toast inline without any buttons (message only)
 */
export const MessageOnly: Story = {
  args: {
    type: 'info',
    title: 'Read-only notification',
    supportText: 'This notification displays information without any interaction options',
  },
};

/**
 * All toast inline types displayed together
 */
export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-8">
      <h3 className="text-lg font-bold mb-4">All ToastInline Types</h3>

      <AniToastInline
        type="error"
        title="Error occurred"
        supportText="An error was encountered while processing your request"
        actionLabel="Retry"
        onAction={() => console.log('Retry')}
        onClose={() => console.log('Close')}
      />

      <AniToastInline
        type="warning"
        title="Warning message"
        supportText="Please review your changes before proceeding"
        actionLabel="Review"
        onAction={() => console.log('Review')}
        onClose={() => console.log('Close')}
      />

      <AniToastInline
        type="info"
        title="Information"
        supportText="New features are now available in your dashboard"
        actionLabel="Learn More"
        onAction={() => console.log('Learn More')}
        onClose={() => console.log('Close')}
      />

      <AniToastInline
        type="success"
        title="Success"
        supportText="Your changes have been saved successfully"
        actionLabel="View"
        onAction={() => console.log('View')}
        onClose={() => console.log('Close')}
      />
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};

/**
 * Real-world examples with contextual messages
 */
export const RealWorldExamples: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-8">
      <h3 className="text-lg font-bold mb-2">Real-World Examples</h3>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">File Upload Success</h4>
        <AniToastInline
          type="success"
          title="Upload complete"
          supportText="Your file has been uploaded and is now being processed"
          actionLabel="View File"
          onAction={() => console.log('View file')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Form Validation Error</h4>
        <AniToastInline
          type="error"
          title="Form validation failed"
          supportText="Please correct the errors in the form before submitting"
          actionLabel="Show Errors"
          onAction={() => console.log('Show errors')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Unsaved Changes Warning</h4>
        <AniToastInline
          type="warning"
          title="Unsaved changes"
          supportText="You have unsaved changes that will be lost if you navigate away"
          actionLabel="Save Now"
          onAction={() => console.log('Save changes')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">System Update Notification</h4>
        <AniToastInline
          type="info"
          title="System update available"
          supportText="A new version is available. Update now to get the latest features and improvements"
          actionLabel="Update"
          onAction={() => console.log('Update system')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Permission Denied</h4>
        <AniToastInline
          type="error"
          title="Access denied"
          supportText="You don't have permission to perform this action"
          actionLabel="Request Access"
          onAction={() => console.log('Request access')}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Network Status (No Action)</h4>
        <AniToastInline
          type="warning"
          title="Slow network detected"
          supportText="Your connection appears to be slower than usual. Some features may be affected"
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
 * Different states and configurations
 */
export const DifferentStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-8">
      <h3 className="text-lg font-bold mb-4">Different States & Configurations</h3>

      <div>
        <h4 className="text-sm font-semibold mb-2">Title Only (No Support Text)</h4>
        <AniToastInline
          type="success"
          title="Changes saved"
          showSupportText={false}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2">No Action Button</h4>
        <AniToastInline
          type="info"
          title="Information"
          supportText="This is an informational message"
          showAction={false}
          onClose={() => console.log('Close')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2">No Close Button</h4>
        <AniToastInline
          type="warning"
          title="Required action"
          supportText="You must complete this action to continue"
          actionLabel="Continue"
          onAction={() => console.log('Continue')}
        />
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2">Message Only (No Buttons)</h4>
        <AniToastInline
          type="error"
          title="System error"
          supportText="An unexpected error occurred. Please contact support"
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
    title: 'Customize this inline toast',
    supportText: 'Use the controls below to change the configuration',
    actionLabel: 'action',
    showSupportText: true,
    showAction: true,
    onAction: () => console.log('Action clicked'),
    onClose: () => console.log('Close clicked'),
  },
};
