import { queryParams } from '@/lib/utils'

import type {
	CreateUserRequest,
	PaginationRequest,
	PatchUserRequest,
	UserResponse,
	UsersResponse
} from '../generated'
import { api, instance } from '../instance'

export const createUser = async (data: CreateUserRequest) =>
	await instance.post('/users', data).then(res => res.data)

export async function getAllUsers(query?: PaginationRequest) {
	const params = queryParams(query)

	const { data } = await instance.get<UsersResponse>(`/users?${params}`)

	return data
}

export const getMe = async () =>
	await instance.get<UserResponse>('/users/@me').then(res => res.data)

export const getUser = async (id: string) =>
	await api.get<UserResponse>(`/users/${id}`).then(res => res.data)

export const patchUser = async (id: string, data: PatchUserRequest) =>
	await api.patch<UserResponse>(`/users/${id}`, data).then(res => res.data)

export const deactivate = async (id: string) =>
	await instance
		.patch<void>(`/users/deactivate/${id}`)
		.then(res => res.data)

export const activate = async (id: string) =>
	await instance.patch<void>(`/users/activate/${id}`).then(res => res.data)
