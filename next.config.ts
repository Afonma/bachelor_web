import type { NextConfig } from 'next'
import path from 'node:path'

const nextConfig: NextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	turbopack: {
		root: path.join(process.cwd())
	},
	output: 'standalone',
	trailingSlash: false,
	skipTrailingSlashRedirect: true,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: '*'
			}
		]
	},
	experimental: {
		optimizePackageImports: ['tailwindcss']
	}
}

export default nextConfig
