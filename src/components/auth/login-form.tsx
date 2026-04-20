'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { LucideEye, LucideEyeOff } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

import { cookies } from '@/lib/cookie'

import { AuthWrapper } from './auth-wrapper'
import { useLogin } from '@/api/hooks'
import { ROUTES } from '@/constants'

const loginSchema = z.object({
	email: z
		.string()
		.email({ message: 'Please enter a valid email address' }),
	password: z
		.string()
		.min(6, { message: 'Password must be at least 6 characters long' })
		.max(128, {
			message: 'Password must not exceed 128 characters'
		})
})

export type Login = z.infer<typeof loginSchema>

export function LoginForm() {
	const [isVisible, setIsVisible] = useState<boolean>(false)

	const router = useRouter()

	const { mutateAsync, isPending } = useLogin({
		onSuccess(data) {
			if (
				'accessToken' in data &&
				data?.refreshToken &&
				typeof data.accessToken === 'string'
			) {
				cookies.set('accessToken', data.accessToken, {
					expires: 30
				})
				cookies.set('refreshToken', data.refreshToken, {
					expires: 30
				})
				router.push(ROUTES.DASHBOARD.ROOT)
			}
		},
		onError(error: any) {
			const message = error.response?.data?.message ?? 'Login error'

			toast.error(message)
		}
	})

	const form = useForm<Login>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: '',
			password: ''
		}
	})

	async function onSubmit(values: Login) {
		await mutateAsync(values)
	}

	return (
		<AuthWrapper
			heading='Sign in to your account'
			description='To access the site, use your email and password that you provided during registration'
		>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<div className='space-y-4'>
						<FormField
							control={form.control}
							name='email'
							render={({ field }) => (
								<FormItem>
									<FormLabel>
										Email
									</FormLabel>
									<FormControl>
										<Input
											placeholder='tony@starkindustries.com'
											autoComplete='email'
											disabled={
												isPending
											}
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='password'
							render={({ field }) => (
								<FormItem>
									<div className='flex items-center justify-between'>
										<FormLabel>
											Password
										</FormLabel>
									</div>
									<div className='relative'>
										<FormControl>
											<Input
												type={
													isVisible
														? 'text'
														: 'password'
												}
												placeholder='******'
												disabled={
													isPending
												}
												{...field}
											/>
										</FormControl>

										<div
											className='absolute top-1.5 right-3 cursor-pointer'
											onClick={() =>
												setIsVisible(
													!isVisible
												)
											}
										>
											{isVisible ? (
												<LucideEyeOff className='size-5 opacity-50 hover:opacity-80' />
											) : (
												<LucideEye className='size-5 opacity-50 hover:opacity-80' />
											)}
										</div>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Button
							type='submit'
							disabled={isPending}
							isLoading={isPending}
							className='w-full'
						>
							Continue
						</Button>
					</div>
				</form>
			</Form>
		</AuthWrapper>
	)
}
