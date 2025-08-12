import React from 'react';

import AdminHeader from '@/components/layout/AdminHeader';
import AdminSidebar from '@/components/layout/AdminSidebar';

interface AdminLayoutProps {
	children: React.ReactNode;
}

/**
 * Layout for admin/dashboard pages
 * Includes admin header, sidebar navigation, and main content area
 */
export default function AdminLayout({ children }: AdminLayoutProps) {
	return (
		<div className="flex h-screen bg-gray-50 dark:bg-gray-900">
			{/* Sidebar */}
			<AdminSidebar />

			{/* Main content area */}
			<div className="flex flex-1 flex-col overflow-hidden">
				{/* Admin Header */}
				<AdminHeader />

				{/* Main content */}
				<main className="flex-1 overflow-auto bg-white p-6 dark:bg-gray-800">
					<div className="mx-auto max-w-7xl">{children}</div>
				</main>
			</div>
		</div>
	);
}
