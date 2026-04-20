import type { Metadata } from 'next'

import { TransportList } from '@/components/dashboard/transport/transport-list'

export const metadata: Metadata = {
	title: 'Dashboard: Overview'
}

export default async function TransportPage() {
	return <TransportList />
}
