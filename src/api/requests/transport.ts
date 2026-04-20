import { queryParams } from '@/lib/utils'

import type {
	CreateTransportRequest,
	PaginationRequest,
	PatchTransportRequest,
	TransportResponse,
	TransportsResponse
} from '../generated'
import { api, instance } from '../instance'

export const createTransport = async (data: CreateTransportRequest) =>
	await instance
		.post<TransportResponse>('/transports', data)
		.then(res => res.data)

export const getAllTransports = async (query?: PaginationRequest) => {
	const params = queryParams(query)

	const { data } = await instance.get<TransportsResponse>(
		`/transports?${params}`
	)

	return data
}

export const getTransport = async (id: string) =>
	await api
		.get<TransportResponse>(`/transports/${id}`)
		.then(res => res.data)

export const patchTransport = async (id: string, data: PatchTransportRequest) =>
	await api
		.patch<TransportResponse>(`/transports/${id}`, data)
		.then(res => res.data)

export const removeTransport = async (id: string) =>
	await instance.delete<void>(`/transports/${id}`)
