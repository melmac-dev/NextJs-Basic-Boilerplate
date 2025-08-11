import React from 'react';

interface CardProps {
	children: React.ReactNode;
	className?: string;
	variant?: 'default' | 'outline' | 'ghost' | 'gradient';
	padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
	hover?: boolean;
	shadow?: 'none' | 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
	children,
	className = '',
	variant = 'default',
	padding = 'lg',
	hover = false,
	shadow = 'md',
}) => {
	const variantClasses = {
		default: 'bg-background border border-border',
		outline: 'border-2 border-border bg-transparent',
		ghost: 'bg-muted/50',
		gradient:
			'bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 border border-primary-200 dark:border-primary-800',
	};

	const paddingClasses = {
		none: '',
		sm: 'p-4',
		md: 'p-6',
		lg: 'p-8',
		xl: 'p-12',
	};

	const shadowClasses = {
		none: '',
		sm: 'shadow-sm',
		md: 'shadow-soft',
		lg: 'shadow-medium',
	};

	const hoverClasses = hover ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1' : '';

	return (
		<div
			className={`
				rounded-xl 
				${variantClasses[variant]} 
				${paddingClasses[padding]} 
				${shadowClasses[shadow]} 
				${hoverClasses} 
				${className}
			`}
		>
			{children}
		</div>
	);
};

export default Card;
