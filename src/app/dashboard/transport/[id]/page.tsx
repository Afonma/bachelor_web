import type { Metadata } from 'next'

import TransportEditForm from '@/components/dashboard/transport/transport-edit'

export const metadata: Metadata = {
	title: 'Dashboard: Edit transport'
}

type PageProps = { params: Promise<{ id: string }> }

export default async function TransportEditPage(props: PageProps) {
	const params = await props.params

	return <TransportEditForm id={params.id} />
}
