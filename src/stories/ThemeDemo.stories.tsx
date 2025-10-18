import type { Meta, StoryObj } from '@storybook/react';

/**
 * # Theme Switching Demo
 *
 * This demo showcases the Animalia Design System theme switching functionality.
 * Use the **Theme** toolbar button (paintbrush icon) at the top to switch between themes:
 *
 * - **Default (Light)**: Standard Animalia brand colors
 * - **Dark Mode**: Inverted color palette for dark UI
 * - **Brand 2 (Blue)**: Blue as the primary brand color
 * - **Brand 3 (Purple)**: Purple-blue as the primary brand color
 *
 * All colors are defined as CSS variables in `src/styles/brand.css` and automatically
 * update when you switch themes.
 */
const ThemeDemo = () => {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Animalia Design System - Theme Demo
        </h1>
        <p className="text-base mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Use the <strong>Theme</strong> selector in the toolbar above to switch between themes.
        </p>
      </div>

      {/* Neutral Colors */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Neutral Colors (13 Shades)
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Light Scale
            </h3>
            <div className="flex gap-2">
              {['0', '5', '10', '20', '30'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded border border-gray-300"
                    style={{ backgroundColor: `var(--color-neutral-light-${shade})` }}
                  />
                  <p className="text-xs mt-1">light-{shade}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Mid Scale
            </h3>
            <div className="flex gap-2">
              {['40', '60'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-neutral-mid-${shade})` }}
                  />
                  <p className="text-xs mt-1">mid-{shade}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Dark Scale
            </h3>
            <div className="flex gap-2">
              {['70', '80', '90', '95'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-neutral-dark-${shade})` }}
                  />
                  <p className="text-xs mt-1 text-white">dark-{shade}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Colors - Complete Scales */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Brand Colors (Complete 7-Shade Scales)
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Brand 01 - Purple
            </h3>
            <div className="flex gap-2">
              {['darkest', 'darker', 'dark', 'base', 'light', 'lighter', 'lightest'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-brand-01-${shade})` }}
                  />
                  <p className="text-xs mt-1">{shade}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Brand 02 - Blue
            </h3>
            <div className="flex gap-2">
              {['darkest', 'darker', 'dark', 'base', 'light', 'lighter', 'lightest'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-brand-02-${shade})` }}
                  />
                  <p className="text-xs mt-1">{shade}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Action Colors */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Action Colors (Interactive States)
        </h2>
        <div className="flex gap-4">
          {['default', 'hover', 'pressed', 'focus', 'disabled'].map((state) => (
            <div key={state} className="flex-1">
              <div
                className="h-20 rounded"
                style={{ backgroundColor: `var(--color-action-${state})` }}
              />
              <p className="text-sm font-mono mt-2">{state}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feedback Colors */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Feedback Colors
        </h2>
        <div className="space-y-6">
          {/* Positive */}
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Positive (Success)
            </h3>
            <div className="flex gap-2">
              {['lightest', 'lighter', 'light', 'base', 'dark', 'darker', 'darkest'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-feedback-positive-${shade})` }}
                  />
                  <p className="text-xs mt-1">{shade}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Negative */}
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Negative (Error)
            </h3>
            <div className="flex gap-2">
              {['lightest', 'lighter', 'light', 'base', 'dark', 'darker', 'darkest'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-feedback-negative-${shade})` }}
                  />
                  <p className="text-xs mt-1">{shade}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Warning */}
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Warning
            </h3>
            <div className="flex gap-2">
              {['lightest', 'lighter', 'light', 'base', 'dark', 'darker', 'darkest'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-feedback-warning-${shade})` }}
                  />
                  <p className="text-xs mt-1">{shade}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-neutral-dark-90)' }}>
              Info
            </h3>
            <div className="flex gap-2">
              {['lightest', 'lighter', 'light', 'base', 'dark', 'darker', 'darkest'].map((shade) => (
                <div key={shade} className="flex-1">
                  <div
                    className="h-16 rounded"
                    style={{ backgroundColor: `var(--color-feedback-info-${shade})` }}
                  />
                  <p className="text-xs mt-1">{shade}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Status Colors */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Status Colors
        </h2>
        <div className="flex gap-4">
          {['2', '4', '5'].map((num) => (
            <div key={num} className="flex-1">
              <div
                className="h-20 rounded"
                style={{ backgroundColor: `var(--color-status-${num})` }}
              />
              <p className="text-sm font-mono mt-2">status-{num}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tailwind Integration */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Tailwind Class Integration
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          All design tokens are available as Tailwind utilities:
        </p>
        <div className="space-y-2">
          <div className="bg-neutral-light-5 text-neutral-dark-90 p-4 rounded border border-neutral-light-20">
            bg-neutral-light-5 text-neutral-dark-90 border-neutral-light-20
          </div>
          <div className="bg-brand-01-base text-neutral-light-0 p-4 rounded">
            bg-brand-01-base text-neutral-light-0 (Purple brand)
          </div>
          <div className="bg-action-default hover:bg-action-hover text-neutral-light-0 p-4 rounded cursor-pointer">
            bg-action-default hover:bg-action-hover (Interactive)
          </div>
          <div className="bg-feedback-positive-base text-neutral-light-0 p-4 rounded">
            bg-feedback-positive-base text-neutral-light-0
          </div>
          <div className="bg-feedback-negative-base text-neutral-light-0 p-4 rounded">
            bg-feedback-negative-base text-neutral-light-0
          </div>
          <div className="bg-status-4 text-neutral-dark-90 p-4 rounded">
            bg-status-4 text-neutral-dark-90
          </div>
        </div>
      </section>

      {/* Categorical Colors */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-neutral-dark-90)' }}>
          Categorical Colors (Data Visualization)
        </h2>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <div key={num} className="flex-1">
              <div
                className="h-16 rounded"
                style={{ backgroundColor: `var(--color-categorical-${num})` }}
              />
              <p className="text-xs mt-1">Cat {num}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const meta: Meta<typeof ThemeDemo> = {
  title: 'Design System/Theme Demo',
  component: ThemeDemo,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof ThemeDemo>;

export const Default: Story = {};
