import { Metadata } from 'next'

import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
	title: 'Dashboard: Sign in'
}

export default async function Page() {
	return <LoginForm />
}
