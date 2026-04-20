import { Avatar, AvatarFallback } from '@/components/ui/avatar'

import { UserResponse } from '@/api/generated'

interface UserAvatarProfileProps {
	className?: string
	showInfo?: boolean
	user?: UserResponse
}

export function UserAvatarProfile({
	showInfo = false,
	user
}: UserAvatarProfileProps) {
	return (
		<div className='flex items-center gap-2'>
			<Avatar className='size-8'>
				<AvatarFallback className='rounded-lg'>
					{user?.firstname?.slice(0, 2)?.toUpperCase() ||
						'CN'}
				</AvatarFallback>
			</Avatar>
			{showInfo && (
				<div className='grid flex-1 text-left text-sm leading-tight'>
					<span className='truncate font-semibold'>
						{user?.firstname || ''}{' '}
						{user?.lastname || ''}
					</span>
					<span className='truncate text-xs'>
						{user?.email || ''}
					</span>
				</div>
			)}
		</div>
	)
}
