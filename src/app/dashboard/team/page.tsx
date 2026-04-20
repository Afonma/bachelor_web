import type { Metadata } from 'next'

import { TeamList } from '@/components/dashboard/team/team-list'

export const metadata: Metadata = {
	title: 'Dashboard: Team'
}

export default async function TeamPage() {
	return <TeamList />
}
