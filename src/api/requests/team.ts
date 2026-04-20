import { queryParams } from '@/lib/utils'

import type {
	CreateTeamRequest,
	PaginationRequest,
	PatchTeamRequest,
	TeamResponse,
	TeamsResponse
} from '../generated'
import { instance } from '../instance'

export const createTeam = async (dto: CreateTeamRequest) =>
	await instance.post<TeamResponse>('/teams', dto).then(res => res.data)

export const getAllTeams = async (query?: PaginationRequest) => {
	const params = queryParams(query)

	const { data } = await instance.get<TeamsResponse>(`/teams?${params}`)

	return data
}

export const getTeam = async (id: string) =>
	await instance.get<TeamResponse>(`/teams/${id}`).then(res => res.data)

export const patchTeam = async (id: string, dto: PatchTeamRequest) =>
	await instance.patch<TeamsResponse>(`/teams/${id}`, dto)

export const removeTeam = async (id: string) => {
	await instance.delete<void>(`/teams/${id}`)
}
