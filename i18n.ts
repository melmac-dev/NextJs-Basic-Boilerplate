import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'de'];

export default getRequestConfig(async ({ locale }) => {
	const selectedLocale = typeof locale === 'string' ? locale : locales[0];
	if (!locales.includes(selectedLocale)) notFound();

	return {
		messages: (await import(`./locales/${selectedLocale}.json`)).default,
		locale: selectedLocale,
	};
});
