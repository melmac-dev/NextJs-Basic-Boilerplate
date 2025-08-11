# Prettier Configuration

This project uses Prettier for consistent code formatting across all files. Prettier automatically formats your code according to a consistent style, reducing debates about formatting during code reviews.

## Configuration

The Prettier configuration is located in `.prettierrc` and includes the following settings:

```json
{
	"semi": true,
	"trailingComma": "es5",
	"singleQuote": true,
	"printWidth": 100,
	"tabWidth": 2,
	"useTabs": true,
	"endOfLine": "lf",
	"arrowParens": "avoid",
	"bracketSpacing": true,
	"bracketSameLine": false,
	"jsxSingleQuote": false,
	"quoteProps": "as-needed",
	"plugins": ["@trivago/prettier-plugin-sort-imports", "prettier-plugin-tailwindcss"],
	"importOrder": ["^react", "^next", "^@/(.*)$", "^[./]"],
	"importOrderSeparation": true,
	"importOrderSortSpecifiers": true,
	"tailwindConfig": "./tailwind.config.ts",
	"tailwindFunctions": ["clsx", "cn", "cva"]
}
```

## Key Features

### Code Formatting

- **Semicolons**: Required (`;`)
- **Quotes**: Single quotes for JavaScript/TypeScript, double quotes for JSX
- **Line Width**: 100 characters
- **Indentation**: Tabs (2 spaces width)
- **Line Endings**: LF (Unix style)

### Import Sorting

Imports are automatically sorted in the following order:

1. React imports
2. Next.js imports
3. Internal imports (using `@/` alias)
4. Relative imports (`./ ../`)

### Tailwind CSS

- Automatically sorts Tailwind CSS classes for consistency
- Configured to work with custom functions like `clsx`, `cn`, `cva`

## Available Scripts

### Format Code

```bash
# Format all files
npm run format

# Check if files are formatted correctly (without changing them)
npm run format:check

# Fix ESLint issues
npm run lint:fix

# Run both format check and lint
npm run check
```

## VS Code Integration

The project includes VS Code settings (`.vscode/settings.json`) that:

- Sets Prettier as the default formatter
- Enables format on save
- Enables format on paste
- Runs ESLint fixes on save
- Organizes imports automatically

### Recommended Extensions

The following VS Code extensions are recommended (see `.vscode/extensions.json`):

- **Prettier - Code formatter** (`esbenp.prettier-vscode`)
- **ESLint** (`dbaeumer.vscode-eslint`)
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)

## ESLint Integration

Prettier is integrated with ESLint to:

- Avoid conflicts between formatting rules
- Show formatting issues as ESLint errors
- Allow fixing via ESLint commands

The ESLint configuration extends:

- `prettier` - Disables ESLint rules that conflict with Prettier
- Uses `eslint-plugin-prettier` to run Prettier as an ESLint rule

## File Exclusions

The following files and directories are ignored by Prettier (see `.prettierignore`):

- `node_modules/`
- Build outputs (`.next/`, `out/`, `dist/`)
- Cache directories (`.turbo/`)
- Environment files (`.env*`)
- Log files (`*.log`)
- Package manager lock files
- Generated files

## Workflow Integration

### Pre-commit Hooks (Recommended)

Consider adding a pre-commit hook to automatically format code before commits:

```bash
# Install husky and lint-staged
npm install --save-dev husky lint-staged

# Add to package.json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx,json,css,md}": [
      "prettier --write",
      "git add"
    ],
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "git add"
    ]
  }
}
```

### CI/CD Integration

Add format checking to your CI/CD pipeline:

```yaml
# Example GitHub Actions
- name: Check Prettier formatting
  run: npm run format:check

- name: Run ESLint
  run: npm run lint
```

## Best Practices

1. **Always run format before committing** - Use `npm run format` or set up pre-commit hooks
2. **Use the check command** - Run `npm run check` to verify both formatting and linting
3. **Configure your editor** - Set up VS Code or your preferred editor to format on save
4. **Don't manually format** - Let Prettier handle all formatting automatically
5. **Review the diff** - When Prettier makes changes, review them to understand the formatting rules

## Common Issues

### Import Sorting

If import sorting isn't working, ensure:

- The `@trivago/prettier-plugin-sort-imports` plugin is installed
- The import patterns in `importOrder` match your project structure
- VS Code is using the workspace Prettier configuration

### Tailwind CSS Sorting

If Tailwind classes aren't being sorted:

- Verify `prettier-plugin-tailwindcss` is installed
- Check that `tailwindConfig` points to the correct config file
- Ensure the plugin is loaded after the import sorting plugin

### VS Code Not Formatting

If VS Code isn't formatting automatically:

- Install the Prettier extension
- Check that Prettier is set as the default formatter
- Verify `formatOnSave` is enabled in settings
- Ensure `prettier.requireConfig` is set to `true`

## Customization

To modify the formatting rules:

1. Edit `.prettierrc` with your preferred settings
2. Run `npm run format` to apply changes to all files
3. Commit the configuration and formatted files together

For team projects, discuss formatting preferences as a team and document any deviations from the default configuration.
