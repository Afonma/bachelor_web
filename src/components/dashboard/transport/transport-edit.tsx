'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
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

import {
	getManufacturersForTransport,
	getTransport,
	patchTransport
} from '@/api/requests'
import { uploadFiles } from '@/api/requests/upload'

const formSchema = z.object({
	name: z.string().min(2, 'Name is required'),
	year: z.string().min(2, 'Year is required'),
	image: z.union([z.instanceof(File), z.string()]).optional(),
	manufacturerId: z.string().uuid('Select manufacturer'),
	status: z.enum(['COMPLETE', 'ONGOING', 'READY'])
})

export default function TransportEditForm({ id }: { id: string }) {
	const queryClient = useQueryClient()

	const { data } = useQuery({
		queryKey: ['get-transport', id],
		queryFn: () => getTransport(id),
		enabled: !!id,
		refetchInterval: false
	})

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			year: '',
			image: '',
			manufacturerId: ''
		}
	})

	const { data: manufacturers } = useQuery({
		queryKey: ['manufacturers'],
		queryFn: getManufacturersForTransport
	})

	useEffect(() => {
		if (data && manufacturers) {
			form.reset({
				name: data.name,
				year: data.year,
				image: data.image,
				status: data.status,
				manufacturerId: data.manufacturerId
			})
		}
	}, [data, manufacturers, form])

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['transport-edit'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			patchTransport(id, values),
		onSuccess() {
			queryClient.refetchQueries({
				queryKey: ['get-transports'],
				exact: false
			})
			queryClient.refetchQueries({
				queryKey: ['get-transport', id]
			})

			toast.success('Transport successfully edit')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ??
				'Error updating transport'
			toast.error(message)
		}
	})

	async function onSubmit(values: z.infer<typeof formSchema>) {
		let imageUrl = values.image

		if (values.image instanceof File) {
			const res = await uploadFiles([values.image])
			imageUrl = res.url
		}

		await mutateAsync({
			...values,
			image: imageUrl
		})
	}

	return (
		<PageContainer>
			<Card className='mx-auto w-full'>
				<CardHeader>
					<CardTitle className='text-left text-2xl font-bold'>
						Edit transport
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
												value={[
													field.value
												]}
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
								Edit
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</PageContainer>
	)
}
