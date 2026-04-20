import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

import '@/styles/globals.css'

import { SEO, geistSans } from '@/constants'
import { AccountProvider, TanstackQueryProvider } from '@/providers'

export const metadata: Metadata = {
	title: {
		absolute: SEO.name,
		template: `%s — ${SEO.name}`
	},
	description: SEO.description
}

export const viewport: Viewport = {
	themeColor: '#FF0000'
}

export default function RootLayout({
	children
}: Readonly<{ children: ReactNode }>) {
	return (
		<html
			className={geistSans.variable}
			lang='en'
			suppressHydrationWarning
		>
			<body className='font-sans'>
				<TanstackQueryProvider>
					<AccountProvider>
						<TooltipProvider>
							{children}
							<Toaster richColors theme='light' />
						</TooltipProvider>
					</AccountProvider>
				</TanstackQueryProvider>
			</body>
		</html>
	)
}
