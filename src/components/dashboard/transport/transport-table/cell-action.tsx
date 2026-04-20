'use client'

import { IconDotsVertical, IconEdit, IconTrash } from '@tabler/icons-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

import { AlertModal } from '@/components/shared/alert-modal'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

import { TransportResponse } from '@/api/generated'
import { removeTransport } from '@/api/requests'

interface CellActionProps {
	data: TransportResponse
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
	const [loading] = useState(false)
	const [open, setOpen] = useState(false)
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate } = useMutation({
		mutationKey: ['remove tranpsort', data.id],
		mutationFn: () => removeTransport(data.id),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get-transports']
			})

			toast.success('Transport removed')
			setOpen(false)

			window.location.reload()
		},
		onError(error: any) {
			toast.error(
				error.response?.data?.message ??
					'Error deleting manufacturer'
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
					<DropdownMenuLabel>Actions</DropdownMenuLabel>

					<DropdownMenuItem
						onClick={() =>
							router.push(
								`/dashboard/transport/${data.id}`
							)
						}
					>
						<IconEdit className='mr-2 h-4 w-4' /> Edit
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => setOpen(true)}>
						<IconTrash className='mr-2 h-4 w-4' />{' '}
						Delete
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</>
	)
}
