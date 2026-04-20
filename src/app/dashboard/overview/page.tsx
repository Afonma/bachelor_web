import type { Metadata } from 'next'

import Statistics from '@/components/dashboard/overview/statistics'

export const metadata: Metadata = {
	title: 'Dashboard: Overview'
}

export default async function OverviewPage() {
	return <Statistics />
}
