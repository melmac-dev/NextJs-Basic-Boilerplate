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
				<div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
					<div className="w-full max-w-md">
						<ErrorMessage
							title="Something went wrong"
							message={this.state.error.message}
							variant="destructive"
							size="lg"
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
							<div className="mt-4 rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
								<h4 className="mb-2 font-medium text-gray-900 dark:text-gray-100">
									Error Details:
								</h4>
								<pre className="overflow-auto text-xs text-gray-600 dark:text-gray-400">
									{this.state.error.stack}
								</pre>
								{this.state.errorInfo && (
									<>
										<h4 className="mt-4 mb-2 font-medium text-gray-900 dark:text-gray-100">
											Component Stack:
										</h4>
										<pre className="overflow-auto text-xs text-gray-600 dark:text-gray-400">
											{this.state.errorInfo.componentStack}
										</pre>
									</>
								)}
							</div>
						)}

						<div className="mt-6 text-center">
							<button
								onClick={() => window.location.reload()}
								className="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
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
