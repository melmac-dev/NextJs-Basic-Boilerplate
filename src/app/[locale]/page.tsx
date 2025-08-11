import { useTranslations } from 'next-intl';

import { Metadata } from 'next';

import { generateLocalizedMetadata } from '@/lib/metadata';
import PageLayout from '@/components/layout/PageLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export async function generateMetadata({
	params,
}: {
	params: Promise<{
		locale: string;
	}>;
}): Promise<Metadata> {
	const { locale } = await params;
	return generateLocalizedMetadata(locale, 'home.metadata');
}

export default function HomePage() {
	const t = useTranslations('home');

	return (
		<>
			{' '}
			{/* Hero Section */}
			<PageLayout title={t('title')} subtitle={t('description')} spacing='xl'>
				{' '}
				<div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
					{' '}
					<Button size='lg' href='/about'>
						{' '}
						Learn More{' '}
					</Button>{' '}
					<Button variant='outline' size='lg'>
						{' '}
						View Demo{' '}
					</Button>{' '}
				</div>{' '}
			</PageLayout>{' '}
			{/* Features Section */}
			<PageLayout
				title='Features'
				subtitle='Everything you need to build modern web applications'
				className='bg-muted/30'
			>
				{' '}
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
					{' '}
					<Card hover className='text-center'>
						{' '}
						<div className='w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-6'>
							{' '}
							<svg
								className='w-6 h-6 text-primary-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								{' '}
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M13 10V3L4 14h7v7l9-11h-7z'
								/>{' '}
							</svg>{' '}
						</div>{' '}
						<h3 className='text-xl font-semibold text-foreground mb-3'>Lightning Fast</h3>{' '}
						<p className='text-muted-foreground'>
							{' '}
							Built with Next.js 14 and optimized for performance with modern web standards.{' '}
						</p>{' '}
					</Card>{' '}
					<Card hover className='text-center'>
						{' '}
						<div className='w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-6'>
							{' '}
							<svg
								className='w-6 h-6 text-primary-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								{' '}
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
								/>{' '}
							</svg>{' '}
						</div>{' '}
						<h3 className='text-xl font-semibold text-foreground mb-3'>Developer Friendly</h3>{' '}
						<p className='text-muted-foreground'>
							{' '}
							TypeScript, Tailwind CSS, and modern tooling for the best developer experience.{' '}
						</p>{' '}
					</Card>{' '}
					<Card hover className='text-center'>
						{' '}
						<div className='w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-6'>
							{' '}
							<svg
								className='w-6 h-6 text-primary-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								{' '}
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
								/>{' '}
							</svg>{' '}
						</div>{' '}
						<h3 className='text-xl font-semibold text-foreground mb-3'>Global Ready</h3>{' '}
						<p className='text-muted-foreground'>
							{' '}
							Built-in internationalization support with next-intl for multiple languages.{' '}
						</p>{' '}
					</Card>{' '}
					<Card hover className='text-center'>
						{' '}
						<div className='w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-6'>
							{' '}
							<svg
								className='w-6 h-6 text-primary-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								{' '}
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'
								/>{' '}
							</svg>{' '}
						</div>{' '}
						<h3 className='text-xl font-semibold text-foreground mb-3'>Responsive Design</h3>{' '}
						<p className='text-muted-foreground'>
							{' '}
							Mobile-first design that looks great on all devices and screen sizes.{' '}
						</p>{' '}
					</Card>{' '}
					<Card hover className='text-center'>
						{' '}
						<div className='w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-6'>
							{' '}
							<svg
								className='w-6 h-6 text-primary-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								{' '}
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
								/>{' '}
							</svg>{' '}
						</div>{' '}
						<h3 className='text-xl font-semibold text-foreground mb-3'>Secure & Reliable</h3>{' '}
						<p className='text-muted-foreground'>
							{' '}
							Built with security best practices and modern web standards for reliability.{' '}
						</p>{' '}
					</Card>{' '}
					<Card hover className='text-center'>
						{' '}
						<div className='w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-6'>
							{' '}
							<svg
								className='w-6 h-6 text-primary-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								{' '}
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v1a2 2 0 001 1.732V8a2 2 0 002 2v2a2 2 0 104 0V8a2 2 0 002-2v-.268A2 2 0 0118 5V4a2 2 0 012-2h1a2 2 0 012 2v1a2 2 0 01-2 2h-1a2 2 0 01-2-2V4h-4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z'
								/>{' '}
							</svg>{' '}
						</div>{' '}
						<h3 className='text-xl font-semibold text-foreground mb-3'>Customizable</h3>{' '}
						<p className='text-muted-foreground'>
							{' '}
							Easily customizable components and themes to match your brand identity.{' '}
						</p>{' '}
					</Card>{' '}
				</div>{' '}
			</PageLayout>{' '}
			{/* Call to Action Section */}
			<PageLayout
				title='Ready to Get Started?'
				subtitle='Join thousands of developers building amazing applications'
			>
				{' '}
				<Card variant='gradient' className='text-center max-w-2xl mx-auto'>
					{' '}
					<h3 className='text-2xl font-bold text-foreground mb-4'> Start Building Today </h3>{' '}
					<p className='text-muted-foreground mb-8'>
						{' '}
						Get up and running in minutes with our modern Next.js boilerplate.{' '}
					</p>{' '}
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						{' '}
						<Button size='lg'> Get Started Now </Button>{' '}
						<Button variant='outline' size='lg'>
							{' '}
							View Documentation{' '}
						</Button>{' '}
					</div>{' '}
				</Card>{' '}
			</PageLayout>{' '}
		</>
	);
}
