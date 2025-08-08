import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

const Navigation = async () => {
	const t = await getTranslations('navigation');

	return (
		<nav className='bg-white shadow'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between py-4'>
					<div className='flex items-center space-x-3'>
						<h1 className='text-2xl font-bold text-gray-900'>Jaco Football</h1>
					</div>
					<div className='hidden md:flex space-x-6'>
						<Link
							href='/about'
							className='text-gray-900 hover:text-gray-700 transition-colors duration-200'
						>
							{t('menu.about')}
						</Link>
						<Link
							href='/contact'
							className='text-gray-900 hover:text-gray-700 transition-colors duration-200'
						>
							{t('menu.contact')}
						</Link>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navigation;
