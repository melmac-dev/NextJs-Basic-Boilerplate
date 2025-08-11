import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { generateSiteMetadata } from '@/lib/metadata';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import { ToastProvider } from '@/components/ui/ToastProvider';
import '@/styles/globals.css';

const inter = Inter({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-inter',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params;
	return generateSiteMetadata(locale);
}

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	return (
		<html lang={locale} suppressHydrationWarning className={inter.variable}>
			<NextIntlClientProvider>
				<body
					className={`${inter.className} antialiased min-h-screen flex flex-col bg-background text-foreground`}
					cz-shortcut-listen='true'
				>
					<ErrorBoundary showErrorDetails={process.env.NODE_ENV === 'development'}>
						<ToastProvider position='top-right' maxToasts={5}>
							<Header />
							<main className='flex-grow'>{children}</main>
							<Footer />
						</ToastProvider>
					</ErrorBoundary>
				</body>
			</NextIntlClientProvider>
		</html>
	);
}
