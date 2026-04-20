import Cookies from 'js-cookie'

import { type LoginRequest, TokensResponse } from '../generated'
import { instance } from '../instance'

export const login = async (data: LoginRequest) => {
	const { data: response } = await instance.post<TokensResponse>(
		'/auth/login',
		data
	)

	return response
}

export const logout = async () => {
	const accessToken = Cookies.get('accessToken')
	const refreshToken = Cookies.get('refreshToken')

	await instance.post<void>('/auth/logout', {
		accessToken,
		refreshToken
	})
}

export const refresh = async (refreshToken: string) => {
	const { data: response } = await instance.post<TokensResponse>(
		'/auth/refresh',
		{ refreshToken }
	)

	return response
}
