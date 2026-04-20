export interface CreateTaskRequest {
	/** Task name */
	name: string
	/** Task description */
	description: string
	/** Transport id */
	transportId: string
	/** Team id */
	teamId: string
	/** Task start date */
	startDate: string
	/** Task end date */
	endDate: string
}

export interface CreateSubtaskRequest {
	name: string
	description: string
	taskId: string
	workerId: string
}

export interface PatchSubtaskResponse {
	id?: string
	name?: string
	description?: string
	transportId?: string
	status?: string
}
