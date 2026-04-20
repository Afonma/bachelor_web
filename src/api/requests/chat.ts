import { instance } from '../instance'

export const getNote = async () =>
	await instance.get('/chat/note').then(res => res.data)

export const getGeneral = async () =>
	await instance.get('/chat/general').then(res => res.data)
