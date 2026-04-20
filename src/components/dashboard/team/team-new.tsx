'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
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

import { createTeam } from '@/api/requests'

const formSchema = z.object({
	name: z.string().min(2, {
		message: `The team's name must contain at least 2 characters.`
	})
})

export default function TeamNewForm() {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: ''
		}
	})

	const queryClient = useQueryClient()

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['team-new'],
		mutationFn: (values: z.infer<typeof formSchema>) =>
			createTeam(values),
		onSuccess() {
			queryClient.refetchQueries({
				queryKey: ['get-teams'],
				exact: false
			})

			toast.success('Team created successfully')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ?? 'Error creating team'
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
						Create new team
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
								Add
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</PageContainer>
	)
}
