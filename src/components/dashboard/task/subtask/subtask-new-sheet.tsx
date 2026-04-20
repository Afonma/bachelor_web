import { zodResolver } from '@hookform/resolvers/zod'
import { IconPlus } from '@tabler/icons-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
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
import { createSubtask, getAllUsers } from '@/api/requests'

interface SubtaskNewFormProps {
	open: boolean
	task: TaskResponse
	onOpenChange: (open: boolean) => void
}

const subtaskSchema = z.object({
	name: z.string().min(1, 'Name is required'),
	description: z.string().min(1, 'Description is required'),
	taskId: z.string().uuid('Invalid task id'),
	workerId: z.string().uuid('Invalid worker id')
})

export type Subtask = z.infer<typeof subtaskSchema>

export function SubtaskNewFormSheet({
	open,
	task,
	onOpenChange
}: SubtaskNewFormProps) {
	const queryClient = useQueryClient()

	const form = useForm<Subtask>({
		resolver: zodResolver(subtaskSchema),
		defaultValues: {
			name: '',
			description: '',
			taskId: task?.id,
			workerId: ''
		}
	})

	const { data } = useQuery({
		queryKey: ['get-users'],
		queryFn: () => getAllUsers({ role: 'WORKER' })
	})

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['subtask-create'],
		mutationFn: (values: z.infer<typeof subtaskSchema>) =>
			createSubtask(values),
		onSuccess() {
			queryClient.refetchQueries({ queryKey: ['get-tasks'] })
			toast.success('Subtask created successfully')
			form.reset()
		},
		onError(error: any) {
			const message =
				error.response?.data?.message ??
				'Error creating subtask'
			toast.error(message)
		}
	})

	async function onSubmit(values: Subtask) {
		await mutateAsync(values)
	}

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent className='flex flex-col'>
				<SheetHeader>
					<SheetTitle>New Subtask</SheetTitle>
					<SheetDescription>
						Fill in the details to create a new subtask.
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
											disabled={
												isPending
											}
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
											disabled={
												isPending
											}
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
											<SelectTrigger
												disabled={
													isPending
												}
											>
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
							<Button type='submit'>Add</Button>
							<Button
								type='button'
								variant='outline'
								disabled={isPending}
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

export function SubtaskNewFormSheetTrigger({ task }: { task: TaskResponse }) {
	const [open, setOpen] = useState<boolean>(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant='ghost'
				size='sm'
				className='w-full justify-start rounded-sm! px-2! py-1.5! font-normal'
			>
				<IconPlus className='text-muted-foreground mr-2 h-4 w-4' />
				Add
			</Button>

			<SubtaskNewFormSheet
				open={open}
				task={task}
				onOpenChange={setOpen}
			/>
		</>
	)
}
