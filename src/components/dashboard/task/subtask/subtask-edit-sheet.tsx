import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/select'
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle
} from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'

import type { TaskResponse } from '@/api/generated'
import { getAllUsers, patchSubtask } from '@/api/requests'

interface SubtaskResponse {
	id: string
	name: string
	description: string
	workerId: string
	taskId?: string
}

interface SubtaskEditFormProps {
	open: boolean
	task: TaskResponse
	subtask: SubtaskResponse
	onOpenChange: (open: boolean) => void
}

const subtaskSchema = z.object({
	name: z.string().min(1, 'Name is required'),
	description: z.string().min(1, 'Description is required'),
	taskId: z.string().uuid('Invalid task id'),
	workerId: z.string().uuid('Invalid worker id')
})

export type Subtask = z.infer<typeof subtaskSchema>

export function SubtaskEditFormSheet({
	open,
	task,
	subtask,
	onOpenChange
}: SubtaskEditFormProps) {
	const queryClient = useQueryClient()

	const form = useForm<Subtask>({
		resolver: zodResolver(subtaskSchema),
		defaultValues: {
			name: subtask.name || '',
			description: subtask.description || '',
			taskId: task.id || '', 
			workerId: subtask.workerId || ''
		}
	})

	const { data } = useQuery({
		queryKey: ['get-users'],
		queryFn: () => getAllUsers({ role: 'WORKER' })
	})

	const { mutateAsync } = useMutation({
		mutationKey: ['subtask-edit'],
		mutationFn: (values: z.infer<typeof subtaskSchema>) =>
			patchSubtask(subtask.id, values),
		onSuccess() {
			queryClient.refetchQueries({ queryKey: ['get-tasks'] })
			toast.success('Subtask updated successfully')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ??
				'Error updating subtask'
			toast.error(message)
		}
	})

	useEffect(() => {
		form.reset({
			name: subtask.name || '',
			description: subtask.description || '',
			taskId: task.id,
			workerId: subtask.workerId || ''
		})
	}, [subtask, task])

	async function onSubmit(values: Subtask) {
		await mutateAsync(values)
	}

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent className='flex flex-col'>
				<SheetHeader>
					<SheetTitle>Edit Subtask</SheetTitle>
					<SheetDescription>
						Update the details for the subtask.
					</SheetDescription>
				</SheetHeader>

				<div className='flex-1 overflow-auto p-4'>
					<form onSubmit={form.handleSubmit(onSubmit)}>
						<FieldGroup>
							<Controller
								name='name'
								control={form.control}
								render={({
									field,
									fieldState
								}) => (
									<Field
										data-invalid={
											fieldState.invalid
										}
									>
										<FieldLabel>
											Name
										</FieldLabel>

										<Input
											{...field}
											placeholder='Enter subtask name'
										/>

										{fieldState.error && (
											<FieldError
												errors={[
													fieldState.error
												]}
											/>
										)}
									</Field>
								)}
							/>

							<Controller
								name='description'
								control={form.control}
								render={({
									field,
									fieldState
								}) => (
									<Field
										data-invalid={
											fieldState.invalid
										}
									>
										<FieldLabel>
											Description
										</FieldLabel>

										<Textarea
											{...field}
											placeholder='Enter description'
										/>

										{fieldState.error && (
											<FieldError
												errors={[
													fieldState.error
												]}
											/>
										)}
									</Field>
								)}
							/>

							<Controller
								name='workerId'
								control={form.control}
								render={({
									field,
									fieldState
								}) => (
									<Field
										data-invalid={
											fieldState.invalid
										}
									>
										<FieldLabel>
											Worker
										</FieldLabel>

										<Select
											value={
												field.value
											}
											onValueChange={
												field.onChange
											}
										>
											<SelectTrigger>
												<SelectValue placeholder='Select worker' />
											</SelectTrigger>

											<SelectContent>
												{data?.items.map(
													worker => (
														<SelectItem
															key={
																worker?.id
															}
															value={
																worker?.id
															}
														>
															{
																worker?.firstname
															}{' '}
															{
																worker?.lastname
															}
														</SelectItem>
													)
												)}
											</SelectContent>
										</Select>

										{fieldState.error && (
											<FieldError
												errors={[
													fieldState.error
												]}
											/>
										)}
									</Field>
								)}
							/>
						</FieldGroup>

						<div className='mt-5 flex items-center gap-2'>
							<Button type='submit'>Edit</Button>
							<Button
								type='button'
								variant='outline'
								onClick={() =>
									onOpenChange(false)
								}
							>
								Cancel
							</Button>
						</div>
					</form>
				</div>
			</SheetContent>
		</Sheet>
	)
}

export function SubtaskEditFormSheetTrigger({
	subtask,
	task
}: {
	subtask: SubtaskResponse
	task: TaskResponse
}) {
	const [open, setOpen] = useState<boolean>(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant='outline'
				className='w-full'
			>
				Edit
			</Button>

			<SubtaskEditFormSheet
				open={open}
				task={task}
				subtask={subtask}
				onOpenChange={setOpen}
			/>
		</>
	)
}
