import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import Card from '@/components/ui/Card';

interface AdminDashboardProps {
	params: Promise<{ locale: string }>;
}

export const metadata: Metadata = {
	title: 'Admin Dashboard',
	description: 'Admin dashboard overview and statistics',
};

export default async function AdminDashboard({ params }: AdminDashboardProps) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard Overview</h1>
				<p className="mt-2 text-gray-600 dark:text-gray-400">
					Welcome to your admin dashboard. Here&apos;s an overview of your system.
				</p>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
				<Card className="p-6">
					<div className="flex items-center">
						<div className="flex-shrink-0">
							<div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-500 text-white">
								<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
									/>
								</svg>
							</div>
						</div>
						<div className="ml-5 w-0 flex-1">
							<dl>
								<dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">
									Total Users
								</dt>
								<dd className="text-lg font-semibold text-gray-900 dark:text-gray-100">1,245</dd>
							</dl>
						</div>
					</div>
				</Card>

				<Card className="p-6">
					<div className="flex items-center">
						<div className="flex-shrink-0">
							<div className="flex h-8 w-8 items-center justify-center rounded-md bg-green-500 text-white">
								<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
									/>
								</svg>
							</div>
						</div>
						<div className="ml-5 w-0 flex-1">
							<dl>
								<dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">
									Revenue
								</dt>
								<dd className="text-lg font-semibold text-gray-900 dark:text-gray-100">$24,780</dd>
							</dl>
						</div>
					</div>
				</Card>

				<Card className="p-6">
					<div className="flex items-center">
						<div className="flex-shrink-0">
							<div className="flex h-8 w-8 items-center justify-center rounded-md bg-yellow-500 text-white">
								<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
									/>
								</svg>
							</div>
						</div>
						<div className="ml-5 w-0 flex-1">
							<dl>
								<dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">
									Growth
								</dt>
								<dd className="text-lg font-semibold text-gray-900 dark:text-gray-100">+12.5%</dd>
							</dl>
						</div>
					</div>
				</Card>

				<Card className="p-6">
					<div className="flex items-center">
						<div className="flex-shrink-0">
							<div className="flex h-8 w-8 items-center justify-center rounded-md bg-purple-500 text-white">
								<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							</div>
						</div>
						<div className="ml-5 w-0 flex-1">
							<dl>
								<dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">
									Active Sessions
								</dt>
								<dd className="text-lg font-semibold text-gray-900 dark:text-gray-100">892</dd>
							</dl>
						</div>
					</div>
				</Card>
			</div>

			{/* Recent Activity */}
			<Card className="p-6">
				<h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-gray-100">
					Recent Activity
				</h3>
				<div className="space-y-4">
					{[
						{ action: 'New user registered', time: '2 minutes ago', user: 'john.doe@example.com' },
						{ action: 'Payment received', time: '15 minutes ago', user: 'jane.smith@example.com' },
						{
							action: 'Support ticket created',
							time: '1 hour ago',
							user: 'mike.wilson@example.com',
						},
						{
							action: 'User profile updated',
							time: '2 hours ago',
							user: 'sarah.jones@example.com',
						},
					].map((activity, index) => (
						<div key={index} className="flex items-center space-x-4">
							<div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
								<div className="h-2 w-2 rounded-full bg-blue-500"></div>
							</div>
							<div className="flex-1">
								<p className="text-sm font-medium text-gray-900 dark:text-gray-100">
									{activity.action}
								</p>
								<p className="text-sm text-gray-500 dark:text-gray-400">
									{activity.user} • {activity.time}
								</p>
							</div>
						</div>
					))}
				</div>
			</Card>
		</div>
	);
}
