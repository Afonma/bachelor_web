import type { StatisticsResponse } from '../generated'
import { instance } from '../instance'

export const getStatistics = async () =>
	await instance
		.get<StatisticsResponse>('/statistics/')
		.then(res => res.data)
