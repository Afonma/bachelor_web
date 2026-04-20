'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Calendar, Factory, Truck, Users } from 'lucide-react'

import { Badge } from '@/components/ui/badge'

import { CellAction } from './cell-action'
import type { TaskResponse } from '@/api/generated'

export const columns: ColumnDef<TaskResponse>[] = [
	{
		id: 'name',
		accessorKey: 'name',
		header: 'NAME',
		cell: ({ cell }) => (
			<div className='w-50 truncate'>
				{cell.getValue<TaskResponse['name']>()}
			</div>
		),
		meta: {
			label: 'NAME',
			placeholder: 'Search task...',
			variant: 'text',
			icon: Factory
		}
	},
	{
		id: 'description',
		accessorKey: 'description',
		header: 'DESCRIPTION',
		cell: ({ cell }) => (
			<div className='w-50 truncate'>
				{cell.getValue<TaskResponse['description']>()}
			</div>
		)
	},
	{
		id: 'status',
		accessorKey: 'status',
		header: 'STATUS',
		cell: ({ cell }) => (
			<Badge>{cell.getValue<TaskResponse['status']>()}</Badge>
		)
	},
	{
		id: 'startDate',
		accessorKey: 'startDate',
		header: 'START DATE',
		cell: ({ cell }) => {
			const date = cell.getValue<TaskResponse['startDate']>()
			return <div>{new Date(date).toLocaleDateString()}</div>
		},
		meta: {
			label: 'START DATE',
			variant: 'date',
			icon: Calendar
		}
	},
	{
		id: 'endDate',
		accessorKey: 'endDate',
		header: 'END DATE',
		cell: ({ cell }) => {
			const date = cell.getValue<TaskResponse['endDate']>()
			return <div>{new Date(date).toLocaleDateString()}</div>
		},
		meta: {
			label: 'END DATE',
			variant: 'date',
			icon: Calendar
		}
	},
	{
		id: 'transport',
		accessorKey: 'transport',
		header: 'TRANSPORT',
		cell: ({ cell }) => (
			<div>{cell.getValue<TaskResponse['transport']>()?.name}</div>
		),
		meta: {
			label: 'TRANSPORT',
			variant: 'text',
			icon: Truck
		}
	},
	{
		id: 'team',
		accessorKey: 'team',
		header: 'TEAM',
		cell: ({ cell }) => (
			<div>{cell.getValue<TaskResponse['team']>()?.name}</div>
		),
		meta: {
			label: 'TEAM',
			variant: 'text',
			icon: Users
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
