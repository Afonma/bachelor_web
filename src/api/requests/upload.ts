import { instance } from '../instance'

export const uploadFiles = async (files: File[]) => {
	const formData = new FormData()
	files.forEach(file => formData.append('files', file))

	const res = await instance.post<{ url: string }>('/upload', formData)
	return res.data
}

export const destroyFile = async (public_id: string) => {
	const res = await instance.post<void>(`/upload/destroy/${public_id}`)
	return res.data
}
