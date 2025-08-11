'use client';

import React, { useState } from 'react';
import ErrorMessage from '../ui/ErrorMessage';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { useToast } from '../ui/ToastProvider';

const ErrorExamples: React.FC = () => {
	const [localError, setLocalError] = useState<string | null>(null);
	const { error, hasError, setError, clearError, withErrorHandling } = useErrorHandler();
	const { showError, showWarning, showInfo } = useToast();

	// Simulate different types of errors
	const simulateApiError = async () => {
		const result = await withErrorHandling(async () => {
			await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate loading
			throw new Error('Failed to fetch data from API');
		});

		if (!result) {
			// Error was handled by withErrorHandling
			console.log('Operation failed, but error was handled');
		}
	};

	const simulateNetworkError = () => {
		setError(new Error('Network connection failed. Please check your internet connection.'));
	};

	const simulateValidationError = () => {
		setLocalError('Please fill in all required fields before submitting.');
	};

	const triggerToastError = () => {
		showError('This is a toast error message', 'Error');
	};

	const triggerToastWarning = () => {
		showWarning('This is a warning message', 'Warning');
	};

	const triggerToastInfo = () => {
		showInfo('This is an info message', 'Information');
	};

	const triggerComponentError = () => {
		// This will be caught by ErrorBoundary
		throw new Error('Component error for demonstration');
	};

	return (
		<div className='max-w-4xl mx-auto p-6 space-y-8'>
			<div>
				<h1 className='text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2'>Error Handling Examples</h1>
				<p className='text-gray-600 dark:text-gray-400'>
					Demonstration of different error handling patterns and components.
				</p>
			</div>

			{/* Local Error State */}
			<section className='space-y-4'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>Local Error State</h2>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
					<div>
						<button
							onClick={simulateValidationError}
							className='w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors'
						>
							Trigger Local Error
						</button>
					</div>
					<div>
						<button
							onClick={() => setLocalError(null)}
							className='w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors'
						>
							Clear Local Error
						</button>
					</div>
				</div>
				{localError && (
					<ErrorMessage
						message={localError}
						variant='warning'
						dismissible
						onDismiss={() => setLocalError(null)}
					/>
				)}
			</section>

			{/* Hook-based Error Handling */}
			<section className='space-y-4'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>Hook-based Error Handling</h2>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
					<button
						onClick={simulateApiError}
						className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
					>
						Simulate API Error
					</button>
					<button
						onClick={simulateNetworkError}
						className='px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors'
					>
						Simulate Network Error
					</button>
					<button
						onClick={clearError}
						className='px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors'
					>
						Clear Hook Error
					</button>
				</div>
				{hasError && error && (
					<ErrorMessage
						message={typeof error === 'string' ? error : error.message}
						variant='destructive'
						dismissible
						onDismiss={clearError}
					/>
				)}
			</section>

			{/* Toast Notifications */}
			<section className='space-y-4'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>Toast Notifications</h2>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
					<button
						onClick={triggerToastError}
						className='px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors'
					>
						Show Error Toast
					</button>
					<button
						onClick={triggerToastWarning}
						className='px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors'
					>
						Show Warning Toast
					</button>
					<button
						onClick={triggerToastInfo}
						className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
					>
						Show Info Toast
					</button>
				</div>
			</section>

			{/* Error Message Variants */}
			<section className='space-y-4'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>Error Message Variants</h2>
				<div className='space-y-4'>
					<ErrorMessage
						message='This is a default error message'
						variant='default'
						title='Default Error'
						showIcon={true}
					/>
					<ErrorMessage
						message='This is a destructive error message'
						variant='destructive'
						title='Critical Error'
						showIcon={true}
					/>
					<ErrorMessage
						message='This is a warning message'
						variant='warning'
						title='Warning'
						showIcon={true}
					/>
					<ErrorMessage
						message='This is an info message'
						variant='info'
						title='Information'
						showIcon={true}
					/>
				</div>
			</section>

			{/* Error Message Sizes */}
			<section className='space-y-4'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>Error Message Sizes</h2>
				<div className='space-y-4'>
					<ErrorMessage message='Small error message' variant='default' size='sm' title='Small' />
					<ErrorMessage message='Medium error message' variant='default' size='md' title='Medium' />
					<ErrorMessage message='Large error message' variant='default' size='lg' title='Large' />
				</div>
			</section>

			{/* Error Boundary Test */}
			<section className='space-y-4'>
				<h2 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>Error Boundary Test</h2>
				<p className='text-gray-600 dark:text-gray-400 text-sm'>
					This button will throw an error that should be caught by the ErrorBoundary component.
				</p>
				<button
					onClick={triggerComponentError}
					className='px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors'
				>
					Trigger Component Error
				</button>
			</section>
		</div>
	);
};

export default ErrorExamples;
