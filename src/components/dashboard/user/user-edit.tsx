'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

import PageContainer from '@/components/shared/page-container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'

import { getAllTeams, getUser, patchUser } from '@/api/requests'

const formSchema = z.object({
	firstname: z.string().min(2, 'Min 2 chars'),
	lastname: z.string().min(2, 'Min 2 chars'),
	role: z.enum(['WORKER', 'HEADWORKER', 'ADMIN']),
	phone: z.string().min(5, 'Phone is required'),
	teamId: z.string().optional()
})

export default function UserEditForm({ id }: { id: string }) {
	const queryClient = useQueryClient()

	const { data } = useQuery({
		queryKey: ['user', id],
		queryFn: () => getUser(id),
		enabled: !!id,
		refetchInterval: false
	})

	const { data: teams } = useQuery({
		queryKey: ['get-teams'],
		queryFn: () => getAllTeams()
	})

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			firstname: '',
			lastname: '',
			role: data?.role,
			phone: '',
			teamId: data?.team.id
		}
	})

	useEffect(() => {
		if (data) {
			form.reset({
				firstname: data.firstname ?? '',
				lastname: data.lastname ?? '',
				role: data.role ?? '',
				phone: data.phone ?? '',
				teamId: data.teamId ?? ''
			})
		}
	}, [data, teams, form])

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['user-edit'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			patchUser(id, values),
		onSuccess() {
			queryClient.refetchQueries({ queryKey: ['user', id] })
			queryClient.refetchQueries({ queryKey: ['get-users'] })

			toast.success('User successfully updated')
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ?? 'Error updating user'
			toast.error(message)
		}
	})

	async function onSubmit(values: z.infer<typeof formSchema>) {
		await mutateAsync(values)
	}

	return (
		<PageContainer>
			<Card className='mx-auto w-full'>
				<CardHeader>
					<CardTitle className='text-left text-2xl font-bold'>
						Edit user
					</CardTitle>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit(onSubmit)}
							className='space-y-8'
						>
							<FormField
								control={form.control}
								name='firstname'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											First Name
										</FormLabel>
										<FormControl>
											<Input
												disabled={
													isPending
												}
												placeholder='Misha'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name='lastname'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Last Name
										</FormLabel>
										<FormControl>
											<Input
												disabled={
													isPending
												}
												placeholder='Afonma'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<div className='grid grid-cols-2 gap-4'>
								<FormField
									control={form.control}
									name='role'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Role
											</FormLabel>
											<Select
												onValueChange={
													field.onChange
												}
												value={
													field.value
												}
											>
												<FormControl>
													<SelectTrigger className='w-full'>
														<SelectValue placeholder='Select role' />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value='WORKER'>
														Worker
													</SelectItem>
													<SelectItem value='HEADWORKER'>
														Headworker
													</SelectItem>
													<SelectItem value='ADMIN'>
														Admin
													</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name='teamId'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Teams
											</FormLabel>
											<FormControl>
												<Select
													onValueChange={
														field.onChange
													}
													value={
														field.value
													}
												>
													<FormControl>
														<SelectTrigger className='w-full'>
															<SelectValue placeholder='Select teams' />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														{teams?.items.map(
															(
																m: any
															) => (
																<SelectItem
																	key={
																		m.id
																	}
																	value={
																		m.id
																	}
																>
																	{
																		m.name
																	}
																</SelectItem>
															)
														)}
													</SelectContent>
												</Select>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<FormField
								control={form.control}
								name='phone'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Phone
										</FormLabel>
										<FormControl>
											<Input
												disabled={
													isPending
												}
												placeholder='+421 2 12345678'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<Button
								type='submit'
								isLoading={isPending}
								disabled={isPending}
							>
								Edit
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</PageContainer>
	)
}
