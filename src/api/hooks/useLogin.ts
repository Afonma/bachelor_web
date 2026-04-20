import { UseMutationOptions, useMutation } from '@tanstack/react-query'

import type { LoginRequest, TokensResponse } from '../generated'
import { login } from '../requests'

export const useLogin = (
	options?: Omit<
		UseMutationOptions<TokensResponse, unknown, LoginRequest>,
		'mutationKey' | 'mutationsFn'
	>
) =>
	useMutation({
		mutationKey: ['login'],
		mutationFn: (data: LoginRequest) => login(data),
		...options
	})
