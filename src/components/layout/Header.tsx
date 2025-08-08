import React from 'react';
import Navigation from './Navigation';

const Header: React.FC = () => {
	return (
		<header className='bg-gradient-to-r from-blue-600 to-purple-700 shadow-lg'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between py-4'>
					<div className='flex items-center space-x-3'>
						<h1 className='text-2xl font-bold text-white'>Jaco Football</h1>
					</div>
					<Navigation />
				</div>
			</div>
		</header>
	);
};

export default Header;
