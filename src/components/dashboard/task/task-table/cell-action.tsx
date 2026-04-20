'use client'

import {
	IconDotsVertical,
	IconEdit,
	IconLayoutKanban,
	IconTrash
} from '@tabler/icons-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

import { AlertModal } from '@/components/shared/alert-modal'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuPortal,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import { SubtaskNewFormSheetTrigger } from '../subtask/subtask-new-sheet'
import { SubtaskViewSheetTrigger } from '../subtask/subtask-view-sheet'

import type { TaskResponse } from '@/api/generated'
import { useGetMe } from '@/api/hooks'
import { removeTask } from '@/api/requests'

interface CellActionProps {
	data: TaskResponse
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
	const [loading] = useState(false)
	const [open, setOpen] = useState(false)
	const router = useRouter()

	const queryClient = useQueryClient()

	const { data: user } = useGetMe()

	const { mutate } = useMutation({
		mutationKey: ['remove task', data.id],
		mutationFn: () => removeTask(data.id),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get-tasks']
			})

			toast.success('Task successfully remove')
			setOpen(false)

			router.refresh()
		},
		onError(error: any) {
			toast.error(
				error.response?.data?.message ??
					'Error with remove task'
			)
		}
	})

	return (
		<>
			<AlertModal
				isOpen={open}
				onClose={() => setOpen(false)}
				onConfirm={mutate}
				loading={loading}
			/>
			<DropdownMenu modal={false}>
				<DropdownMenuTrigger asChild>
					<Button variant='ghost' className='h-8 w-8 p-0'>
						<span className='sr-only'>Open menu</span>
						<IconDotsVertical className='h-4 w-4' />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align='end'>
					<DropdownMenuGroup>
						<DropdownMenuLabel>
							Actions
						</DropdownMenuLabel>

						{user?.role === 'ADMIN' || user?.role === 'HEADWORKER'  ? (
							<>
								<DropdownMenuSub>
									<DropdownMenuSubTrigger className='w-full px-2 py-1.5'>
										<IconLayoutKanban className='text-muted-foreground mr-4 h-4 w-4' />
										Extra
									</DropdownMenuSubTrigger>
									<DropdownMenuPortal>
										<DropdownMenuSubContent>
											<SubtaskNewFormSheetTrigger
												task={
													data
												}
											/>
											<SubtaskViewSheetTrigger
												task={
													data
												}
											/>
										</DropdownMenuSubContent>
									</DropdownMenuPortal>
								</DropdownMenuSub>

								{user.role === 'ADMIN' && (
									<>
										<DropdownMenuItem
											onClick={() =>
												router.push(
													`/dashboard/task/${data.id}`
												)
											}
										>
											<IconEdit className='mr-2 h-4 w-4' />{' '}
											Edit
										</DropdownMenuItem>

										<DropdownMenuItem
											onClick={() =>
												setOpen(true)
											}
										>
											<IconTrash className='mr-2 h-4 w-4' />{' '}
											Delete
										</DropdownMenuItem>
									</>
								)}
							</>
						) : (
							<SubtaskViewSheetTrigger
								task={data}
							/>
						)}
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
		</>
	)
}
