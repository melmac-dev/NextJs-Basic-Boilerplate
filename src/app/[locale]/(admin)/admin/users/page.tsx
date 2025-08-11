import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

interface UsersPageProps {
	params: Promise<{ locale: string }>;
}

export const metadata: Metadata = {
	title: 'User Management',
	description: 'Manage users, roles, and permissions',
};

export default async function UsersPage({ params }: UsersPageProps) {
	const { locale } = await params;
	setRequestLocale(locale);

	const users = [
		{
			id: 1,
			name: 'John Doe',
			email: 'john.doe@example.com',
			role: 'Admin',
			status: 'Active',
			lastLogin: '2024-01-15',
		},
		{
			id: 2,
			name: 'Jane Smith',
			email: 'jane.smith@example.com',
			role: 'User',
			status: 'Active',
			lastLogin: '2024-01-14',
		},
		{
			id: 3,
			name: 'Mike Wilson',
			email: 'mike.wilson@example.com',
			role: 'User',
			status: 'Inactive',
			lastLogin: '2024-01-10',
		},
		{
			id: 4,
			name: 'Sarah Jones',
			email: 'sarah.jones@example.com',
			role: 'Moderator',
			status: 'Active',
			lastLogin: '2024-01-15',
		},
	];

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">User Management</h1>
					<p className="mt-2 text-gray-600 dark:text-gray-400">
						Manage user accounts, roles, and permissions.
					</p>
				</div>
				<Button>Add New User</Button>
			</div>

			{/* Filters */}
			<Card className="p-6">
				<div className="flex flex-wrap gap-4">
					<div className="min-w-[200px] flex-1">
						<label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
							Search Users
						</label>
						<input
							type="text"
							placeholder="Search by name or email..."
							className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
						/>
					</div>
					<div>
						<label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
							Role
						</label>
						<select className="block rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800">
							<option value="">All Roles</option>
							<option value="admin">Admin</option>
							<option value="moderator">Moderator</option>
							<option value="user">User</option>
						</select>
					</div>
					<div>
						<label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
							Status
						</label>
						<select className="block rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800">
							<option value="">All Status</option>
							<option value="active">Active</option>
							<option value="inactive">Inactive</option>
						</select>
					</div>
				</div>
			</Card>

			{/* Users Table */}
			<Card>
				<div className="overflow-hidden">
					<table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
						<thead className="bg-gray-50 dark:bg-gray-800">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
									User
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
									Role
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
									Last Login
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
							{users.map(user => (
								<tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
									<td className="px-6 py-4 whitespace-nowrap">
										<div className="flex items-center">
											<div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
												{user.name.charAt(0)}
											</div>
											<div className="ml-4">
												<div className="text-sm font-medium text-gray-900 dark:text-gray-100">
													{user.name}
												</div>
												<div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
											</div>
										</div>
									</td>
									<td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900 dark:text-gray-100">
										<span
											className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
												user.role === 'Admin'
													? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
													: user.role === 'Moderator'
														? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
														: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
											}`}
										>
											{user.role}
										</span>
									</td>
									<td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900 dark:text-gray-100">
										<span
											className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
												user.status === 'Active'
													? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
													: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
											}`}
										>
											{user.status}
										</span>
									</td>
									<td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
										{user.lastLogin}
									</td>
									<td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
										<div className="flex space-x-2">
											<button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
												Edit
											</button>
											<button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
												Delete
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	);
}
