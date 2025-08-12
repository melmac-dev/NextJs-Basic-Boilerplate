import React from 'react';

import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

interface PublicLayoutProps {
	children: React.ReactNode;
}

/**
 * Layout for public pages (home, about, contact, etc.)
 * Includes the main header and footer navigation
 */
export default function PublicLayout({ children }: PublicLayoutProps) {
	return (
		<>
			<Header />
			<main className="flex-grow">{children}</main>
			<Footer />
		</>
	);
}
