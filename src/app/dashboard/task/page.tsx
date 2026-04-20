import type { Metadata } from 'next'

import { TaskList } from '@/components/dashboard/task/task-list'

export const metadata: Metadata = {
	title: 'Dashboard: Task'
}

export default async function TaskPage() {
	return <TaskList />
}
