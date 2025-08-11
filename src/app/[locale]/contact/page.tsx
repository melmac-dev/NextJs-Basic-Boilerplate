'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import PageLayout from '@/components/layout/PageLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

// Note: This is a client component due to the form state management
// For metadata, we would need to create a separate server component wrapper
// or handle metadata at the layout level

function ContactPage() {
	const t = useTranslations('contact');
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Handle form submission here
		console.log('Form submitted:', formData);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	return (
		<PageLayout title={t('title')} subtitle={t('description')}>
			<div className='grid grid-cols-1 lg:grid-cols-3 gap-12'>
				{/* Contact Form */}
				<div className='lg:col-span-2'>
					<Card>
						<h2 className='text-2xl font-bold text-foreground mb-6'>{t('form.sendMessage')}</h2>
						<form onSubmit={handleSubmit} className='space-y-6'>
							<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
								<div>
									<label htmlFor='name' className='block text-sm font-medium text-foreground mb-2'>
										{t('form.name')}
									</label>
									<input
										type='text'
										id='name'
										name='name'
										value={formData.name}
										onChange={handleChange}
										required
										className='
											w-full px-4 py-3 rounded-lg border border-border
											bg-background text-foreground
											focus:ring-2 focus:ring-primary-500 focus:border-primary-500
											transition-colors duration-200
										'
										placeholder={t('form.namePlaceholder')}
									/>
								</div>
								<div>
									<label htmlFor='email' className='block text-sm font-medium text-foreground mb-2'>
										{t('form.email')}
									</label>
									<input
										type='email'
										id='email'
										name='email'
										value={formData.email}
										onChange={handleChange}
										required
										className='
											w-full px-4 py-3 rounded-lg border border-border
											bg-background text-foreground
											focus:ring-2 focus:ring-primary-500 focus:border-primary-500
											transition-colors duration-200
										'
										placeholder={t('form.emailPlaceholder')}
									/>
								</div>
							</div>
							<div>
								<label htmlFor='message' className='block text-sm font-medium text-foreground mb-2'>
									{t('form.message')}
								</label>
								<textarea
									id='message'
									name='message'
									value={formData.message}
									onChange={handleChange}
									required
									rows={5}
									className='
										w-full px-4 py-3 rounded-lg border border-border
										bg-background text-foreground
										focus:ring-2 focus:ring-primary-500 focus:border-primary-500
										transition-colors duration-200 resize-vertical
									'
									placeholder={t('form.messagePlaceholder')}
								/>
							</div>
							<Button type='submit' size='lg' className='w-full md:w-auto'>
								{t('form.submit')}
							</Button>
						</form>
					</Card>
				</div>

				{/* Contact Info */}
				<div className='space-y-6'>
					<Card>
						<h3 className='text-lg font-semibold text-foreground mb-4'>Get in Touch</h3>
						<div className='space-y-4'>
							<div className='flex items-start space-x-3'>
								<div className='w-6 h-6 text-primary-600 mt-1'>
									<svg fill='none' stroke='currentColor' viewBox='0 0 24 24'>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
										/>
									</svg>
								</div>
								<div>
									<p className='font-medium text-foreground'>Email</p>
									<p className='text-muted-foreground'>hello@modernapp.com</p>
								</div>
							</div>
							<div className='flex items-start space-x-3'>
								<div className='w-6 h-6 text-primary-600 mt-1'>
									<svg fill='none' stroke='currentColor' viewBox='0 0 24 24'>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
										/>
									</svg>
								</div>
								<div>
									<p className='font-medium text-foreground'>Phone</p>
									<p className='text-muted-foreground'>+1 (234) 567-890</p>
								</div>
							</div>
							<div className='flex items-start space-x-3'>
								<div className='w-6 h-6 text-primary-600 mt-1'>
									<svg fill='none' stroke='currentColor' viewBox='0 0 24 24'>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
										/>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
										/>
									</svg>
								</div>
								<div>
									<p className='font-medium text-foreground'>Office</p>
									<p className='text-muted-foreground'>
										123 Tech Street
										<br />
										San Francisco, CA 94105
									</p>
								</div>
							</div>
						</div>
					</Card>

					<Card variant='gradient'>
						<h3 className='text-lg font-semibold text-foreground mb-4'>Response Time</h3>
						<p className='text-muted-foreground mb-4'>
							We typically respond to all inquiries within 24 hours during business days.
						</p>
						<div className='flex items-center space-x-2 text-sm text-primary-600'>
							<svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
								/>
							</svg>
							<span>Mon-Fri, 9AM-5PM PST</span>
						</div>
					</Card>

					<Card>
						<h3 className='text-lg font-semibold text-foreground mb-4'>Follow Us</h3>
						<div className='flex space-x-4'>
							<a
								href='#'
								className='w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors duration-200'
								aria-label='Twitter'
							>
								<svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
									<path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
								</svg>
							</a>
							<a
								href='#'
								className='w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors duration-200'
								aria-label='GitHub'
							>
								<svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
									<path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
								</svg>
							</a>
							<a
								href='#'
								className='w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors duration-200'
								aria-label='LinkedIn'
							>
								<svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
									<path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
								</svg>
							</a>
						</div>
					</Card>
				</div>
			</div>
		</PageLayout>
	);
}

export default ContactPage;
