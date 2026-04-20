import { type NextRequest, NextResponse } from 'next/server'

export default async function proxy(request: NextRequest) {
	const { cookies, nextUrl } = request
	const token = cookies.get('accessToken')?.value

	const isRootPage = nextUrl.pathname === '/'
	const isLoginPage = nextUrl.pathname.startsWith('/auth/login')

	if ((isRootPage || isLoginPage) && token) {
		return NextResponse.redirect(
			new URL('/dashboard/overview', request.url)
		)
	}

	if (!token && nextUrl.pathname.startsWith('/dashboard/overview')) {
		return NextResponse.redirect(new URL('/auth/login', request.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/', '/auth/login', '/dashboard/:path*']
}
