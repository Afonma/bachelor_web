import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { getGeneral } from '../requests'

export const useGetGeneral = (
	options?: Omit<UseQueryOptions<any, unknown>, 'queryKey' | 'queryFn'>
) =>
	useQuery({
		queryKey: ['get general'],
		queryFn: getGeneral,
		...options
	})
