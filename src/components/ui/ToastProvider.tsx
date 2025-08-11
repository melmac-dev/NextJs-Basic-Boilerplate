'use client';

import React, { ReactNode, createContext, useCallback, useContext, useState } from 'react';

import ErrorMessage from './ErrorMessage';

interface Toast {
	id: string;
	message: string;
	title?: string;
	variant?: 'default' | 'destructive' | 'warning' | 'info';
	duration?: number;
	dismissible?: boolean;
}

interface ToastContextType {
	toasts: Toast[];
	addToast: (toast: Omit<Toast, 'id'>) => void;
	removeToast: (id: string) => void;
	clearAllToasts: () => void;
	// Convenience methods for different types
	showError: (message: string, title?: string, duration?: number) => void;
	showWarning: (message: string, title?: string, duration?: number) => void;
	showInfo: (message: string, title?: string, duration?: number) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
	const context = useContext(ToastContext);
	if (!context) {
		throw new Error('useToast must be used within a ToastProvider');
	}
	return context;
};

interface ToastProviderProps {
	children: ReactNode;
	/** Maximum number of toasts to show at once */
	maxToasts?: number;
	/** Default position for toasts */
	position?:
		| 'top-right'
		| 'top-left'
		| 'bottom-right'
		| 'bottom-left'
		| 'top-center'
		| 'bottom-center';
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
	children,
	maxToasts = 5,
	position = 'top-right',
}) => {
	const [toasts, setToasts] = useState<Toast[]>([]);

	const generateId = () => Math.random().toString(36).substr(2, 9);

	const removeToast = useCallback((id: string) => {
		setToasts(prev => prev.filter(toast => toast.id !== id));
	}, []);

	const addToast = useCallback(
		(toast: Omit<Toast, 'id'>) => {
			const id = generateId();
			const newToast: Toast = {
				id,
				duration: 5000,
				dismissible: true,
				...toast,
			};

			setToasts(prev => {
				const updated = [...prev, newToast];
				// Remove excess toasts if we exceed maxToasts
				return updated.slice(-maxToasts);
			});

			// Auto-remove toast after duration
			if (newToast.duration && newToast.duration > 0) {
				setTimeout(() => {
					setToasts(prev => prev.filter(toast => toast.id !== id));
				}, newToast.duration);
			}
		},
		[maxToasts]
	);

	const clearAllToasts = useCallback(() => {
		setToasts([]);
	}, []);

	const showError = useCallback(
		(message: string, title?: string, duration?: number) => {
			addToast({
				message,
				title,
				variant: 'destructive',
				duration,
			});
		},
		[addToast]
	);

	const showWarning = useCallback(
		(message: string, title?: string, duration?: number) => {
			addToast({
				message,
				title,
				variant: 'warning',
				duration,
			});
		},
		[addToast]
	);

	const showInfo = useCallback(
		(message: string, title?: string, duration?: number) => {
			addToast({
				message,
				title,
				variant: 'info',
				duration,
			});
		},
		[addToast]
	);

	const getPositionClasses = () => {
		switch (position) {
			case 'top-left':
				return 'top-4 left-4';
			case 'top-center':
				return 'top-4 left-1/2 transform -translate-x-1/2';
			case 'top-right':
				return 'top-4 right-4';
			case 'bottom-left':
				return 'bottom-4 left-4';
			case 'bottom-center':
				return 'bottom-4 left-1/2 transform -translate-x-1/2';
			case 'bottom-right':
				return 'bottom-4 right-4';
			default:
				return 'top-4 right-4';
		}
	};

	return (
		<ToastContext.Provider
			value={{
				toasts,
				addToast,
				removeToast,
				clearAllToasts,
				showError,
				showWarning,
				showInfo,
			}}
		>
			{children}

			{/* Toast Container */}
			<div className={`fixed z-50 ${getPositionClasses()}`}>
				<div className="w-full max-w-sm space-y-2">
					{toasts.map(toast => (
						<div
							key={toast.id}
							className="transform transition-all duration-300 ease-in-out"
							style={{
								animation: 'slideInFromRight 0.3s ease-out',
							}}
						>
							<ErrorMessage
								message={toast.message}
								title={toast.title}
								variant={toast.variant}
								dismissible={toast.dismissible}
								onDismiss={() => removeToast(toast.id)}
								className="shadow-lg"
							/>
						</div>
					))}
				</div>
			</div>

			<style jsx>{`
				@keyframes slideInFromRight {
					from {
						transform: translateX(100%);
						opacity: 0;
					}
					to {
						transform: translateX(0);
						opacity: 1;
					}
				}
			`}</style>
		</ToastContext.Provider>
	);
};
