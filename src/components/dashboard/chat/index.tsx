'use client'

import { useQuery } from '@tanstack/react-query'
import Cookies from 'js-cookie'
import { useEffect, useRef, useState } from 'react'
import { Socket, io } from 'socket.io-client'

import PageContainer from '@/components/shared/page-container'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

import { cn, formatTime } from '@/lib/utils'

import { useGetGeneral, useGetMe } from '@/api/hooks'
import { getAllUsers } from '@/api/requests'

interface Message {
	id: string
	content: string
	senderId: string
	createdAt: string
	chatId?: string
}

type ActiveChat = 'note' | 'general'

export default function ChatViewPage() {
	const [activeChat, setActiveChat] = useState<ActiveChat>('note')

	const [noteMessages, setNoteMessages] = useState<Message[]>([])
	const [generalMessages, setGeneralMessages] = useState<Message[]>([])

	const messages = activeChat === 'note' ? noteMessages : generalMessages

	const { data: general } = useGetGeneral()

	const [input, setInput] = useState('')
	const socketRef = useRef<Socket | null>(null)
	const bottomRef = useRef<HTMLDivElement>(null)

	const { data } = useGetMe()

	const { data: members } = useQuery({
		queryKey: ['get-users'],
		queryFn: () => getAllUsers()
	})

	const token = Cookies.get('accessToken')

	useEffect(() => {
		if (!token) return

		const socket = io('http://localhost:4000/chat', {
			auth: { token },
			withCredentials: true
		})

		socketRef.current = socket

		socket.emit('note:history')
		socket.emit('general:history')

		socket.on('note:history', (msgs: Message[]) => {
			setNoteMessages(msgs)
		})

		socket.on('general:history', (msgs: Message[]) => {
			setGeneralMessages(msgs)
		})

		socket.on('note', (message: Message) => {
			setNoteMessages(prev => [...prev, message])
		})

		socket.on('message', (message: Message) => {
			setGeneralMessages(prev => [...prev, message])
		})

		return () => {
			socket.disconnect()
		}
	}, [token])

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
	}, [messages])

	const handleSend = () => {
		if (!input.trim()) return

		if (activeChat === 'note') {
			socketRef.current?.emit('note', {
				content: input
			})
		} else {
			socketRef.current?.emit('message', {
				content: input,
				chatId: general.id
			})
		}

		setInput('')
	}
	return (
		<PageContainer>
			<div className='flex h-[calc(100vh-3rem-3rem)] min-w-[-webkit-fill-available]'>
				<Card className='w-[385px]'>
					<CardContent className='p-0'>
						<h2 className='font-display px-6 text-xl font-semibold lg:text-2xl'>
							Chats
						</h2>

						<div className='mt-5'>
							<div className='grid'>
								<div
									onClick={() =>
										setActiveChat(
											'note'
										)
									}
									className={cn(
										'group/item hover:bg-muted relative flex min-w-0 cursor-pointer items-start gap-4 px-6 py-4',
										activeChat ===
											'note'
											? 'bg-muted'
											: ''
									)}
								>
									<Avatar className='size-8 border'>
										<AvatarFallback className='rounded-lg'>
											SM
										</AvatarFallback>
									</Avatar>

									<div className='min-w-0 grow'>
										<div className='flex items-center justify-between'>
											<span className='truncate text-sm font-medium'>
												Saved
												Messages
											</span>
											<span className='text-muted-foreground flex-none text-xs'>
												{formatTime(
													noteMessages.at(
														-1
													)
														?.createdAt ||
														''
												)}
											</span>
										</div>
										<div className='flex items-center gap-2'>
											<span className='text-muted-foreground truncate text-start text-sm'>
												{
													noteMessages.at(
														-1
													)
														?.content
												}
											</span>
										</div>
									</div>
								</div>
								<div
									onClick={() =>
										setActiveChat(
											'general'
										)
									}
									className={cn(
										'group/item hover:bg-muted relative flex min-w-0 cursor-pointer items-start gap-4 px-6 py-4',
										activeChat ===
											'general'
											? 'bg-muted'
											: ''
									)}
								>
									<Avatar className='size-8 border'>
										<AvatarFallback className='rounded-lg'>
											GE
										</AvatarFallback>
									</Avatar>

									<div className='min-w-0 grow'>
										<div className='flex items-center justify-between'>
											<span className='truncate text-sm font-medium'>
												General
											</span>
											<span className='text-muted-foreground flex-none text-xs'>
												{formatTime(
													generalMessages.at(
														-1
													)
														?.createdAt ||
														''
												)}
											</span>
										</div>
										<div className='flex items-center gap-2'>
											<span className='text-muted-foreground truncate text-start text-sm'>
												{
													generalMessages.at(
														-1
													)
														?.content
												}
											</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				<div className='grow'>
					<div className='bg-background fixed inset-0 z-50 flex h-full flex-col p-4 lg:relative lg:z-10 lg:bg-transparent lg:p-0'>
						<div className='flex flex-col gap-2 lg:px-4'>
							<div className='flex flex-col gap-1'>
								<span className='text-sm font-semibold'>
									{activeChat === 'note'
										? 'Saved Messages'
										: 'General'}
								</span>
								{activeChat === 'general' ? (
									<span className='text-muted-foreground text-xs'>
										Members:{' '}
										{
											members?.meta
												.total
										}
									</span>
								) : (
									''
								)}
							</div>

							<Separator className='mb-5' />
						</div>

						<div className='flex-1 overflow-y-auto lg:px-4'>
							<div className='flex-1 space-y-4 overflow-y-auto'>
								{messages.map(m => (
									<div
										key={m.id}
										className={`flex ${
											m.senderId ===
											data?.id
												? 'justify-end'
												: 'justify-start'
										}`}
									>
										<div className='flex flex-col items-end gap-1'>
											<div
												className={`max-w-[385px] rounded-2xl px-4 py-2 text-sm ${
													m.senderId ===
													data?.id
														? 'border bg-red-500 text-white dark:text-white'
														: 'bg-muted'
												}`}
											>
												{
													m.content
												}
											</div>

											<span className='text-end text-xs'>
												{formatTime(
													m.createdAt ||
														''
												)}
											</span>
										</div>
									</div>
								))}

								<div ref={bottomRef} />
							</div>
						</div>

						<div className='lg:px-4'>
							<div className='relative w-full'>
								<Input
									value={input}
									onChange={e =>
										setInput(
											e.target.value
										)
									}
									className='h-[45px] w-full rounded-full pr-24'
									placeholder='Enter message...'
									onKeyDown={e =>
										e.key === 'Enter' &&
										handleSend()
									}
								/>

								<Button
									onClick={handleSend}
									className='absolute top-1 right-1 rounded-full'
								>
									Send
								</Button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</PageContainer>
	)
}
