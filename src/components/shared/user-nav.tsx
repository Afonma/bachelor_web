'use client'

import { IconLogout } from '@tabler/icons-react'
import { Settings } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'

import { cookies } from '@/lib/cookie'

import { UserAvatarProfile } from './user-avatar-profile'
import { useGetMe, useLogout } from '@/api/hooks'
import { ROUTES } from '@/constants'

export function UserNav() {
	const router = useRouter()

	const { data } = useGetMe()

	const { mutate } = useLogout({
		onSuccess() {
			cookies.remove('accessToken')
			router.push(ROUTES.AUTH.LOGIN)
		},
		onError(error: any) {
			toast.error(error.response?.data?.message ?? 'Logout error')
		}
	})

	return (
		<DropdownMenu>
			{data ? (
				<DropdownMenuTrigger asChild>
					<Button
						variant='ghost'
						className='relative h-8 w-8 rounded-full'
					>
						<UserAvatarProfile user={data} />
					</Button>
				</DropdownMenuTrigger>
			) : (
				<Skeleton className='size-10 rounded-full' />
			)}
			<DropdownMenuContent
				className='w-56'
				align='end'
				sideOffset={10}
				forceMount
			>
				<DropdownMenuLabel className='font-normal'>
					<div className='flex flex-col space-y-1'>
						<p className='text-sm leading-none font-medium'>
							{data?.firstname} {data?.lastname}
						</p>
						<p className='text-muted-foreground text-xs leading-none'>
							{data?.email}
						</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuItem
						onClick={() =>
							router.push(
								'http://localhost:3000/account/settings'
							)
						}
					>
						<Settings className='mr-2 size-4' />
						Settings
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => mutate()}>
					<IconLogout className='mr-2 size-4' />
					Log out
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
