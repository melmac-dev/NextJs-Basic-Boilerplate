import { useCallback, useState } from 'react';

interface UseErrorHandlerReturn {
	/** Current error state */
	error: Error | string | null;
	/** Whether there's an active error */
	hasError: boolean;
	/** Set an error message or Error object */
	setError: (error: Error | string | null) => void;
	/** Clear the current error */
	clearError: () => void;
	/** Handle errors from async operations */
	handleError: (error: unknown) => void;
	/** Wrapper for async operations with automatic error handling */
	withErrorHandling: <T>(operation: () => Promise<T>) => Promise<T | null>;
}

/**
 * Hook for managing error state in components
 * Provides utilities for setting, clearing, and handling errors
 */
export const useErrorHandler = (): UseErrorHandlerReturn => {
	const [error, setErrorState] = useState<Error | string | null>(null);

	const setError = useCallback((error: Error | string | null) => {
		setErrorState(error);
	}, []);

	const clearError = useCallback(() => {
		setErrorState(null);
	}, []);

	const handleError = useCallback((error: unknown) => {
		if (error instanceof Error) {
			setErrorState(error);
		} else if (typeof error === 'string') {
			setErrorState(error);
		} else {
			setErrorState(new Error('An unknown error occurred'));
		}
	}, []);

	const withErrorHandling = useCallback(
		async <T>(operation: () => Promise<T>): Promise<T | null> => {
			try {
				clearError();
				return await operation();
			} catch (error) {
				handleError(error);
				return null;
			}
		},
		[clearError, handleError]
	);

	return {
		error,
		hasError: error !== null,
		setError,
		clearError,
		handleError,
		withErrorHandling,
	};
};
