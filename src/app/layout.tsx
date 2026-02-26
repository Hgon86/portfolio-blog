import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import CustomCursor from '@/components/animations/CustomCursor'
import Providers from '@/components/providers/Providers'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: 'Hong Gildong - Frontend Developer',
	description: 'Personal portfolio and blog of Hong Gildong.',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="ko" className="scroll-smooth">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen pt-16 selection:bg-primary selection:text-primary-foreground`}
			>
				<Providers>
					<CustomCursor />
					<Navbar />
					{children}
				</Providers>
			</body>
		</html>
	)
}
