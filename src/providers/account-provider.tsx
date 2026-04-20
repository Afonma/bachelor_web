'use client'

import type { ReactNode } from 'react'

import { useCurrent } from '@/hooks'

export function AccountProvider({ children }: { children: ReactNode }) {
	const { user } = useCurrent()

	return <>{children}</>
}
