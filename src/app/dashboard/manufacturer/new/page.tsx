import type { Metadata } from 'next'

import ManufacturerNewForm from '@/components/dashboard/manufacturer/manufacturer-new'

export const metadata: Metadata = {
	title: 'Dashboard: Create manufacturer'
}

export default async function ManufacturerNewPage() {
	return <ManufacturerNewForm />
}
