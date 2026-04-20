import type { Metadata } from 'next'

import ChatViewPage from '@/components/dashboard/chat'

export const metadata: Metadata = {
	title: 'Dashboard: Chat'
}

export default async function ChatPage() {
	return <ChatViewPage />
}
