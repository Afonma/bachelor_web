'use client'

import {
	IconChevronRight,
	IconChevronsDown,
	IconLogout
} from '@tabler/icons-react'
import { Settings } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'

import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger
} from '@/components/ui/collapsible'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarRail
} from '@/components/ui/sidebar'

import { navItems } from '@/constants/data'

import { cookies } from '@/lib/cookie'

import { Icons } from '../shared/icons'
import { UserAvatarProfile } from '../shared/user-avatar-profile'

import { useGetMe, useLogout } from '@/api/hooks'
import { ROUTES } from '@/constants'

export const company = {
	name: 'GIZ.',
	logo: (
		<>
			<img
				className='rounded-md'
				src='https://assets.weforum.org/organization/image/MWSs8SnwHE-q5-4TnN5I4JrM7a51K6EFS1hcjPODEq0.jpg'
				alt='logo'
			/>
		</>
	),
	plan: 'Admin panel'
}

export default function AppSidebar() {
	const pathname = usePathname()
	const router = useRouter()

	const { data } = useGetMe()

	const filteredNavItems = navItems.filter(item => {
		if (data?.role === 'ADMIN') return true
		return item.roles?.includes(data?.role || '')
	})

	const { mutate } = useLogout({
		onSuccess() {
			cookies.remove('accessToken')
			router.push(ROUTES.AUTH.LOGIN)
		},
		onError(error: any) {
			toast.error(
				error.response?.data?.message ?? 'Помилка при виході'
			)
		}
	})

	return (
		<Sidebar variant='inset' collapsible='icon'>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton size='lg' asChild>
							<Link href='/dashboard/overview'>
								<div className='text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg bg-black dark:bg-zinc-500'>
									{company.logo}
								</div>
								<div className='flex flex-col gap-0.5 leading-none'>
									<span className='font-semibold'>
										{company.name}
									</span>
									<span className='text-muted-foreground text-xs'>
										{company.plan}
									</span>
								</div>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent className='overflow-x-hidden'>
				<SidebarGroup>
					<SidebarGroupLabel>Overview</SidebarGroupLabel>
					<SidebarMenu>
						{filteredNavItems.map(item => {
							const Icon = item.icon
								? Icons[item.icon]
								: Icons.logo
							return item?.items &&
								item?.items?.length > 0 ? (
								<Collapsible
									key={item.title}
									asChild
									defaultOpen={
										item.isActive
									}
									className='group/collapsible'
								>
									<SidebarMenuItem>
										<CollapsibleTrigger
											asChild
										>
											<SidebarMenuButton
												tooltip={
													item.title
												}
												isActive={
													pathname ===
													item.url
												}
											>
												{item.icon && (
													<Icon />
												)}
												<span>
													{
														item.title
													}
												</span>
												<IconChevronRight className='ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
											</SidebarMenuButton>
										</CollapsibleTrigger>
										<CollapsibleContent>
											<SidebarMenuSub>
												{item.items?.map(
													subItem => (
														<SidebarMenuSubItem
															key={
																subItem.title
															}
														>
															<SidebarMenuSubButton
																asChild
																isActive={
																	pathname ===
																	subItem.url
																}
															>
																<Link
																	href={
																		subItem.url
																	}
																>
																	<span>
																		{
																			subItem.title
																		}
																	</span>
																</Link>
															</SidebarMenuSubButton>
														</SidebarMenuSubItem>
													)
												)}
											</SidebarMenuSub>
										</CollapsibleContent>
									</SidebarMenuItem>
								</Collapsible>
							) : (
								<SidebarMenuItem
									key={item.title}
								>
									<SidebarMenuButton
										asChild
										tooltip={item.title}
										isActive={
											pathname ===
											item.url
										}
									>
										<Link
											href={
												item.url
											}
										>
											<Icon />
											<span>
												{
													item.title
												}
											</span>
										</Link>
									</SidebarMenuButton>
								</SidebarMenuItem>
							)
						})}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>

			{data && (
				<SidebarFooter>
					<SidebarMenu>
						<SidebarMenuItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<SidebarMenuButton
										size='lg'
										className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
									>
										{data && (
											<UserAvatarProfile
												className='h-8 w-8 rounded-lg'
												showInfo
												user={
													data
												}
											/>
										)}
										<IconChevronsDown className='ml-auto size-4' />
									</SidebarMenuButton>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
									side='bottom'
									align='end'
									sideOffset={4}
								>
									<DropdownMenuLabel className='p-0 font-normal'>
										<div className='px-1 py-1.5'>
											{data && (
												<UserAvatarProfile
													className='h-8 w-8 rounded-lg'
													showInfo
													user={
														data
													}
												/>
											)}
										</div>
									</DropdownMenuLabel>
									<DropdownMenuSeparator />

									<DropdownMenuGroup>
										<DropdownMenuItem
											onClick={() =>
												router.push(
													'http://localhost:14701/account/settings'
												)
											}
										>
											<Settings className='mr-2 h-4 w-4' />
											Settings
										</DropdownMenuItem>
									</DropdownMenuGroup>
									<DropdownMenuSeparator />
									<DropdownMenuItem
										onClick={() =>
											mutate()
										}
									>
										<IconLogout className='mr-2 h-4 w-4' />
										Log out
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarFooter>
			)}
			<SidebarRail />
		</Sidebar>
	)
}
