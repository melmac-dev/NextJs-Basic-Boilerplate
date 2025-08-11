'use client';

import React from 'react';

import { useTranslations } from 'next-intl';

import ThemeToggle from '@/components/ui/ThemeToggle';

const AdminHeader: React.FC = () => {
	const t = useTranslations('admin');

	return (
		<header className="border-border/40 bg-background/95 supports-[backdrop-filter]:bg-background/60 border-b backdrop-blur">
			<div className="flex h-16 items-center px-6">
				{/* Admin title */}
				<div className="flex items-center space-x-4">
					<h1 className="text-foreground text-xl font-semibold">{t('header.title')}</h1>
				</div>

				{/* Right side actions */}
				<div className="ml-auto flex items-center space-x-4">
					{/* Theme Toggle */}
					<ThemeToggle />

					{/* User menu placeholder */}
					<div className="flex items-center space-x-2">
						<div className="bg-primary-600 flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium text-white">
							A
						</div>
						<span className="text-foreground text-sm font-medium">{t('header.userProfile')}</span>
					</div>
				</div>
			</div>
		</header>
	);
};

export default AdminHeader;
