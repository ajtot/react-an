# Getting Started

## Quick Start

Follow these steps to get your component library up and running:

### 1. Install Dependencies

```bash
cd react-component-library
npm install
# or
pnpm install
```

### 2. Start Development

#### Option A: Run Storybook (Recommended for Component Development)

```bash
npm run storybook
```

This will start Storybook on `http://localhost:6006` where you can view and interact with all components.

#### Option B: Run Vite Dev Server

```bash
npm run dev
```

This starts the Vite development server for testing the library in a development environment.

### 3. View Your Components

Once Storybook is running, you'll see:
- **Button** - Multiple variants (solid, outline, ghost, link) with all color options
- **Input** - Text inputs with labels, errors, icons, and helper text
- **Card** - Flexible cards with header, body, and footer sections
- **Modal** - Dialog modals with customizable sizes and behaviors
- **Badge** - Status badges and labels with various styles

### 4. Build the Library

When you're ready to build for production:

```bash
npm run build
```

This creates optimized bundles in the `dist` folder.

### 5. Build Storybook Documentation

To create a static Storybook build:

```bash
npm run build-storybook
```

This creates a static site in the `storybook-static` folder that you can deploy.

## Project Structure

```
react-component-library/
├── .storybook/              # Storybook configuration
│   ├── main.ts             # Storybook main config
│   └── preview.ts          # Storybook preview config
├── src/
│   ├── components/         # React components
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   ├── Modal/
│   │   └── Badge/
│   ├── stories/           # Storybook stories
│   │   ├── Button.stories.tsx
│   │   ├── Input.stories.tsx
│   │   ├── Card.stories.tsx
│   │   ├── Modal.stories.tsx
│   │   └── Badge.stories.tsx
│   ├── styles/            # Global styles
│   │   └── globals.css
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── cn.ts
│   └── index.ts           # Main export file
├── public/                # Static assets
├── package.json           # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
└── README.md             # Documentation

```

## Key Features

### 🎨 Tailwind CSS Theme
Custom design tokens for colors, spacing, typography, and animations. Dark mode support included.

### 📘 TypeScript
Full type safety with strict mode enabled. All components have proper TypeScript interfaces.

### 📚 Storybook Addons
- **Essentials** - Controls, actions, viewport, backgrounds, docs
- **Interactions** - Test component interactions
- **Accessibility (a11y)** - Automated accessibility testing
- **Links** - Navigate between stories

### ♿ Accessibility
All components follow WCAG guidelines with:
- Semantic HTML
- ARIA attributes
- Keyboard navigation
- Focus management
- Screen reader support

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build library for production |
| `npm run preview` | Preview production build |
| `npm run storybook` | Start Storybook dev server |
| `npm run build-storybook` | Build static Storybook |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run type-check` | Run TypeScript type checking |

## Next Steps

1. **Explore Components** - Open Storybook and explore all component variants
2. **Read Documentation** - Each component has detailed documentation in Storybook
3. **Customize Theme** - Edit `tailwind.config.js` to match your design system
4. **Add Components** - Follow the guide in README.md to add new components
5. **Test Accessibility** - Use the a11y addon in Storybook to check accessibility

## Tips

- Use the **Controls** addon in Storybook to interactively change props
- Check the **Actions** tab to see events being fired
- Use the **Viewport** addon to test responsive designs
- The **Docs** page for each component shows all available props and examples
- Dark mode toggle is available in the Storybook toolbar

## Troubleshooting

### Port Already in Use
If port 6006 is already in use, you can specify a different port:
```bash
npm run storybook -- -p 6007
```

### Build Errors
Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
Run type checking to see all errors:
```bash
npm run type-check
```

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Storybook Documentation](https://storybook.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

Happy coding! 🚀
