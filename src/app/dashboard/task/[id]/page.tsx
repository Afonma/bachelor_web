import type { Metadata } from 'next'

import TaskEditForm from '@/components/dashboard/task/task-edit'

export const metadata: Metadata = {
	title: 'Dashboard: Edit manufacturer'
}

type PageProps = { params: Promise<{ id: string }> }

export default async function TaskEditPage(props: PageProps) {
	const params = await props.params

	return <TaskEditForm id={params.id} />
}
