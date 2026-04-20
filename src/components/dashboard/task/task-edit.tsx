'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

import PageContainer from '@/components/shared/page-container'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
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
	Popover,
	PopoverContent,
	PopoverTrigger
} from '@/components/ui/popover'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

import { cn } from '@/lib/utils'

import {
	getAllTeams,
	getAllTransports,
	getTask,
	patchTask
} from '@/api/requests'

const formSchema = z.object({
	name: z.string().min(2, 'Name is required'),
	description: z.string().min(2, 'Description is required'),
	startDate: z.string(),
	endDate: z.string(),
	transportId: z.string().uuid('Select transport'),
	teamId: z.string().uuid('Select team')
})

export default function TaskNewForm({ id }: { id: string }) {
	const queryClient = useQueryClient()

	const { data } = useQuery({
		queryKey: ['task', id],
		queryFn: () => getTask(id),
		enabled: !!id,
		refetchInterval: false
	})

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			description: '',
			startDate: '',
			endDate: '',
			transportId: '',
			teamId: ''
		}
	})

	const { data: transports } = useQuery({
		queryKey: ['get-transports'],
		queryFn: () => getAllTransports()
	})

	const { data: teams } = useQuery({
		queryKey: ['get-teams'],
		queryFn: () => getAllTeams()
	})

	useEffect(() => {
		if (data) {
			form.reset({
				name: data.name || '',
				description: data.description || '',
				startDate: data.startDate || '',
				endDate: data.endDate || '',
				transportId: data.transportId || '',
				teamId: data.teamId || ''
			})
		}
	}, [data, teams, form])

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['task-edit'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			patchTask(id, values),
		onSuccess() {
			queryClient.refetchQueries({ queryKey: ['get-tasks'] })
			queryClient.refetchQueries({ queryKey: ['task', id] })

			toast.success('Task edit successfully')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ?? 'Error updating task'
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
					<CardTitle className='text-2xl font-bold'>
						Edit task
					</CardTitle>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit(onSubmit)}
							className='space-y-6'
						>
							<FormField
								control={form.control}
								name='name'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Name
										</FormLabel>
										<FormControl>
											<Input
												placeholder='Task name'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name='description'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Description
										</FormLabel>
										<FormControl>
											<Textarea
												className='h-[150px]'
												placeholder='Description'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<div className='grid gap-4 md:grid-cols-2'>
								<FormField
									control={form.control}
									name='startDate'
									render={({ field }) => (
										<FormItem className='flex flex-col'>
											<FormLabel>
												Start
												Date
											</FormLabel>

											<Popover>
												<PopoverTrigger
													asChild
												>
													<FormControl>
														<Button
															variant='outline'
															className={cn(
																'w-full justify-start text-left font-normal',
																!field.value &&
																	'text-muted-foreground'
															)}
														>
															<CalendarIcon className='mr-2 h-4 w-4' />
															{field.value
																? format(
																		new Date(
																			field.value
																		),
																		'PPP'
																	)
																: 'Pick a date'}
														</Button>
													</FormControl>
												</PopoverTrigger>

												<PopoverContent className='w-auto p-0'>
													<Calendar
														mode='single'
														selected={
															field.value
																? new Date(
																		field.value
																	)
																: undefined
														}
														onSelect={date =>
															field.onChange(
																date?.toISOString()
															)
														}
														initialFocus
													/>
												</PopoverContent>
											</Popover>

											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name='endDate'
									render={({ field }) => (
										<FormItem className='flex flex-col'>
											<FormLabel>
												End Date
											</FormLabel>

											<Popover>
												<PopoverTrigger
													asChild
												>
													<FormControl>
														<Button
															variant='outline'
															className={cn(
																'w-full justify-start text-left font-normal',
																!field.value &&
																	'text-muted-foreground'
															)}
														>
															<CalendarIcon className='mr-2 h-4 w-4' />
															{field.value
																? format(
																		new Date(
																			field.value
																		),
																		'PPP'
																	)
																: 'Pick a date'}
														</Button>
													</FormControl>
												</PopoverTrigger>

												<PopoverContent className='w-auto p-0'>
													<Calendar
														mode='single'
														selected={
															field.value
																? new Date(
																		field.value
																	)
																: undefined
														}
														onSelect={date =>
															field.onChange(
																date?.toISOString()
															)
														}
														initialFocus
													/>
												</PopoverContent>
											</Popover>

											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<div className='grid grid-cols-2 gap-5'>
								<FormField
									control={form.control}
									name='teamId'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Team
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
														<SelectValue placeholder='Select team' />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													{teams?.items.map(
														(
															t: any
														) => (
															<SelectItem
																key={
																	t.id
																}
																value={
																	t.id
																}
															>
																{
																	t.name
																}
															</SelectItem>
														)
													)}
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name='transportId'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Transport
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
														<SelectValue placeholder='Select transport' />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													{transports?.items.map(
														(
															t: any
														) => (
															<SelectItem
																key={
																	t.id
																}
																value={
																	t.id
																}
															>
																{
																	t.name
																}
															</SelectItem>
														)
													)}
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<Button
								type='submit'
								isLoading={isPending}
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
