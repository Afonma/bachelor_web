'use client'

import {
	ColumnDef,
	flexRender,
	getCoreRowModel,
	useReactTable
} from '@tanstack/react-table'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow
} from '@/components/ui/table'

interface ManufacturerTableParams<TData, TValue> {
	data: TData[]
	columns: ColumnDef<TData, TValue>[]

	page: number
	totalItems: number
	pageSize: number

	search: string
	onSearchChange: (value: string) => void
	onPageChange: (page: number) => void
}

export function ManufacturerTable<TData, TValue>({
	data,
	columns,
	page,
	totalItems,
	pageSize,
	search,
	onSearchChange,
	onPageChange
}: ManufacturerTableParams<TData, TValue>) {
	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel()
	})

	const totalPages = Math.ceil(totalItems / pageSize)

	return (
		<div className='flex h-full flex-col space-y-4'>
			<Input
				placeholder='Search manufacturer...'
				value={search}
				onChange={e => onSearchChange(e.target.value)}
				className='max-w-sm'
			/>

			<div className='flex-1 overflow-auto rounded-md border'>
				<Table>
					<TableHeader>
						{table
							.getHeaderGroups()
							.map(headerGroup => (
								<TableRow key={headerGroup.id}>
									{headerGroup.headers.map(
										header => (
											<TableHead
												key={
													header.id
												}
											>
												{header.isPlaceholder
													? null
													: flexRender(
															header
																.column
																.columnDef
																.header,
															header.getContext()
														)}
											</TableHead>
										)
									)}
								</TableRow>
							))}
					</TableHeader>

					<TableBody>
						{table.getRowModel().rows.length ? (
							table.getRowModel().rows.map(row => (
								<TableRow key={row.id}>
									{row
										.getVisibleCells()
										.map(cell => (
											<TableCell
												key={
													cell.id
												}
											>
												{flexRender(
													cell
														.column
														.columnDef
														.cell,
													cell.getContext()
												)}
											</TableCell>
										))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={columns.length}
								>
									Result not found
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>

			<div className='flex items-center justify-between'>
				<div className='text-muted-foreground text-sm'>
					Page {page} of {totalPages}
				</div>

				<div className='flex gap-2'>
					<Button
						variant='outline'
						disabled={page === 1}
						onClick={() => onPageChange(page - 1)}
					>
						Prev
					</Button>

					<Button
						variant='outline'
						disabled={page === totalPages}
						onClick={() => onPageChange(page + 1)}
					>
						Next
					</Button>
				</div>
			</div>
		</div>
	)
}
