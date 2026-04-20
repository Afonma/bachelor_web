'use client'

import { useQuery } from '@tanstack/react-query'

import PageContainer from '@/components/shared/page-container'
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle
} from '@/components/ui/card'

import { getStatistics } from '@/api/requests'

export default function Statistics() {
	const { data } = useQuery({
		queryKey: ['statistics'],
		queryFn: () => getStatistics()
	})

	return (
		<PageContainer>
			<div className='flex flex-1 flex-col space-y-2'>
				<div className='flex items-center justify-between space-y-2'>
					<h2 className='text-2xl font-bold tracking-tight'>
						Hi, nice to see you again 👋
					</h2>
				</div>

				<div className='*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs md:grid-cols-2 lg:grid-cols-3'>
					<Card className='@container/card'>
						<CardHeader>
							<CardDescription>
								Total Teams
							</CardDescription>
							<CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
								{data?.teams || 0}
							</CardTitle>
						</CardHeader>
						<CardFooter className='flex-col items-start gap-1.5 text-sm'>
							<div className='flex gap-2 font-medium'>
								Overall count
							</div>
							<div className='text-muted-foreground'>
								Total number of teams
							</div>
						</CardFooter>
					</Card>

					<Card className='@container/card'>
						<CardHeader>
							<CardDescription>
								Users
							</CardDescription>
							<CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
								{data?.workers || 0}
							</CardTitle>
						</CardHeader>
						<CardFooter className='flex-col items-start gap-1.5 text-sm'>
							<div className='flex gap-2 font-medium'>
								Registered accounts
							</div>
							<div className='text-muted-foreground'>
								Total users in the system
							</div>
						</CardFooter>
					</Card>

					<Card className='@container/card'>
						<CardHeader>
							<CardDescription>
								Transports
							</CardDescription>
							<CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
								{data?.transports || 0}
							</CardTitle>
						</CardHeader>
						<CardFooter className='flex-col items-start gap-1.5 text-sm'>
							<div className='flex gap-2 font-medium'>
								Number of transports
							</div>
							<div className='text-muted-foreground'>
								Available items
							</div>
						</CardFooter>
					</Card>
				</div>
			</div>
		</PageContainer>
	)
}
