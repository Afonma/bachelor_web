import type { Metadata } from 'next'

import { ManufacturerList } from '@/components/dashboard/manufacturer/manufacturer-list'

export const metadata: Metadata = {
	title: 'Dashboard: Manufacturer'
}

export default async function ChatPage() {
	return <ManufacturerList />
}
