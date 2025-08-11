import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateLocalizedMetadata(
	locale: string,
	namespace: string
): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace });

	return {
		title: t('title'),
		description: t('description'),
	};
}

export async function generateSiteMetadata(locale: string): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: 'metadata.site' });

	return {
		title: {
			default: t('title'),
			template: t('titleTemplate'),
		},
		description: t('description'),
		keywords: t('keywords')
			.split(',')
			.map((keyword: string) => keyword.trim()),
		authors: [{ name: t('author') }],
		creator: t('author'),
		openGraph: {
			type: 'website',
			locale: t('locale'),
			url: t('url'),
			title: t('title'),
			description: t('description'),
			siteName: t('siteName'),
		},
		twitter: {
			card: 'summary_large_image',
			title: t('title'),
			description: t('description'),
		},
		robots: {
			index: true,
			follow: true,
		},
	};
}
