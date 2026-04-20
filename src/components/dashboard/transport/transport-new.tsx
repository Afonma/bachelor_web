'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

import { FileUploader } from '@/components/shared/file-uploader'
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

import { createTransport, getManufacturersForTransport } from '@/api/requests'
import { uploadFiles } from '@/api/requests/upload'

const formSchema = z.object({
	name: z.string().min(2, 'Name is required'),
	year: z.string().min(2, 'Year is required'),
	image: z
		.any()
		.optional()
		.refine(
			files =>
				!files ||
				(Array.isArray(files) &&
					files.every(f => f.size < 5_000_000)),
			{
				message: 'File too large'
			}
		),
	manufacturerId: z.string().uuid('Select manufacturer'),
	status: z.enum(['COMPLETE', 'ONGOING', 'READY'])
})

export default function TransportNewForm() {
	const queryClient = useQueryClient()

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			year: '',
			image: '',
			manufacturerId: '',
			status: 'ONGOING'
		}
	})

	const { data: manufacturers } = useQuery({
		queryKey: ['manufacturers'],
		queryFn: getManufacturersForTransport
	})

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['transport-edit'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			createTransport(values),
		onSuccess() {
			queryClient.refetchQueries({
				queryKey: ['get-transports'],
				exact: false
			})
			queryClient.refetchQueries({
				queryKey: ['transport'],
				exact: true
			})

			toast.success('Transport successfully edit')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ??
				'Error creating transport'
			toast.error(message)
		}
	})

	async function onSubmit(values: z.infer<typeof formSchema>) {
		const imageUpload = await uploadFiles(values.image)
		await mutateAsync({ ...values, image: imageUpload.url })
	}

	return (
		<PageContainer>
			<Card className='mx-auto w-full'>
				<CardHeader>
					<CardTitle className='text-left text-2xl font-bold'>
						Create new transport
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
								name='image'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Image
										</FormLabel>
										<FormControl>
											<FileUploader
												value={
													field.value
												}
												onValueChange={
													field.onChange
												}
												multiple={
													false
												}
												maxSize={
													4 *
													1024 *
													1024
												}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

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
												placeholder='Tiguan'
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
									name='manufacturerId'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Brand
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
														<SelectValue placeholder='Select brand' />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													{manufacturers?.items.map(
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
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name='year'
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												Year
											</FormLabel>
											<FormControl>
												<Input
													placeholder='2019'
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<FormField
								control={form.control}
								name='status'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Status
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
													<SelectValue placeholder='Select status' />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												<SelectItem value='COMPLETE'>
													Complete
												</SelectItem>
												<SelectItem value='ONGOING'>
													OnGoing
												</SelectItem>
												<SelectItem value='READY'>
													Ready
												</SelectItem>
											</SelectContent>
										</Select>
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
