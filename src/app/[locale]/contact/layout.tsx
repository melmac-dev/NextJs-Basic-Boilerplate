import { Metadata } from 'next';

import { generateLocalizedMetadata } from '@/lib/metadata';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return generateLocalizedMetadata(locale, 'contact.metadata');
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
	return children;
}
