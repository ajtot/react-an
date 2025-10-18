# React Component Library

A modern, fully-typed React component library built with Vite, TypeScript, Tailwind CSS, and Storybook. This library provides a comprehensive set of accessible, customizable UI components for building beautiful web applications.

## Features

- 🚀 **Fast Development** - Built with Vite for lightning-fast HMR
- 📘 **TypeScript** - Full TypeScript support with strict type checking
- 🎨 **Tailwind CSS** - Styled with Tailwind CSS for easy customization
- 📚 **Storybook** - Comprehensive component documentation and testing
- ♿ **Accessible** - WCAG compliant components with ARIA support
- 🎭 **Dark Mode** - Built-in dark mode support
- 📦 **Tree-shakeable** - Optimized bundle size with ES modules
- 🧪 **Well Tested** - Fully tested components

## Installation

```bash
# Using npm
npm install react-component-library

# Using pnpm
pnpm add react-component-library

# Using yarn
yarn add react-component-library
```

## Setup

### Import Styles

Import the library's CSS in your application's entry point:

```tsx
import 'react-component-library/styles.css';
```

### Tailwind Configuration (Optional)

If you're using Tailwind CSS in your project, you can extend the library's theme:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/react-component-library/dist/**/*.js',
  ],
  // ... your config
};
```

## Available Scripts

### Development

```bash
# Start Vite dev server
npm run dev

# Start Storybook
npm run storybook
```

### Build

```bash
# Build the library
npm run build

# Build Storybook
npm run build-storybook
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format

# Check formatting
npm run format:check

# Type check
npm run type-check
```

## Components

### Button

A versatile button component with multiple variants, sizes, and states.

```tsx
import { Button } from 'react-component-library';

function App() {
  return (
    <>
      <Button variant="solid" color="primary" size="md">
        Click me
      </Button>
      <Button variant="outline" color="secondary" isLoading>
        Loading...
      </Button>
      <Button variant="ghost" leftIcon={<Icon />}>
        With Icon
      </Button>
    </>
  );
}
```

**Props:**
- `variant`: 'solid' | 'outline' | 'ghost' | 'link'
- `color`: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
- `isLoading`: boolean
- `disabled`: boolean
- `fullWidth`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode

### Input

A form input component with label, error handling, and icon support.

```tsx
import { Input } from 'react-component-library';

function App() {
  return (
    <>
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error="Invalid email"
      />
      <Input
        label="Search"
        leftIcon={<SearchIcon />}
        helperText="Enter keywords"
      />
    </>
  );
}
```

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `size`: 'xs' | 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- All standard HTML input attributes

### Card

A flexible container component for grouping related content.

```tsx
import { Card } from 'react-component-library';

function App() {
  return (
    <Card shadow="md" hoverable>
      <Card.Header title="Card Title" subtitle="Subtitle" />
      <Card.Body>
        <p>Card content goes here</p>
      </Card.Body>
      <Card.Footer>
        <Button>Action</Button>
      </Card.Footer>
    </Card>
  );
}
```

**Props:**
- `shadow`: 'none' | 'sm' | 'md' | 'lg' | 'xl'
- `bordered`: boolean
- `hoverable`: boolean
- `padding`: 'none' | 'sm' | 'md' | 'lg'

### Modal

A dialog component for displaying content in an overlay.

```tsx
import { Modal, Button } from 'react-component-library';
import { useState } from 'react';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <Modal.Header>
          <h2>Modal Title</h2>
        </Modal.Header>
        <Modal.Body>
          <p>Modal content</p>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
```

**Props:**
- `isOpen`: boolean (required)
- `onClose`: () => void (required)
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `closeOnOverlayClick`: boolean
- `closeOnEscape`: boolean
- `showCloseButton`: boolean

### Badge

Status badges and labels for categorization.

```tsx
import { Badge } from 'react-component-library';

function App() {
  return (
    <>
      <Badge color="success" variant="solid">
        Active
      </Badge>
      <Badge color="warning" variant="subtle" rounded>
        Pending
      </Badge>
      <Badge color="danger" variant="outline" leftIcon={<Icon />}>
        Error
      </Badge>
    </>
  );
}
```

**Props:**
- `variant`: 'solid' | 'outline' | 'subtle'
- `color`: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
- `size`: 'xs' | 'sm' | 'md' | 'lg'
- `rounded`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode

## Utilities

### cn (Class Name Utility)

Utility function for merging class names with clsx:

```tsx
import { cn } from 'react-component-library';

function MyComponent({ className }) {
  return (
    <div className={cn('base-class', isActive && 'active-class', className)}>
      Content
    </div>
  );
}
```

## Customization

### Extending Components

All components accept a `className` prop for additional styling:

```tsx
<Button className="my-custom-class">
  Custom Styled Button
</Button>
```

### Tailwind Theme

The library uses a custom Tailwind theme with design tokens. You can customize these in your own `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          // Your custom primary colors
        },
      },
    },
  },
};
```

## Adding New Components

To add a new component to the library:

1. **Create component folder:**
   ```bash
   mkdir src/components/NewComponent
   ```

2. **Create component file:**
   ```tsx
   // src/components/NewComponent/NewComponent.tsx
   import { forwardRef } from 'react';
   import { cn } from '@/utils/cn';

   export interface NewComponentProps {
     // Your props
   }

   export const NewComponent = forwardRef<HTMLDivElement, NewComponentProps>(
     ({ className, ...props }, ref) => {
       return (
         <div ref={ref} className={cn('base-styles', className)} {...props}>
           {/* Component content */}
         </div>
       );
     }
   );

   NewComponent.displayName = 'NewComponent';
   ```

3. **Create index file:**
   ```tsx
   // src/components/NewComponent/index.ts
   export { NewComponent } from './NewComponent';
   export type { NewComponentProps } from './NewComponent';
   ```

4. **Create Storybook story:**
   ```tsx
   // src/stories/NewComponent.stories.tsx
   import type { Meta, StoryObj } from '@storybook/react';
   import { NewComponent } from '../components/NewComponent';

   const meta: Meta<typeof NewComponent> = {
     title: 'Components/NewComponent',
     component: NewComponent,
     tags: ['autodocs'],
   };

   export default meta;
   type Story = StoryObj<typeof meta>;

   export const Default: Story = {
     args: {
       // Default props
     },
   };
   ```

5. **Export from main index:**
   ```tsx
   // src/index.ts
   export { NewComponent } from './components/NewComponent';
   export type { NewComponentProps } from './components/NewComponent';
   ```

## Accessibility

All components are built with accessibility in mind:

- ✅ Semantic HTML
- ✅ ARIA attributes
- ✅ Keyboard navigation
- ✅ Focus management
- ✅ Screen reader support
- ✅ Color contrast compliance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Development Workflow

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start Storybook for development:
   ```bash
   npm run storybook
   ```

3. Make your changes and test in Storybook

4. Run linting and formatting:
   ```bash
   npm run lint
   npm run format
   ```

5. Build the library:
   ```bash
   npm run build
   ```

## License

MIT © [Your Name]

## Support

For issues and questions, please open an issue on [GitHub](https://github.com/yourusername/react-component-library/issues).

---

Built with ❤️ using [Vite](https://vitejs.dev/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), and [Storybook](https://storybook.js.org/)
