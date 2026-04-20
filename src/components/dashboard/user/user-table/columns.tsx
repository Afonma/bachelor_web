'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Text } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'

import { formatDate } from '@/lib/utils'

import { CellAction } from './cell-action'
import { UserResponse } from '@/api/generated'

export const columns: ColumnDef<UserResponse>[] = [
	{
		id: 'firstname',
		accessorKey: 'firstname',
		header: 'FIRSTNAME',
		cell: ({ cell }) => (
			<div className='flex items-center gap-3'>
				<Avatar className='size-8'>
					<AvatarFallback className='rounded-lg'>
						{cell
							.getValue<UserResponse['firstname']>()
							.slice(0, 2)
							?.toUpperCase() || 'CN'}
					</AvatarFallback>
				</Avatar>
				<span>
					{cell.getValue<UserResponse['firstname']>()}
				</span>
			</div>
		)
	},
	{
		id: 'email',
		accessorKey: 'email',
		header: 'EMAIL',
		cell: ({ cell }) => (
			<div>{cell.getValue<UserResponse['email']>()}</div>
		),
		meta: {
			label: 'EMAIL',
			placeholder: 'Search users...',
			variant: 'text',
			icon: Text
		}
	},
	{
		id: 'role',
		accessorKey: 'role',
		header: 'ROLE',
		cell: ({ cell }) =>
			`${cell.getValue<UserResponse['role']>()?.charAt(0)?.toUpperCase() || ''}${cell.getValue<UserResponse['role']>()?.slice(1)?.toLowerCase() || ''}`
	},
	{
		id: 'phone',
		accessorKey: 'phone',
		header: 'PHONE',
		cell: ({ cell }) =>
			cell.getValue<UserResponse['phone']>()
				? cell.getValue<UserResponse['phone']>()
				: 'Empty',
		meta: { label: 'PHONE' }
	},
	{
		id: 'isActive',
		accessorKey: 'isActive',
		header: 'ACTIVE',
		cell: ({ cell }) =>
			cell.getValue<UserResponse['isActive']>() ? 'Yes' : 'No'
	},
	{
		id: 'team',
		accessorKey: 'team',
		header: 'TEAM',
		cell: ({ cell }) => {
			const team = cell.getValue<UserResponse['team']>()

			if (!team) {
				return (
					<div className='text-muted-foreground'>
						No team
					</div>
				)
			}

			return <div>{team.name}</div>
		}
	},
	{
		id: 'createdAt',
		accessorKey: 'createdAt',
		header: 'DATE',
		cell: ({ cell }) => (
			<div>
				{formatDate(cell.getValue<UserResponse['createdAt']>())}
			</div>
		)
	},
	{
		id: 'actions',
		cell: ({ row }) => (
			<div className='flex items-center justify-end'>
				<CellAction data={row.original} />
			</div>
		)
	}
]
