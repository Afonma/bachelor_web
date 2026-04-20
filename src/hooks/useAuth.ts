import { cookies } from '../lib/cookie'

export function useAuth() {
	const token = cookies.get('accessToken')
	const isAuthorized = token !== undefined && token !== ''

	return { isAuthorized }
}
