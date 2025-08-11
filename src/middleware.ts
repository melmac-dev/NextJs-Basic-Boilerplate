import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';

import { routing } from './i18n/routing';

// Create the i18n middleware
const intlMiddleware = createMiddleware(routing);

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// Check if the path is an admin route
	const isAdminRoute = pathname.includes('/admin');

	// Apply i18n middleware first
	const response = intlMiddleware(request);

	// If it's an admin route, check for authentication
	if (isAdminRoute) {
		// For now, we'll just add a header to indicate this is an admin route
		// In a real application, you would check for authentication tokens,
		// validate sessions, or redirect to login page

		// Example: Check for admin authentication
		const isAuthenticated = checkAdminAuthentication(request);

		if (!isAuthenticated) {
			// Redirect to login page or home page
			const loginUrl = new URL('/', request.url);
			return NextResponse.redirect(loginUrl);
		}

		// Add admin-specific headers
		response.headers.set('X-Admin-Route', 'true');
	}

	return response;
}

/**
 * Mock function to check admin authentication
 * In a real application, this would:
 * - Check for JWT tokens in cookies/headers
 * - Validate session tokens
 * - Check user roles and permissions
 * - Query authentication service/database
 */
function checkAdminAuthentication(request: NextRequest): boolean {
	// For development purposes, allow access
	if (process.env.NODE_ENV === 'development') {
		return true;
	}

	// Example: Check for admin token in cookies
	const adminToken = request.cookies.get('admin_token');

	// Example: Check for Authorization header
	const authHeader = request.headers.get('authorization');

	// For demo purposes, we'll return true
	// In production, implement proper authentication checks
	return Boolean(adminToken || authHeader);
}

export const config = {
	// Match all pathnames except for
	// - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
	// - … the ones containing a dot (e.g. `favicon.ico`)
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
