'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Factory } from 'lucide-react'

import { CellAction } from './cell-action'
import type { TeamResponse } from '@/api/generated'

export const columns: ColumnDef<TeamResponse>[] = [
	{
		id: 'name',
		accessorKey: 'name',
		header: 'NAME',
		cell: ({ cell }) => (
			<div>{cell.getValue<TeamResponse['name']>()}</div>
		),
		meta: {
			label: 'НАЗВА',
			placeholder: 'Search team...',
			variant: 'text',
			icon: Factory
		},
		enableColumnFilter: true
	},
	{
		id: 'users',
		accessorKey: 'users',
		header: 'USERS',
		cell: ({ cell }) => (
			<div>{cell.getValue<TeamResponse['users']>().length}</div>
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
