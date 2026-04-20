'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Factory } from 'lucide-react'

import { Badge } from '@/components/ui/badge'

import { formatDate } from '@/lib/utils'

import { CellAction } from './cell-action'
import type { TransportResponse } from '@/api/generated'

export const columns: ColumnDef<TransportResponse>[] = [
	{
		accessorKey: 'image',
		header: 'IMAGE',
		cell: ({ cell }) => {
			return (
				<div className='relative aspect-square max-h-32 max-w-32'>
					<img
						src={cell.getValue<
							TransportResponse['image']
						>()}
						alt='photo'
						className='!h-32 !min-w-32 rounded-lg border object-cover'
					/>
				</div>
			)
		},
		meta: {
			label: 'IMAGE'
		}
	},
	{
		id: 'name',
		accessorKey: 'name',
		header: 'NAME',
		cell: ({ cell }) => (
			<div>{cell.getValue<TransportResponse['name']>()}</div>
		),
		meta: {
			label: 'NAME'
		}
	},
	{
		id: 'year',
		accessorKey: 'year',
		header: 'YEAR',
		cell: ({ cell }) => (
			<div>{cell.getValue<TransportResponse['year']>()}</div>
		)
	},
	{
		id: 'manufacturer',
		accessorKey: 'manufacturer',
		header: 'MANUFACTURER',
		cell: ({ cell }) => (
			<div>
				{
					cell.getValue<TransportResponse['manufacturer']>()
						?.name
				}
			</div>
		)
	},
	{
		id: 'status',
		accessorKey: 'status',
		header: 'STATUS',
		cell: ({ cell }) => (
			<div>
				{
					<Badge>
						{cell.getValue<
							TransportResponse['status']
						>()}
					</Badge>
				}
			</div>
		),
		meta: {
			label: 'STATUS'
		}
	},
	{
		id: 'createdAt',
		accessorKey: 'createdAt',
		header: 'CREATED',
		cell: ({ cell }) => (
			<div>
				{formatDate(
					cell.getValue<TransportResponse['createdAt']>()
				)}
			</div>
		),
		meta: {
			label: 'CREATED',
			placeholder: 'Search transport...',
			variant: 'text',
			icon: Factory
		},
		enableColumnFilter: true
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
