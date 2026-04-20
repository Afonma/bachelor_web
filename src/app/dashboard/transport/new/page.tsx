import type { Metadata } from 'next'

import TransportNewForm from '@/components/dashboard/transport/transport-new'

export const metadata: Metadata = {
	title: 'Dashboard: Create transport'
}

export default async function TransportNewPage() {
	return <TransportNewForm />
}
