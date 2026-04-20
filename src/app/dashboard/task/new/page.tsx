import type { Metadata } from 'next'

import TaskNewForm from '@/components/dashboard/task/task-new'

export const metadata: Metadata = {
	title: 'Dashboard: Create task'
}

export default async function ManufacturerNewPage() {
	return <TaskNewForm />
}
