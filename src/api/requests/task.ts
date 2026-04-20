import { queryParams } from '@/lib/utils'

import type {
	CreateSubtaskRequest,
	CreateTaskRequest,
	PaginationRequest,
	PatchSubtaskResponse,
	PatchTaskRequest,
	SubtaskResponse,
	TaskResponse,
	TasksResponse
} from '../generated'
import { instance } from '../instance'

export const createTask = async (data: CreateTaskRequest) =>
	await instance.post<TaskResponse>('/tasks', data).then(res => res.data)

export const getAllTasks = async (query: PaginationRequest) => {
	const params = queryParams(query)

	const { data } = await instance.get<TasksResponse>(`/tasks?${params}`)

	return data
}

export const getTask = async (id: string) =>
	await instance.get<TaskResponse>(`/tasks/${id}`).then(res => res.data)

export const patchTask = async (id: string, data: PatchTaskRequest) =>
	await instance
		.patch<TaskResponse>(`/tasks/${id}`, data)
		.then(res => res.data)

export const removeTask = async (id: string) => {
	await instance.delete<void>(`/tasks/${id}`)
}

// SUBTASKS

export const createSubtask = async (data: CreateSubtaskRequest) =>
	await instance
		.post<SubtaskResponse>('/tasks/subtasks', data)
		.then(res => res.data)

export const patchSubtask = async (id: string, data: PatchSubtaskResponse) =>
	await instance
		.patch<SubtaskResponse>(`/tasks/subtasks/${id}`, data)
		.then(res => res.data)
