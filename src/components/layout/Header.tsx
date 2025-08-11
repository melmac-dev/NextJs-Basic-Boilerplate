'use client';

import React, { useEffect, useState } from 'react';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import ThemeToggle from '@/components/ui/ThemeToggle';

const Header: React.FC = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const pathname = usePathname();
	const t = useTranslations('navigation');

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		setIsMobileMenuOpen(false);
	}, [pathname]);

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen);
	};

	return (
		<header
			className={`border-border/40 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur transition-all duration-300 ease-in-out ${isScrolled ? 'bg-background/95 shadow-sm' : 'bg-background/80'} `}
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex h-16 items-center justify-between">
					{/* Logo */}
					<div className="flex items-center">
						<Link href="/" className="group flex items-center space-x-2">
							<div className="from-primary-500 to-primary-700 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br">
								<span className="text-sm font-bold text-white">M</span>
							</div>
							<span className="text-foreground group-hover:text-primary-600 text-xl font-semibold transition-colors duration-200">
								ModernApp
							</span>
						</Link>
					</div>

					{/* Desktop Navigation */}
					<div className="hidden items-center space-x-6 md:flex">
						<nav className="flex items-center space-x-6">
							<Link
								href="/"
								className={`hover:text-primary-600 group relative text-sm font-medium transition-colors duration-200 ${pathname === '/' ? 'text-primary-600' : 'text-muted-foreground'} `}
							>
								Home
								<span
									className={`bg-primary-600 absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-200 group-hover:w-full ${pathname === '/' ? 'w-full' : ''} `}
								/>
							</Link>
							<Link
								href="/about"
								className={`hover:text-primary-600 group relative text-sm font-medium transition-colors duration-200 ${pathname.includes('/about') ? 'text-primary-600' : 'text-muted-foreground'} `}
							>
								{t('menu.about')}
								<span
									className={`bg-primary-600 absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-200 group-hover:w-full ${pathname.includes('/about') ? 'w-full' : ''} `}
								/>
							</Link>
							<Link
								href="/contact"
								className={`hover:text-primary-600 group relative text-sm font-medium transition-colors duration-200 ${pathname.includes('/contact') ? 'text-primary-600' : 'text-muted-foreground'} `}
							>
								{t('menu.contact')}
								<span
									className={`bg-primary-600 absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-200 group-hover:w-full ${pathname.includes('/contact') ? 'w-full' : ''} `}
								/>
							</Link>
						</nav>

						<div className="flex items-center space-x-3">
							{/* Theme Toggle */}
							<ThemeToggle />

							{/* CTA Button */}
							<button className="bg-primary-600 hover:bg-primary-700 focus:ring-primary-500 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none">
								Get Started
							</button>
						</div>
					</div>

					{/* Mobile menu button */}
					<div className="md:hidden">
						<button
							onClick={toggleMobileMenu}
							className="text-muted-foreground hover:text-foreground hover:bg-muted focus:ring-primary-500 inline-flex items-center justify-center rounded-md p-2 transition-colors duration-200 focus:ring-2 focus:outline-none"
							aria-expanded="false"
						>
							<span className="sr-only">Open main menu</span>
							{!isMobileMenuOpen ? (
								<svg
									className="block h-6 w-6"
									fill="none"
									viewBox="0 0 24 24"
									strokeWidth="1.5"
									stroke="currentColor"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
									/>
								</svg>
							) : (
								<svg
									className="block h-6 w-6"
									fill="none"
									viewBox="0 0 24 24"
									strokeWidth="1.5"
									stroke="currentColor"
								>
									<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
								</svg>
							)}
						</button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMobileMenuOpen && (
					<div className="md:hidden">
						<div className="border-border/40 space-y-1 border-t px-2 pt-2 pb-3">
							<Link
								href="/"
								className={`block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200 ${
									pathname === '/'
										? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
										: 'text-muted-foreground hover:text-foreground hover:bg-muted'
								} `}
							>
								Home
							</Link>
							<Link
								href="/about"
								className={`block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200 ${
									pathname.includes('/about')
										? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
										: 'text-muted-foreground hover:text-foreground hover:bg-muted'
								} `}
							>
								{t('menu.about')}
							</Link>
							<Link
								href="/contact"
								className={`block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200 ${
									pathname.includes('/contact')
										? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20'
										: 'text-muted-foreground hover:text-foreground hover:bg-muted'
								} `}
							>
								{t('menu.contact')}
							</Link>
							<div className="pt-4">
								<button className="bg-primary-600 hover:bg-primary-700 focus:ring-primary-500 w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none">
									Get Started
								</button>
							</div>
						</div>
					</div>
				)}
			</div>
		</header>
	);
};

export default Header;
