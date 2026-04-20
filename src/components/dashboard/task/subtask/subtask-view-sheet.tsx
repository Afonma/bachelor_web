import { IconEye } from '@tabler/icons-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle
} from '@/components/ui/sheet'

import { SubtaskEditFormSheetTrigger } from './subtask-edit-sheet'
import type { TaskResponse } from '@/api/generated'
import { useGetMe } from '@/api/hooks'
import { patchSubtask } from '@/api/requests'

interface SubtaskEditFormProps {
	open: boolean
	task: TaskResponse
	onOpenChange: (open: boolean) => void
}

export function SubtaskViewSheet({
	open,
	task,
	onOpenChange
}: SubtaskEditFormProps) {
	const { data } = useGetMe()

	const queryClient = useQueryClient()

	const finalizeMutation = useMutation({
		mutationKey: ['finalize-subtask'],
		mutationFn: (id: string) =>
			patchSubtask(id, { status: 'COMPLETED' }),
		onSuccess: () => {
			queryClient.refetchQueries({ queryKey: ['get-tasks'] })
			queryClient.refetchQueries({ queryKey: ['task', task.id] })

			toast.success('Subtask finalized successfully')
		},
		onError: (error: any) => {
			console.error('Error finalizing subtask:', error)
		}
	})

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent className='flex flex-col gap-0'>
				<SheetHeader className='border-b'>
					<SheetTitle>View Subtask</SheetTitle>
					<SheetDescription>
						View the details for the subtask.
					</SheetDescription>
				</SheetHeader>

				<div className='flex-1 overflow-auto p-4'>
					<div className='flex flex-col gap-4'>
						{task?.subTasks?.map((subtask: any) => (
							<Card
								key={subtask.id}
								className='p-4'
							>
								<CardContent className='space-y-2 p-0'>
									<div>
										<h3 className='text-lg font-semibold'>
											{subtask.name}
										</h3>

										<p className='text-muted-foreground text-sm break-words'>
											{subtask.description ||
												'No description'}
										</p>
									</div>

									<div className='text-sm'>
										<span className='font-medium'>
											Worker:
										</span>{' '}
										{
											subtask.worker
												.firstname
										}{' '}
										{
											subtask.worker
												.lastname
										}
										<div className='text-muted-foreground text-xs'>
											{
												subtask
													.worker
													.email
											}{' '}
											•{' '}
											{
												subtask
													.worker
													.phone
											}
										</div>
									</div>

									<div className='text-sm'>
										<span className='font-medium'>
											Status:
										</span>{' '}
										<Badge>
											{
												subtask.status
											}
										</Badge>
									</div>

									<div className='text-muted-foreground text-sm'>
										<div>
											Start:{' '}
											{new Date(
												task.startDate
											).toLocaleDateString()}
										</div>
										<div>
											End:{' '}
											{new Date(
												task.endDate
											).toLocaleDateString()}
										</div>
									</div>

									{task.transport && (
										<div className='text-sm'>
											<span className='font-medium'>
												Transport:
											</span>{' '}
											{
												task
													.transport
													.manufacturer
													.name
											}{' '}
											{
												task
													.transport
													.name
											}
										</div>
									)}

									{task.team && (
										<div className='text-sm'>
											<span className='font-medium'>
												Team:
											</span>{' '}
											{
												task
													.team
													.name
											}
										</div>
									)}

									<Separator className='my-2' />

									<Button
										className='w-full'
										onClick={() =>
											finalizeMutation.mutate(
												subtask.id
											)
										}
										disabled={
											subtask.status ===
												'COMPLETED' ||
											finalizeMutation.isPending
										}
										isLoading={
											finalizeMutation.isPending
										}
									>
										{subtask.status ===
										'COMPLETED'
											? 'Completed'
											: 'Finalize'}
									</Button>

									{data?.role ===
										'ADMIN' || data?.role === 'HEADWORKER' && (
										<SubtaskEditFormSheetTrigger
											task={task}
											subtask={{
												...subtask,
												workerId: subtask
													.worker
													.id,
												teamId:
													task
														.team
														?.id ??
													''
											}}
										/>
									)}
								</CardContent>
							</Card>
						))}

						{!task?.subTasks?.length && (
							<div className='text-muted-foreground text-center'>
								No subtasks found.
							</div>
						)}
					</div>
				</div>
			</SheetContent>
		</Sheet>
	)
}

export function SubtaskViewSheetTrigger({ task }: { task: TaskResponse }) {
	const [open, setOpen] = useState<boolean>(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant='ghost'
				size='sm'
				className='w-full justify-start rounded-sm! px-2! py-1.5! font-normal'
			>
				<IconEye className='text-muted-foreground mr-2 h-4 w-4' />
				View
			</Button>

			<SubtaskViewSheet
				open={open}
				task={task}
				onOpenChange={setOpen}
			/>
		</>
	)
}
