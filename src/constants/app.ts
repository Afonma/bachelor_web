export const APP_CONFIG = {
	baseUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:14701',
	apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'
} as const
