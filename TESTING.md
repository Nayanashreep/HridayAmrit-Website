# Testing Infrastructure

This document describes the testing infrastructure for the Hridayamrit Foundation Website.

## Overview

The project uses a comprehensive dual testing approach:
- **Unit Tests**: Specific examples and edge cases using Jest and React Testing Library
- **Property-Based Tests**: Universal properties verified across randomized inputs using fast-check

## Installed Dependencies

### Testing Frameworks
- `jest` - JavaScript testing framework
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Custom Jest matchers for DOM assertions
- `@testing-library/user-event` - User interaction simulation
- `jest-environment-jsdom` - DOM environment for Jest

### Property-Based Testing
- `fast-check` - Property-based testing library
- Configured to run minimum 100 iterations per property test

### TypeScript Support
- `@types/jest` - TypeScript definitions for Jest

## Configuration Files

### `jest.config.js`
Main Jest configuration with:
- Next.js integration via `next/jest`
- JSDOM test environment
- Module path mapping (`@/` → `src/`)
- Coverage collection from `src/**/*.{js,jsx,ts,tsx}`
- Coverage thresholds: 80% for branches, functions, lines, and statements
- Test file patterns: `**/__tests__/**/*.[jt]s?(x)` and `**/?(*.)+(spec|test).[jt]s?(x)`

### `jest.setup.js`
Jest setup file that imports `@testing-library/jest-dom` for custom matchers.

## Test Utilities

### `src/test-utils/index.tsx`
Custom render function that wraps components with providers. Use this instead of importing directly from `@testing-library/react`:

```typescript
import { render, screen, fireEvent } from '@/test-utils'
```

### `src/test-utils/generators.ts`
Property-based testing generators using fast-check:

**Viewport Generators:**
- `viewportWidth` - 320px to 2560px
- `mobileViewportWidth` - 320px to 639px
- `tabletViewportWidth` - 640px to 1024px
- `desktopViewportWidth` - 1025px to 2560px

**Page Generators:**
- `pagePath` - All application routes

**Form Data Generators:**
- `contactFormData` - Valid contact form data
- `invalidContactFormData` - Invalid form data for validation testing
- `contributionFormData` - Contribution form data
- `newsletterData` - Newsletter subscription data

**Content Generators:**
- `faqItem` / `faqItems` - FAQ items
- `cardItem` / `cardItems` - Card grid items
- `newsArticle` - News article data

**Email Generators:**
- `validEmail` - Valid email addresses
- `invalidEmail` - Invalid email addresses

**Security Testing:**
- `xssPayload` - Potentially malicious HTML/XSS payloads

**Helper:**
- `createPropertyTest()` - Ensures property tests run with minimum 100 iterations

### `src/test-utils/test-helpers.ts`
Helper functions for common testing scenarios:

**Viewport Manipulation:**
- `setViewport(width, height)` - Set viewport size
- `mockMatchMedia(query, matches)` - Mock media queries
- `mockPrefersReducedMotion(enabled)` - Mock reduced motion preference

**Animation Testing:**
- `mockIntersectionObserver()` - Mock IntersectionObserver
- `waitForAnimations(duration)` - Wait for animations to complete

**Accessibility Testing:**
- `getFocusableElements(container)` - Get all focusable elements
- `hasVisibleFocusIndicator(element)` - Check for focus indicator
- `hasMininumTouchTargetSize(element)` - Check 44px minimum size

**Layout Testing:**
- `hasHorizontalScroll()` - Check for horizontal scroll
- `isElementInViewport(element)` - Check if element is visible
- `getComputedStyles(element)` - Get computed CSS styles

**Interaction Testing:**
- `simulateKeyPress(element, key)` - Simulate keyboard events

**API Testing:**
- `mockFetch(response, status)` - Mock fetch responses
- `mockFetchError(error)` - Mock fetch errors
- `createMockCSRFToken()` - Generate mock CSRF token

**Security Testing:**
- `containsXSSPayload(str)` - Check for XSS patterns
- `isSanitized(str)` - Check if string is sanitized

**Utilities:**
- `waitForElement(selector, timeout)` - Wait for element to appear
- `getContrastRatio(fg, bg)` - Check color contrast

