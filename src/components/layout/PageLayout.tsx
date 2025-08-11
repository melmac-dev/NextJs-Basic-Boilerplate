import React from 'react';

interface PageLayoutProps {
	children: React.ReactNode;
	title?: string;
	subtitle?: string;
	className?: string;
	maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full';
	spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const PageLayout: React.FC<PageLayoutProps> = ({
	children,
	title,
	subtitle,
	className = '',
	maxWidth = '7xl',
	spacing = 'lg',
}) => {
	const maxWidthClasses = {
		sm: 'max-w-sm',
		md: 'max-w-md',
		lg: 'max-w-lg',
		xl: 'max-w-xl',
		'2xl': 'max-w-2xl',
		'7xl': 'max-w-7xl',
		full: 'max-w-full',
	};

	const spacingClasses = {
		none: '',
		sm: 'py-8',
		md: 'py-12',
		lg: 'py-16 lg:py-20',
		xl: 'py-20 lg:py-28',
	};

	return (
		<div className={`w-full ${spacingClasses[spacing]} ${className}`}>
			<div className={`mx-auto px-4 sm:px-6 lg:px-8 ${maxWidthClasses[maxWidth]}`}>
				{(title || subtitle) && (
					<div className='text-center mb-12 lg:mb-16'>
						{title && (
							<h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 animate-fade-in'>
								{title}
							</h1>
						)}
						{subtitle && (
							<p className='text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto animate-slide-up'>
								{subtitle}
							</p>
						)}
					</div>
				)}
				{children}
			</div>
		</div>
	);
};

export default PageLayout;
