# Error Handling System

This project includes a comprehensive error handling system with multiple components and patterns for managing errors effectively in your React/Next.js application.

## Components

### 1. ErrorMessage Component

A flexible component for displaying error messages with different variants and styles.

```tsx
import ErrorMessage from '@/components/ui/ErrorMessage';

// Basic usage
<ErrorMessage message="Something went wrong" />

// With title and variant
<ErrorMessage
  title="Validation Error"
  message="Please fill in all required fields"
  variant="warning"
  dismissible
  onDismiss={() => handleDismiss()}
/>
```

**Props:**

-   `message?: string` - The error message to display
-   `error?: Error | { message: string }` - Error object with message property
-   `title?: string` - Title for the error (optional)
-   `variant?: 'default' | 'destructive' | 'warning' | 'info'` - Visual variant
-   `size?: 'sm' | 'md' | 'lg'` - Size of the error message
-   `showIcon?: boolean` - Whether to show an icon (default: true)
-   `dismissible?: boolean` - Whether the error can be dismissed
-   `onDismiss?: () => void` - Callback when error is dismissed
-   `bordered?: boolean` - Whether to show in a bordered container

### 2. ErrorBoundary Component

A React Error Boundary component that catches JavaScript errors anywhere in the component tree.

```tsx
import ErrorBoundary from '@/components/ui/ErrorBoundary';

<ErrorBoundary
	showErrorDetails={process.env.NODE_ENV === 'development'}
	onError={(error, errorInfo) => {
		// Log error to monitoring service
		console.error('Error caught by boundary:', error);
	}}
>
	<YourComponent />
</ErrorBoundary>;
```

**Props:**

-   `children: ReactNode` - Components to wrap
-   `fallback?: (error: Error, errorInfo: ErrorInfo) => ReactNode` - Custom fallback UI
-   `onError?: (error: Error, errorInfo: ErrorInfo) => void` - Error callback
-   `showErrorDetails?: boolean` - Show detailed error info in development

### 3. ToastProvider & useToast Hook

A toast notification system for displaying temporary error messages.

```tsx
// Provider setup (already included in layout)
import { ToastProvider } from '@/components/ui/ToastProvider';

<ToastProvider position='top-right' maxToasts={5}>
	<App />
</ToastProvider>;

// Usage in components
import { useToast } from '@/components/ui/ToastProvider';

function MyComponent() {
	const { showError, showWarning, showInfo } = useToast();

	const handleError = () => {
		showError('Operation failed!', 'Error', 5000);
	};

	return <button onClick={handleError}>Trigger Error</button>;
}
```

**useToast Hook Methods:**

-   `showError(message, title?, duration?)` - Show error toast
-   `showWarning(message, title?, duration?)` - Show warning toast
-   `showInfo(message, title?, duration?)` - Show info toast
-   `addToast(toast)` - Add custom toast
-   `removeToast(id)` - Remove specific toast
-   `clearAllToasts()` - Clear all toasts

### 4. useErrorHandler Hook

A custom hook for managing error state in components.

```tsx
import { useErrorHandler } from '@/hooks/useErrorHandler';

function MyComponent() {
	const { error, hasError, setError, clearError, withErrorHandling } = useErrorHandler();

	const fetchData = async () => {
		const result = await withErrorHandling(async () => {
			const response = await fetch('/api/data');
			if (!response.ok) throw new Error('Failed to fetch');
			return response.json();
		});

		if (result) {
			// Success - use the result
			console.log('Data:', result);
		}
		// Error is automatically handled and stored in error state
	};

	return (
		<div>
			{hasError && (
				<ErrorMessage
					message={typeof error === 'string' ? error : error?.message}
					dismissible
					onDismiss={clearError}
				/>
			)}
			<button onClick={fetchData}>Fetch Data</button>
		</div>
	);
}
```

**Hook Methods:**

-   `error: Error | string | null` - Current error state
-   `hasError: boolean` - Whether there's an active error
-   `setError(error)` - Set an error manually
-   `clearError()` - Clear the current error
-   `handleError(error)` - Handle any error type
-   `withErrorHandling(operation)` - Wrapper for async operations

## Error Handling Patterns

### 1. Form Validation Errors

```tsx
function ContactForm() {
	const [errors, setErrors] = useState<Record<string, string>>({});

	const validateForm = (data: FormData) => {
		const newErrors: Record<string, string> = {};

		if (!data.email) {
			newErrors.email = 'Email is required';
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	return (
		<form>
			<input type='email' name='email' />
			{errors.email && <ErrorMessage message={errors.email} variant='warning' size='sm' />}
		</form>
	);
}
```

### 2. API Error Handling

```tsx
function DataComponent() {
	const { error, withErrorHandling } = useErrorHandler();
	const { showError } = useToast();
	const [data, setData] = useState(null);

	const fetchData = async () => {
		const result = await withErrorHandling(async () => {
			const response = await fetch('/api/data');

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.message || 'Failed to fetch data');
			}

			return response.json();
		});

		if (result) {
			setData(result);
		} else {
			// Show toast notification for API errors
			showError('Failed to load data. Please try again.');
		}
	};

	return (
		<div>
			{error && <ErrorMessage error={error} variant='destructive' title='API Error' />}
			<button onClick={fetchData}>Load Data</button>
		</div>
	);
}
```

### 3. Global Error Handling

The ErrorBoundary component is already set up in your root layout to catch any unhandled React errors:

```tsx
// This is already configured in your layout.tsx
<ErrorBoundary showErrorDetails={process.env.NODE_ENV === 'development'}>
	<ToastProvider>
		<Header />
		<main>{children}</main>
		<Footer />
	</ToastProvider>
</ErrorBoundary>
```

### 4. Async Operation Error Handling

```tsx
function AsyncComponent() {
	const { withErrorHandling } = useErrorHandler();
	const [loading, setLoading] = useState(false);

	const handleAsyncOperation = async () => {
		setLoading(true);

		const result = await withErrorHandling(async () => {
			// Simulate async operation
			await new Promise((resolve) => setTimeout(resolve, 2000));

			// Simulate potential error
			if (Math.random() > 0.5) {
				throw new Error('Random error occurred');
			}

			return 'Success!';
		});

		setLoading(false);

		if (result) {
			console.log('Operation completed:', result);
		}
	};

	return (
		<button onClick={handleAsyncOperation} disabled={loading}>
			{loading ? 'Processing...' : 'Start Operation'}
		</button>
	);
}
```

## Testing Error Handling

Visit `/errors` to see interactive examples of all error handling patterns and components in action.

## Best Practices

1. **Use ErrorBoundary** for catching unhandled React errors
2. **Use useErrorHandler** for managing error state in components
3. **Use Toast notifications** for temporary error messages that don't block the UI
4. **Use ErrorMessage** for persistent errors that need user attention
5. **Always provide meaningful error messages** to help users understand what went wrong
6. **Test error scenarios** regularly to ensure proper error handling
7. **Log errors** to monitoring services in production
8. **Provide recovery options** when possible (retry buttons, alternative actions)

## Integration

The error handling system is already integrated into your application:

-   **ErrorBoundary** wraps your entire app in `layout.tsx`
-   **ToastProvider** provides global toast notifications
-   **Error examples** are available at `/errors` route
-   **Navigation** includes link to error examples

You can now use these components throughout your application for consistent error handling.
