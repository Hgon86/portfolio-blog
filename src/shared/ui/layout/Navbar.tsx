import Link from 'next/link'

export function Navbar() {
	return (
		<header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
			<div className="container mx-auto px-6 h-16 flex items-center justify-between">
				<Link href="/" className="text-xl font-bold tracking-tighter">
					gildong.dev
				</Link>
				<nav className="flex items-center gap-6 text-sm font-medium">
					<Link href="/about" className="hover:text-primary transition-colors">
						About
					</Link>
					<Link
						href="/projects"
						className="hover:text-primary transition-colors"
					>
						Projects
					</Link>
					<Link href="/blog" className="hover:text-primary transition-colors">
						Blog
					</Link>
				</nav>
			</div>
		</header>
	)
}
