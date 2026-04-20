import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import cookies from 'js-cookie'

import { APP_CONFIG } from '@/constants/app'

export const api = axios.create({
	baseURL: APP_CONFIG.apiUrl
})

export const instance = axios.create({
	baseURL: APP_CONFIG.apiUrl
})

instance.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		const accessToken = cookies.get('accessToken')

		if (accessToken && config.headers) {
			config.headers.Authorization = `Bearer ${accessToken}`
		}

		return config
	},
	error => Promise.reject(error)
)

let isRefreshing = false
let failedQueue: any[] = []

const processQueue = (error: any, token: string | null = null) => {
	failedQueue.forEach(prom => {
		if (error) {
			prom.reject(error)
		} else {
			prom.resolve(token)
		}
	})

	failedQueue = []
}

instance.interceptors.response.use(
	response => response,
	async (error: AxiosError) => {
		const originalRequest: any = error.config

		if (error.response?.status === 401 && !originalRequest._retry) {
			if (isRefreshing) {
				return new Promise((resolve, reject) => {
					failedQueue.push({ resolve, reject })
				})
					.then(token => {
						originalRequest.headers.Authorization = `Bearer ${token}`
						return instance(originalRequest)
					})
					.catch(err => Promise.reject(err))
			}

			originalRequest._retry = true
			isRefreshing = true

			const refreshToken = cookies.get('refreshToken')

			try {
				const { data } = await axios.post(
					`${APP_CONFIG.apiUrl}/auth/refresh`,
					{},
					{
						headers: {
							Authorization: `Bearer ${refreshToken}`
						}
					}
				)

				const newAccessToken = data.accessToken

				cookies.set('accessToken', newAccessToken)

				processQueue(null, newAccessToken)

				originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

				return instance(originalRequest)
			} catch (err) {
				processQueue(err, null)

				cookies.remove('accessToken')
				cookies.remove('refreshToken')

				window.location.href = '/auth/login'

				return Promise.reject(err)
			} finally {
				isRefreshing = false
			}
		}

		return Promise.reject(error)
	}
)
