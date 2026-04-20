import { Icons } from '@/components/shared/icons'

export interface NavItem {
	title: string
	url: string
	disabled?: boolean
	external?: boolean
	shortcut?: [string, string]
	icon?: keyof typeof Icons
	label?: string
	roles?: string[]
	description?: string
	isActive?: boolean
	items?: NavItem[]
}

export interface NavItemWithChildren extends NavItem {
	items: NavItemWithChildren[]
}

export interface NavItemWithOptionalChildren extends NavItem {
	items?: NavItemWithChildren[]
}

export const navItems: NavItem[] = [
	{
		title: 'Dashboard',
		url: '/dashboard/overview',
		icon: 'dashboard',
		shortcut: ['d', 'd'],
		isActive: false,
		roles: ['ADMIN'],
		items: []
	},
	{
		title: 'Team',
		url: '/dashboard/team',
		icon: 'team',
		shortcut: ['t', 't'],
		isActive: false,
		roles: ['ADMIN'],
		items: []
	},
	{
		title: 'Task',
		url: '/dashboard/task',
		icon: 'task',
		shortcut: ['t', 'k'],
		isActive: false,
		roles: ['ADMIN', 'HEADWORKER', 'WORKER'],
		items: []
	},
	{
		title: 'Chat',
		url: '/dashboard/chat',
		icon: 'chat',
		shortcut: ['c', 'c'],
		isActive: false,
		roles: ['ADMIN', 'HEADWORKER', 'WORKER'],
		items: []
	},
	{
		title: 'Transport',
		url: '/dashboard/transport',
		icon: 'transport',
		shortcut: ['t', 't'],
		isActive: false,
		roles: ['ADMIN'],
		items: []
	},
	{
		title: 'Manufacturer',
		url: '/dashboard/manufacturer',
		icon: 'manufacturer',
		shortcut: ['m', 'm'],
		isActive: false,
		roles: ['ADMIN'],
		items: []
	},
	{
		title: 'User',
		url: '/dashboard/user',
		icon: 'user',
		shortcut: ['u', 'u'],
		isActive: false,
		roles: ['ADMIN'],
		items: []
	}
]
