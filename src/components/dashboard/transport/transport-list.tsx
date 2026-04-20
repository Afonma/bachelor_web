'use client'

import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import PageContainer from '@/components/shared/page-container'
import { buttonVariants } from '@/components/ui/button'
import { Heading } from '@/components/ui/heading'
import { Separator } from '@/components/ui/separator'

import { cn } from '@/lib/utils'

import { TransportTable } from './transport-table'
import { columns } from './transport-table/columns'
import { getAllTransports } from '@/api/requests'

export function TransportList() {
	const [page, setPage] = useState(1)
	const [search, setSearch] = useState('')

	const { data } = useQuery({
		queryKey: ['get-transports', page, search],
		queryFn: () =>
			getAllTransports({
				page,
				search,
				limit: 20
			}),
		enabled: true
	})

	return (
		<PageContainer scrollable={false}>
			<div className='flex flex-1 flex-col space-y-4'>
				<div className='flex items-start justify-between'>
					<Heading
						title='Transports'
						description='Manage transports (server-side table functions).'
					/>
					<Link
						href='/dashboard/transport/new'
						className={cn(
							buttonVariants(),
							'text-xs md:text-sm'
						)}
					>
						<Plus className='mr-2 h-4 w-4' /> Add
					</Link>
				</div>

				<Separator />
				<TransportTable
					data={data?.items ?? []}
					totalItems={data?.meta.total ?? 0}
					page={page}
					pageSize={20}
					search={search}
					onSearchChange={value => {
						setSearch(value)
						setPage(1)
					}}
					onPageChange={setPage}
					columns={columns}
				/>
			</div>
		</PageContainer>
	)
}
