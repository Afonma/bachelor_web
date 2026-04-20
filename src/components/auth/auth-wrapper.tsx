'use client'

import Image from 'next/image'
import type { ReactNode } from 'react'

interface AuthWrapperProps {
	children: ReactNode
	heading: string
	description?: string
}

export function AuthWrapper({
	children,
	heading,
	description
}: AuthWrapperProps) {
	return (
		<div className='relative container flex min-h-svh max-w-full flex-col items-center justify-center lg:grid lg:max-w-none lg:grid-cols-2 lg:px-0'>
			<div className='w-full px-4 py-8 sm:px-6 md:py-12'>
				<div className='mx-auto flex w-full max-w-[380px] flex-col justify-center space-y-5'>
					<div className='flex flex-col space-y-2 text-center'>
						<h1 className='text-2xl font-semibold tracking-tight'>
							{heading}
						</h1>
						{description && (
							<p className='text-muted-foreground text-sm'>
								{description}
							</p>
						)}
					</div>
					<div className='p-0'>{children}</div>
				</div>
				<div className='text-muted-foreground absolute right-4 bottom-4 flex items-center justify-center gap-4'></div>
			</div>

			<div className='text-primary relative hidden h-full flex-col p-10 lg:flex'>
				<div className='absolute inset-0'>
					<Image
						src='/images/vintage-red-car-stockcake.webp'
						alt='Background'
						className='h-full w-full object-cover'
						fill
					/>
				</div>
			</div>
		</div>
	)
}
