'use client';

import React, { useState } from 'react';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const AdminSidebar: React.FC = () => {
	const [isCollapsed, setIsCollapsed] = useState(false);
	const pathname = usePathname();
	const t = useTranslations('admin');

	const menuItems = [
		{
			href: '/admin',
			label: t('navigation.dashboard'),
			icon: (
				<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
					/>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z"
					/>
				</svg>
			),
		},
		{
			href: '/admin/users',
			label: t('navigation.users'),
			icon: (
				<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
					/>
				</svg>
			),
		},
		{
			href: '/admin/settings',
			label: t('navigation.settings'),
			icon: (
				<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
					/>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
					/>
				</svg>
			),
		},
		{
			href: '/admin/analytics',
			label: t('navigation.analytics'),
			icon: (
				<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
					/>
				</svg>
			),
		},
	];

	return (
		<aside
			className={`bg-background border-border/40 flex h-full flex-col border-r transition-all duration-200 ${
				isCollapsed ? 'w-16' : 'w-64'
			}`}
		>
			{/* Sidebar header */}
			<div className="border-border/40 flex h-16 items-center border-b px-4">
				<div className="flex items-center space-x-2">
					<div className="bg-primary-600 flex h-8 w-8 items-center justify-center rounded text-white">
						<svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
							<path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z" />
						</svg>
					</div>
					{!isCollapsed && <span className="text-foreground text-lg font-semibold">Admin</span>}
				</div>
				<button
					onClick={() => setIsCollapsed(!isCollapsed)}
					className="hover:bg-muted ml-auto rounded p-1 transition-colors"
				>
					<svg
						className={`h-4 w-4 transition-transform ${isCollapsed ? 'rotate-180' : ''}`}
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M15 19l-7-7 7-7"
						/>
					</svg>
				</button>
			</div>

			{/* Navigation menu */}
			<nav className="flex-1 space-y-1 p-4">
				{menuItems.map(item => (
					<Link
						key={item.href}
						href={item.href}
						className={`hover:bg-muted hover:text-foreground group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors ${
							pathname === item.href
								? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20'
								: 'text-muted-foreground'
						}`}
					>
						<span className="mr-3 flex-shrink-0">{item.icon}</span>
						{!isCollapsed && <span>{item.label}</span>}
					</Link>
				))}
			</nav>

			{/* Sidebar footer */}
			<div className="border-border/40 border-t p-4">
				<Link
					href="/"
					className="hover:bg-muted hover:text-foreground text-muted-foreground flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors"
				>
					<svg className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M10 19l-7-7m0 0l7-7m-7 7h18"
						/>
					</svg>
					{!isCollapsed && <span>{t('navigation.backToSite')}</span>}
				</Link>
			</div>
		</aside>
	);
};

export default AdminSidebar;
