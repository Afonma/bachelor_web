import type { Metadata } from 'next'

import { UserList } from '@/components/dashboard/user/user-list'

export const metadata: Metadata = {
	title: 'Dashboard: User'
}

export default async function UserPage() {
	return <UserList />
}
