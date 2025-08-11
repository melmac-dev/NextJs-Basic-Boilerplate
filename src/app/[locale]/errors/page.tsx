import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import ErrorExamples from '../../../components/examples/ErrorExamples';

interface ErrorPageProps {
	params: Promise<{ locale: string }>;
}

export const metadata: Metadata = {
	title: 'Error Handling Examples',
	description: 'Demonstration of error handling components and patterns',
};

export default async function ErrorPage({ params }: ErrorPageProps) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="container mx-auto px-4 py-8">
			<ErrorExamples />
		</div>
	);
}