## NPM Scripts

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run only property-based tests
npm run test:pbt
```

## Writing Tests

### Unit Test Example

```typescript
import { render, screen, fireEvent } from '@/test-utils'
import { Button } from '@/components/ui/Button'

describe('Button Component', () => {
  it('renders with primary variant', () => {
    render(<Button variant="primary">Click me</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-crimson')
  })
  
  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### Property-Based Test Example

```typescript
import * as fc from 'fast-check'
import { render } from '@/test-utils'
import { viewportWidth } from '@/test-utils/generators'
import { setViewport, hasHorizontalScroll } from '@/test-utils/test-helpers'
import HomePage from '@/app/page'

/**
 * Feature: hridayamrit-foundation-website
 * Property 4: No Horizontal Scroll
 * 
 * For any viewport width and for any page, the document scroll width
 * should not exceed the viewport width.
 */
test('no horizontal scroll at any viewport width', () => {
  fc.assert(
    fc.property(viewportWidth, (width) => {
      setViewport(width)
      render(<HomePage />)
      expect(hasHorizontalScroll()).toBe(false)
    }),
    { numRuns: 100 }
  )
})
```

## Property Test Format

Each property-based test must include a comment linking to the design document property:

```typescript
/**
 * Feature: hridayamrit-foundation-website
 * Property [Number]: [Property Name]
 * 
 * [Property description from design document]
 */
```

## Coverage Goals

- **Unit test coverage**: 80%+ for components and utilities
- **Property test coverage**: All 50 correctness properties from design document
- **Integration test coverage**: All critical user flows

## Testing Strategy

### What to Test with Unit Tests
- Component rendering with various props
- User interactions (clicks, hovers, keyboard events)
- Conditional rendering logic
- Error states and edge cases
- Form validation
- API route handlers

### What to Test with Property-Based Tests
- Responsive behavior across all viewport widths
- Form validation across all input combinations
- Layout properties (no horizontal scroll, touch targets)
- Accessibility properties (focus indicators, ARIA attributes)
- Security properties (input sanitization, XSS prevention)
- Animation behavior (reduced motion respect)

## Best Practices

1. **Use custom render**: Import from `@/test-utils` instead of `@testing-library/react`
2. **Mock browser APIs**: Use helpers for IntersectionObserver, matchMedia, etc.
3. **Test accessibility**: Check ARIA attributes, keyboard navigation, focus indicators
4. **Property test naming**: Include "Property X:" in test names for filtering
5. **Minimum iterations**: Always run property tests with at least 100 iterations
6. **Clean up**: Reset mocks and viewport in `afterEach` hooks
7. **Async handling**: Use `waitFor` from React Testing Library for async operations

## Next Steps

As components are implemented, add corresponding tests:

1. **UI Components** (`src/components/ui/`)
   - Button, Card, Input, Select
   - Unit tests for rendering, interactions, variants
   - Property tests for accessibility

2. **Layout Components** (`src/components/layout/`)
   - Navigation, Footer, Sidebar
   - Unit tests for menu interactions, responsive behavior
   - Property tests for sticky positioning, keyboard navigation

3. **Section Components** (`src/components/sections/`)
   - Hero, ImpactSplit, CardGrid, FAQ, MediaGrid
   - Unit tests for content rendering, animations
   - Property tests for responsive layouts, accordion behavior

4. **Form Components** (`src/components/forms/`)
   - ContactForm, ContributionForm, NewsletterForm
   - Unit tests for validation, submission, error handling
   - Property tests for validation across all inputs

5. **Pages** (`src/app/`)
   - Homepage, service pages, newsroom, contact, etc.
   - Integration tests for page navigation
   - Property tests for SEO metadata, accessibility

## Troubleshooting

### Tests timing out
- Check for unresolved promises
- Mock long-running operations
- Increase timeout for specific tests

### IntersectionObserver errors
- Call `mockIntersectionObserver()` in `beforeEach`

### Window/viewport issues
- Use `setViewport()` helper instead of directly modifying window properties
- Reset viewport in `afterEach`

### Property test failures
- Check generator constraints
- Verify preconditions with `fc.pre()`
- Add logging to understand failing cases

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [fast-check Documentation](https://fast-check.dev/)
- [Testing Library Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
