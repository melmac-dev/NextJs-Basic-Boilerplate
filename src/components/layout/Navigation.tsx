'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavigationProps {
	className?: string;
	orientation?: 'horizontal' | 'vertical';
}

const Navigation: React.FC<NavigationProps> = ({ className = '', orientation = 'horizontal' }) => {
	const t = useTranslations('navigation');
	const pathname = usePathname();

	const navigationItems = [
		{ href: '/', label: 'Home' },
		{ href: '/about', label: t('menu.about') },
		{ href: '/contact', label: t('menu.contact') },
		{ href: '/errors', label: 'Error Examples' },
	];

	const linkClasses =
		orientation === 'horizontal'
			? 'text-sm font-medium transition-colors duration-200 hover:text-primary-600 relative group'
			: 'block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200';

	const containerClasses = orientation === 'horizontal' ? 'flex items-center space-x-6' : 'space-y-1';

	return (
		<nav className={`${containerClasses} ${className}`}>
			{navigationItems.map((item) => {
				const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

				return (
					<Link
						key={item.href}
						href={item.href}
						className={`
							${linkClasses}
							${
								orientation === 'horizontal'
									? isActive
										? 'text-primary-600'
										: 'text-muted-foreground'
									: isActive
									? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
									: 'text-muted-foreground hover:text-foreground hover:bg-muted'
							}
						`}
					>
						{item.label}
						{orientation === 'horizontal' && (
							<span
								className={`
								absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 
								transition-all duration-200 group-hover:w-full
								${isActive ? 'w-full' : ''}
							`}
							/>
						)}
					</Link>
				);
			})}
		</nav>
	);
};

export default Navigation;
