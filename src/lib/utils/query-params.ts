import type { PaginationRequest } from '@/api/generated'

export const queryParams = (query?: PaginationRequest) => {
	const params = new URLSearchParams()

	if (!query) return params

	Object.entries(query).forEach(([key, value]) => {
		if (!value) return

		if (key === 'sort') {
			const [sortBy, sortOrder] = String(value).split('-')
			if (sortBy) params.append('sortBy', sortBy)
			if (sortOrder) params.append('sortOrder', sortOrder)
		} else {
			params.append(key, String(value))
		}
	})

	return params
}
