import type { Metadata } from 'next'

import TeamEditForm from '@/components/dashboard/team/team-edit'

export const metadata: Metadata = {
	title: 'Dashboard: Edit team'
}

type PageProps = { params: Promise<{ id: string }> }

export default async function TeamEditPage(props: PageProps) {
	const params = await props.params

	return <TeamEditForm id={params.id} />
}
