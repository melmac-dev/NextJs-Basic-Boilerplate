import React from 'react';

import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { ToastProvider } from '@/components/ui/ToastProvider';
import { routing } from '@/i18n/routing';
import '@/styles/globals.css';

interface RootLayoutProps {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: RootLayoutProps): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: 'metadata.site' });

	return {
		title: {
			template: t('titleTemplate'),
			default: t('title'),
		},
		description: t('description'),
		keywords: t('keywords'),
		authors: [{ name: t('author') }],
		creator: t('author'),
		publisher: t('author'),
		openGraph: {
			type: 'website',
			locale: locale,
			url: t('url'),
			title: t('title'),
			description: t('description'),
			siteName: t('siteName'),
		},
		twitter: {
			card: 'summary_large_image',
			title: t('title'),
			description: t('description'),
			creator: `@${t('author')}`,
		},
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				'max-video-preview': -1,
				'max-image-preview': 'large',
				'max-snippet': -1,
			},
		},
	};
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
	const { locale } = await params;

	// Ensure that the incoming `locale` is valid
	if (!routing.locales.includes(locale as 'en' | 'de')) {
		notFound();
	}

	// Providing all messages to the client
	// side is the easiest way to get started
	const messages = await getMessages();

	return (
		<html lang={locale} suppressHydrationWarning>
			<head />
			<body className="bg-background min-h-screen font-sans antialiased" cz-shortcut-listen="true">
				<NextIntlClientProvider messages={messages}>
					<ToastProvider>{children}</ToastProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
