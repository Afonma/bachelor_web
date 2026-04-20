import { queryParams } from '@/lib/utils'

import type {
	CreateManufacturerRequest,
	ManufacturerResponse,
	ManufacturersResponse,
	PaginationRequest,
	PatchManufacturerRequest
} from '../generated'
import { api, instance } from '../instance'

export const createManufacturer = async (data: CreateManufacturerRequest) => {
	await instance
		.post<ManufacturerResponse>('/manufacturers', data)
		.then(res => res.data)
}

export const getManufacturersForTransport = async () =>
	await instance
		.get<ManufacturersResponse>('/manufacturers')
		.then(res => res.data)

export const getAllManufacturers = async (query?: PaginationRequest) => {
	const params = queryParams(query)

	const { data } = await instance.get<ManufacturersResponse>(
		`/manufacturers?${params}`
	)

	return data
}

export const getManufacturer = async (id: string) =>
	await api.get(`/manufacturers/${id}`).then(res => res.data)

export const patchManufacturer = async (
	id: string,
	data: PatchManufacturerRequest
) =>
	await api
		.patch<ManufacturerResponse>(`/manufacturers/${id}`, data)
		.then(res => res.data)

export const removeManufacturer = async (id: string) => {
	await instance.delete<void>(`/manufacturers/${id}`)
}
