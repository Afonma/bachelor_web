import type { Metadata } from 'next'

import UserEditForm from '@/components/dashboard/user/user-edit'

export const metadata: Metadata = {
	title: 'Dashboard: Edit user'
}

type PageProps = { params: Promise<{ id: string }> }

export default async function UserEditPage(props: PageProps) {
	const params = await props.params

	return <UserEditForm id={params.id} />
}
