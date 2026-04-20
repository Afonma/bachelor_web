import type { Metadata } from 'next'

import ManufacturerEditForm from '@/components/dashboard/manufacturer/manufacturer-edit'

export const metadata: Metadata = {
	title: 'Dashboard: Edit manufacturer'
}

type PageProps = { params: Promise<{ id: string }> }

export default async function ManufacturerEditPage(props: PageProps) {
	const params = await props.params

	return <ManufacturerEditForm id={params.id} />
}
