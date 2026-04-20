'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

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

import { createUser, getAllTeams } from '@/api/requests'

export const formSchema = z.object({
	firstname: z
		.string()
		.min(2, { message: 'First name must be at least 2 characters' }),

	lastname: z
		.string()
		.min(2, { message: 'Last name must be at least 2 characters' }),

	email: z.string().email({ message: 'Invalid email address' }),

	password: z
		.string()
		.min(6, { message: 'Password must be at least 6 characters' }),

	phone: z.string().min(5, { message: 'Phone number is required' }),

	role: z.enum(['WORKER', 'HEADWORKER', 'ADMIN']),

	teamId: z.string().optional()
})

export default function UserNewForm() {
	const queryClient = useQueryClient()

	const { data } = useQuery({
		queryKey: ['get-teams'],
		queryFn: () => getAllTeams()
	})

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			firstname: '',
			lastname: '',
			role: 'WORKER',
			email: '',
			password: '',
			phone: '',
			teamId: ''
		}
	})

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['user-create'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			createUser(values),
		onSuccess() {
			queryClient.refetchQueries({ queryKey: ['get-users'] })

			toast.success('User successfully created')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ?? 'Error creating user'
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
						Create new user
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
									name='email'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Email
											</FormLabel>
											<FormControl>
												<Input
													placeholder='example@mail.com'
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name='password'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Password
											</FormLabel>
											<FormControl>
												<Input
													type='password'
													placeholder='********'
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<div className='grid grid-cols-2 gap-4'>
								{data?.items ? (
									<FormField
										control={
											form.control
										}
										name='teamId'
										render={({
											field
										}) => (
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
															{data?.items.map(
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
								) : (
									''
								)}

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
								Add
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</PageContainer>
	)
}
