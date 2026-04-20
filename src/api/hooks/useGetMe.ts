import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import type { UserResponse } from '../generated'
import { getMe } from '../requests'

export const useGetMe = (
	options?: Omit<
		UseQueryOptions<UserResponse, unknown>,
		'queryKey' | 'queryFn'
	>
) =>
	useQuery({
		queryKey: ['get me'],
		queryFn: getMe,
		...options
	})
