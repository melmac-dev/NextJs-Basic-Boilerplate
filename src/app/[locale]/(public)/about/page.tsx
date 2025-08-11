import { Metadata } from 'next';
import { useTranslations } from 'next-intl';

import PageLayout from '@/components/layout/PageLayout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { generateLocalizedMetadata } from '@/lib/metadata';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return generateLocalizedMetadata(locale, 'about.metadata');
}

function AboutPage() {
	const t = useTranslations('about');

	return (
		<PageLayout
			title={t('title')}
			subtitle="Learn more about our mission, values, and the team behind our modern web applications"
		>
			<div className="mb-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
				<div>
					<Card>
						<h2 className="text-foreground mb-4 text-2xl font-bold">Our Story</h2>
						<p className="text-muted-foreground mb-6">
							We started with a simple mission: to make modern web development accessible and
							enjoyable for developers of all skill levels. Our team is passionate about creating
							tools and frameworks that empower developers to build amazing applications.
						</p>
						<p className="text-muted-foreground mb-6">{t('metadata.description')}</p>
						<Button href="/contact">Get in Touch</Button>
					</Card>
				</div>
				<div>
					<Card variant="gradient">
						<div className="text-center">
							<div className="bg-primary-600 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
								<svg
									className="h-8 w-8 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M13 10V3L4 14h7v7l9-11h-7z"
									/>
								</svg>
							</div>
							<h3 className="text-foreground mb-4 text-xl font-semibold">Fast & Modern</h3>
							<p className="text-muted-foreground">
								Built with the latest technologies including Next.js 14, TypeScript, and Tailwind
								CSS for optimal performance and developer experience.
							</p>
						</div>
					</Card>
				</div>
			</div>

			<div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
				<Card className="text-center">
					<div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
						<svg
							className="h-6 w-6 text-blue-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
							/>
						</svg>
					</div>
					<h3 className="text-foreground mb-2 text-lg font-semibold">Innovation</h3>
					<p className="text-muted-foreground text-sm">
						Always exploring new technologies and approaches to solve complex problems.
					</p>
				</Card>

				<Card className="text-center">
					<div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
						<svg
							className="h-6 w-6 text-green-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
							/>
						</svg>
					</div>
					<h3 className="text-foreground mb-2 text-lg font-semibold">Collaboration</h3>
					<p className="text-muted-foreground text-sm">
						Working together to create better solutions and share knowledge with the community.
					</p>
				</Card>

				<Card className="text-center">
					<div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
						<svg
							className="h-6 w-6 text-purple-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
							/>
						</svg>
					</div>
					<h3 className="text-foreground mb-2 text-lg font-semibold">Quality</h3>
					<p className="text-muted-foreground text-sm">
						Committed to delivering high-quality, maintainable, and scalable solutions.
					</p>
				</Card>
			</div>

			<Card variant="outline" className="text-center">
				<h2 className="text-foreground mb-4 text-2xl font-bold">Ready to Start Your Project?</h2>
				<p className="text-muted-foreground mx-auto mb-6 max-w-2xl">
					Whether you&apos;re building a small website or a large-scale application, our modern
					boilerplate provides the foundation you need to succeed.
				</p>
				<div className="flex flex-col justify-center gap-4 sm:flex-row">
					<Button size="lg">Start Building</Button>
					<Button variant="outline" size="lg" href="/contact">
						Contact Us
					</Button>
				</div>
			</Card>
		</PageLayout>
	);
}

export default AboutPage;
