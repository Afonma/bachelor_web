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

import { getManufacturer, patchManufacturer } from '@/api/requests'

const formSchema = z.object({
	name: z.string().min(2, {
		message: `The manufacturer's name must contain at least 2 characters.`
	})
})

export default function ManufacturerEditForm({ id }: { id: string }) {
	const queryClient = useQueryClient()

	const { data } = useQuery({
		queryKey: ['manufacturer', id],
		queryFn: () => getManufacturer(id),
		enabled: !!id,
		refetchInterval: false
	})

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: ''
		}
	})

	useEffect(() => {
		form.reset({ name: data?.name })
	}, [data, form])

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['manufacturer-edit'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			patchManufacturer(id, values),
		onSuccess() {
			queryClient.refetchQueries({
				queryKey: ['get-manufacturers'],
				exact: false
			})
			queryClient.refetchQueries({
				queryKey: ['manufacturer', id]
			})

			toast.success('Manufacturer successfully edit')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ??
				'Error updating manufacturer'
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
						Edit manufacturer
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
								name='name'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Name
										</FormLabel>
										<FormControl>
											<Input
												disabled={
													isPending
												}
												placeholder='Enter name'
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
