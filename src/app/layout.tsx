import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/shared/ui/layout/Navbar'
import Providers from '@/shared/ui/providers/Providers'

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
			<body className="antialiased min-h-screen pt-16 selection:bg-primary selection:text-primary-foreground font-sans">
				<Providers>
					<Navbar />
					{children}
				</Providers>
			</body>
		</html>
	)
}
