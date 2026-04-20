'use client'

import { useEffect } from 'react'

import { cookies } from '@/lib/cookie'

import { useAuth } from './useAuth'
import { useGetMe } from '@/api/hooks'

export function useCurrent() {
	const { isAuthorized } = useAuth()

	const {
		data: user,
		isLoading,
		error
	} = useGetMe({
		retry: false,
		enabled: isAuthorized
	})

	useEffect(() => {
		if (error) {
			cookies.remove('accessToken')
			window.location.href = '/auth/login'
		}
	}, [error])

	useEffect(() => {
		if (user && !user.isActive) {
			cookies.remove('accessToken')
			window.location.href = '/auth/login'
		}
	}, [user])

	return {
		user,
		isLoading,
		error
	}
}
