'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import ErrorMessage from './ErrorMessage';

interface ErrorBoundaryProps {
	children: ReactNode;
	/** Custom fallback component to render on error */
	fallback?: (error: Error, errorInfo: ErrorInfo) => ReactNode;
	/** Callback when an error occurs */
	onError?: (error: Error, errorInfo: ErrorInfo) => void;
	/** Whether to show detailed error info in development */
	showErrorDetails?: boolean;
}

interface ErrorBoundaryState {
	hasError: boolean;
	error: Error | null;
	errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
	constructor(props: ErrorBoundaryProps) {
		super(props);
		this.state = {
			hasError: false,
			error: null,
			errorInfo: null,
		};
	}

	static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
		return {
			hasError: true,
			error,
		};
	}

	componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		this.setState({
			error,
			errorInfo,
		});

		// Call the onError callback if provided
		this.props.onError?.(error, errorInfo);

		// Log error in development
		if (process.env.NODE_ENV === 'development') {
			console.error('ErrorBoundary caught an error:', error, errorInfo);
		}
	}

	render() {
		if (this.state.hasError && this.state.error) {
			// Use custom fallback if provided
			if (this.props.fallback) {
				return this.props.fallback(this.state.error, this.state.errorInfo!);
			}

			// Default error UI
			return (
				<div className='min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4'>
					<div className='max-w-md w-full'>
						<ErrorMessage
							title='Something went wrong'
							message={this.state.error.message}
							variant='destructive'
							size='lg'
							bordered={true}
							dismissible={true}
							onDismiss={() => {
								this.setState({
									hasError: false,
									error: null,
									errorInfo: null,
								});
							}}
						/>

						{this.props.showErrorDetails && process.env.NODE_ENV === 'development' && (
							<div className='mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg'>
								<h4 className='font-medium text-gray-900 dark:text-gray-100 mb-2'>Error Details:</h4>
								<pre className='text-xs text-gray-600 dark:text-gray-400 overflow-auto'>
									{this.state.error.stack}
								</pre>
								{this.state.errorInfo && (
									<>
										<h4 className='font-medium text-gray-900 dark:text-gray-100 mt-4 mb-2'>
											Component Stack:
										</h4>
										<pre className='text-xs text-gray-600 dark:text-gray-400 overflow-auto'>
											{this.state.errorInfo.componentStack}
										</pre>
									</>
								)}
							</div>
						)}

						<div className='mt-6 text-center'>
							<button
								onClick={() => window.location.reload()}
								className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200'
							>
								Reload Page
							</button>
						</div>
					</div>
				</div>
			);
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
