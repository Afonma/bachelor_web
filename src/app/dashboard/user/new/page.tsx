import type { Metadata } from 'next'

import UserNewForm from '@/components/dashboard/user/user-new'

export const metadata: Metadata = {
	title: 'Dashboard: Create user'
}

export default async function UserNewPage() {
	return <UserNewForm />
}
