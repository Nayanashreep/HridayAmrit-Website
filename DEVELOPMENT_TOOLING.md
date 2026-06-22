# Development Tooling Configuration

This document describes the development tooling setup for the Hridayamrit Foundation Website project.

## Overview

The project uses a comprehensive development tooling setup to ensure code quality, consistency, and maintainability across the codebase.

## Tools Configured

### 1. ESLint

**Purpose**: Static code analysis for JavaScript and TypeScript

**Configuration File**: `eslint.config.mjs`

**Features**:
- Next.js recommended rules (core-web-vitals and TypeScript)
- TypeScript-specific rules for type safety
- React-specific rules
- Custom rules for code quality

**Key Rules**:
- Unused variables must be prefixed with `_`
- `any` type usage triggers warnings
- Console statements (except warn/error) trigger warnings
- Enforces `const` over `let` where possible
- Prohibits `var` usage

**Usage**:
```bash
npm run lint          # Check for linting errors
```

### 2. Prettier

**Purpose**: Automatic code formatting

**Configuration Files**: 
- `.prettierrc` - Formatting rules
- `.prettierignore` - Files to exclude from formatting

**Settings**:
- Single quotes for strings
- Semicolons required
- 2-space indentation
- 80 character line width
- LF line endings
- Trailing commas in ES5-compatible locations

**Usage**:
```bash
npm run format        # Format all files
npm run format:check  # Check formatting without modifying files
```

### 3. Husky + lint-staged

**Purpose**: Git hooks for pre-commit quality checks

**Configuration**:
- Husky manages git hooks (`.husky/` directory)
- lint-staged runs linting and formatting on staged files only
- Pre-commit hook automatically runs before each commit

**Pre-commit Actions**:
1. Run ESLint with auto-fix on staged JS/TS files
2. Run Prettier on staged JS/TS files
3. Run Prettier on staged JSON, Markdown, YAML, and CSS files

**Configuration** (in `package.json`):
```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx,mjs,cjs}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,md,yml,yaml,css,scss}": [
      "prettier --write"
    ]
  }
}
```

### 4. EditorConfig

**Purpose**: Consistent editor settings across different IDEs

**Configuration File**: `.editorconfig`

**Settings**:
- UTF-8 character encoding
- LF line endings
- 2-space indentation for JS/TS/JSON/YAML/CSS
- Insert final newline
- Trim trailing whitespace (except in Markdown)

**Supported Editors**: VS Code, IntelliJ IDEA, Sublime Text, Vim, and many others

## Workflow

### Daily Development

1. Write code in your preferred editor
2. EditorConfig ensures consistent formatting as you type
3. Run `npm run lint` to check for issues
4. Run `npm run format` to auto-format code

### Committing Changes

1. Stage your changes: `git add .`
2. Commit: `git commit -m "Your message"`
3. Pre-commit hook automatically runs:
   - ESLint checks and fixes staged files
   - Prettier formats staged files
4. If checks pass, commit proceeds
5. If checks fail, fix issues and try again

### CI/CD Integration

The following commands can be used in CI/CD pipelines:

```bash
npm run lint          # Fail build on linting errors
npm run format:check  # Fail build on formatting issues
npm run test          # Run all tests
npm run build         # Build production bundle
```

## Troubleshooting

### Pre-commit Hook Not Running

If the pre-commit hook doesn't run:

```bash
# Reinstall Husky hooks
npm run prepare
```

### ESLint Errors

To see detailed ESLint errors:
```bash
npm run lint
```

To auto-fix ESLint errors:
```bash
npx eslint . --fix
```

### Prettier Formatting Issues

To check which files need formatting:
```bash
npm run format:check
```

To format all files:
```bash
npm run format
```

### Disabling Rules

**ESLint**: Add comments to disable specific rules:
```typescript
/* eslint-disable @typescript-eslint/no-explicit-any */
const data: any = fetchData();
/* eslint-enable @typescript-eslint/no-explicit-any */
```

**Prettier**: Add files to `.prettierignore`

## Dependencies

The following packages are installed as dev dependencies:

- `eslint` (^9) - Core linting engine
- `eslint-config-next` (16.2.3) - Next.js ESLint configuration
- `prettier` (^3.8.2) - Code formatter
- `husky` (^9.1.7) - Git hooks manager
- `lint-staged` (^16.4.0) - Run linters on staged files

## Best Practices

1. **Never commit without running checks**: The pre-commit hook ensures this automatically
2. **Fix linting errors immediately**: Don't accumulate technical debt
3. **Use consistent formatting**: Let Prettier handle it automatically
4. **Follow TypeScript best practices**: Avoid `any`, use proper types
5. **Keep configuration in sync**: Update this document when changing tool configurations

## Related Documentation

- [ESLint Documentation](https://eslint.org/docs/latest/)
- [Prettier Documentation](https://prettier.io/docs/en/)
- [Husky Documentation](https://typicode.github.io/husky/)
- [EditorConfig Documentation](https://editorconfig.org/)
