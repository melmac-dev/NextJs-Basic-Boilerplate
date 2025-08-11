import React from 'react';

interface ErrorMessageProps {
	/** The error message to display */
	message?: string;
	/** Error object with message property */
	error?: Error | { message: string };
	/** Title for the error (optional) */
	title?: string;
	/** Visual variant of the error message */
	variant?: 'default' | 'destructive' | 'warning' | 'info';
	/** Size of the error message */
	size?: 'sm' | 'md' | 'lg';
	/** Whether to show an icon */
	showIcon?: boolean;
	/** Custom className for styling */
	className?: string;
	/** Whether the error can be dismissed */
	dismissible?: boolean;
	/** Callback when error is dismissed */
	onDismiss?: () => void;
	/** Whether to show the error in a bordered container */
	bordered?: boolean;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
	message,
	error,
	title,
	variant = 'default',
	size = 'md',
	showIcon = true,
	className = '',
	dismissible = false,
	onDismiss,
	bordered = true,
}) => {
	// Extract message from different sources
	const errorMessage = message || error?.message || 'An unknown error occurred';

	// Don't render if no message
	if (!errorMessage) return null;

	const variantClasses = {
		default: {
			container: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200',
			icon: 'text-red-500 dark:text-red-400',
			title: 'text-red-900 dark:text-red-100',
			dismiss: 'text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-200',
		},
		destructive: {
			container: 'bg-red-50 border-red-300 text-red-900 dark:bg-red-950/50 dark:border-red-800 dark:text-red-100',
			icon: 'text-red-600 dark:text-red-400',
			title: 'text-red-900 dark:text-red-100',
			dismiss: 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200',
		},
		warning: {
			container:
				'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-700 dark:text-yellow-200',
			icon: 'text-yellow-500 dark:text-yellow-400',
			title: 'text-yellow-900 dark:text-yellow-100',
			dismiss: 'text-yellow-500 hover:text-yellow-700 dark:text-yellow-400 dark:hover:text-yellow-200',
		},
		info: {
			container:
				'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-700 dark:text-blue-200',
			icon: 'text-blue-500 dark:text-blue-400',
			title: 'text-blue-900 dark:text-blue-100',
			dismiss: 'text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-200',
		},
	};

	const sizeClasses = {
		sm: 'p-3 text-sm',
		md: 'p-4 text-sm',
		lg: 'p-6 text-base',
	};

	const iconSizes = {
		sm: 'h-4 w-4',
		md: 'h-5 w-5',
		lg: 'h-6 w-6',
	};

	const getIcon = () => {
		switch (variant) {
			case 'warning':
				return (
					<svg
						className={`${iconSizes[size]} ${variantClasses[variant].icon}`}
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
						/>
					</svg>
				);
			case 'info':
				return (
					<svg
						className={`${iconSizes[size]} ${variantClasses[variant].icon}`}
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
						/>
					</svg>
				);
			default:
				return (
					<svg
						className={`${iconSizes[size]} ${variantClasses[variant].icon}`}
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
						/>
					</svg>
				);
		}
	};

	const containerClasses = `
		${bordered ? `border rounded-lg ${variantClasses[variant].container}` : variantClasses[variant].container}
		${sizeClasses[size]}
		${className}
	`.trim();

	return (
		<div className={containerClasses} role='alert'>
			<div className='flex'>
				{showIcon && <div className='flex-shrink-0'>{getIcon()}</div>}
				<div className={`${showIcon ? 'ml-3' : ''} flex-1`}>
					{title && <h3 className={`font-medium ${variantClasses[variant].title} mb-1`}>{title}</h3>}
					<div className='text-sm'>{errorMessage}</div>
				</div>
				{dismissible && onDismiss && (
					<div className='ml-auto pl-3'>
						<div className='-mx-1.5 -my-1.5'>
							<button
								type='button'
								onClick={onDismiss}
								className={`
									inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2
									transition-colors duration-200
									${variantClasses[variant].dismiss}
								`}
								aria-label='Dismiss error'
							>
								<svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M6 18L18 6M6 6l12 12'
									/>
								</svg>
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ErrorMessage;
