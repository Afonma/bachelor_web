import type { Metadata } from 'next'

import TeamNewForm from '@/components/dashboard/team/team-new'

export const metadata: Metadata = {
	title: 'Dashboard: Create team'
}

export default async function TeamNewPage() {
	return <TeamNewForm />
}
