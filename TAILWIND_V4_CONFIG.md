# Tailwind CSS v4 Configuration Guide

## Overview

This project uses **Tailwind CSS v4**, which has a completely different configuration approach compared to v3. Instead of using a JavaScript configuration file (`tailwind.config.js`), v4 uses a **CSS-first configuration** with the `@theme` directive.

## Key Changes from v3 to v4

1. **No JavaScript Config File**: All configuration is done in CSS
2. **@theme Directive**: Define custom design tokens directly in `globals.css`
3. **CSS Variables**: All custom colors and tokens become CSS custom properties
4. **PostCSS Plugin**: Uses `@tailwindcss/postcss` instead of the old plugin

## Custom Design System

### Color Palette

The Hridayamrit Foundation design system includes:

#### Primary Colors (Deep Navy Blue)
- `bg-primary` / `text-primary` - #1a2b4a
- `bg-primary-dark` / `text-primary-dark` - #0f1a2e
- `bg-primary-light` / `text-primary-light` - #2d4166

#### Accent Colors (Crimson Red)
- `bg-accent` / `text-accent` - #dc143c
- `bg-accent-dark` / `text-accent-dark` - #b01030
- `bg-accent-light` / `text-accent-light` - #e84a64

#### Secondary Colors (Orange)
- `bg-secondary` / `text-secondary` - #ff8c00
- `bg-secondary-dark` / `text-secondary-dark` - #cc7000
- `bg-secondary-light` / `text-secondary-light` - #ffa333

#### Background Colors
- `bg-background` - #ffffff (White)
- `bg-background-gray` - #f8f9fa (Ultra-light Slate Gray)

#### Neutral Colors (Slate Scale)
- `bg-slate-50` through `bg-slate-900` - Complete slate color scale

### Typography

#### Font Families
- **Serif (Headings)**: Playfair Display - Applied to h1, h2, h3, h4, h5, h6
- **Sans-serif (Body)**: Inter - Applied to body text and paragraphs

#### Usage in CSS
```css
font-family: var(--font-serif); /* For headings */
font-family: var(--font-sans);  /* For body text */
```

### Spacing Extensions

Custom spacing values beyond Tailwind's defaults:
- `spacing-18` - 4.5rem
- `spacing-22` - 5.5rem
- `spacing-26` - 6.5rem
- `spacing-30` - 7.5rem

## How to Use Custom Colors

### Standard Utility Classes
```tsx
<div className="bg-primary text-white">Primary Background</div>
<button className="bg-accent hover:bg-accent-dark">Accent Button</button>
<div className="bg-secondary text-white">Secondary Background</div>
```

### With Arbitrary Values (for dynamic theming)
```tsx
<div className="bg-[var(--color-primary)]">Dynamic Primary</div>
```

## Accessibility Features

### Focus Styles
All focusable elements have a visible focus ring:
```css
*:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

### Reduced Motion Support
Respects user's motion preferences:
```css
@media (prefers-reduced-motion: reduce) {
  /* Animations are disabled or minimized */
}
```

## File Structure

```
app/
├── globals.css          # Tailwind v4 configuration with @theme directive
├── layout.tsx           # Font configuration (Inter, Playfair Display)
└── page.tsx             # Example usage of custom colors

postcss.config.mjs       # PostCSS configuration for Tailwind v4
```

## Adding New Colors

To add new custom colors, edit `app/globals.css`:

```css
@theme {
  --color-your-color-name: #hexcode;
}
```

Then use in your components:
```tsx
<div className="bg-your-color-name">Content</div>
```

## Resources

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs/v4-beta)
- [CSS-first Configuration Guide](https://tailwindcss.com/docs/v4-beta#css-first-configuration)
- Content rephrased for compliance with licensing restrictions
