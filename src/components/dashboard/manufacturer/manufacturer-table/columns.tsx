'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Factory } from 'lucide-react'

import { CellAction } from './cell-action'
import { ManufacturerResponse } from '@/api/generated'

export const columns: ColumnDef<ManufacturerResponse>[] = [
	{
		id: 'name',
		accessorKey: 'name',
		header: 'NAME',
		cell: ({ cell }) => (
			<div>{cell.getValue<ManufacturerResponse['name']>()}</div>
		),
		meta: {
			label: 'НАЗВА',
			placeholder: 'Search manufacturer...',
			variant: 'text',
			icon: Factory
		}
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
