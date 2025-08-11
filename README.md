This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Development Scripts

This project includes several development scripts for code quality and consistency:

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Code formatting with Prettier
npm run format              # Format all files
npm run format:check        # Check if files are formatted

# Linting with ESLint
npm run lint                # Check for linting errors
npm run lint:fix            # Fix linting errors automatically

# Combined checks
npm run check               # Run format check and lint together
```

### Code Formatting

This project uses **Prettier** for consistent code formatting with the following features:

- Automatic import sorting (React → Next.js → Internal → Relative)
- Tailwind CSS class sorting
- Consistent formatting rules across all file types
- Integration with ESLint to avoid conflicts

See [`docs/PRETTIER.md`](docs/PRETTIER.md) for detailed configuration and usage.

### VS Code Integration

Recommended VS Code extensions are defined in `.vscode/extensions.json`:

- Prettier - Code formatter
- ESLint
- Tailwind CSS IntelliSense

The workspace is configured for:

- Format on save
- Automatic ESLint fixes
- Import organization

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
