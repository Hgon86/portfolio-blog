import { FadeUp } from '@/components/animations/FadeUp'
import { ArrowRight, Github, Mail, Linkedin } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
	return (
		<main className="min-h-screen flex flex-col items-center justify-center -mt-16 px-6 relative overflow-hidden">
			{/* 백그라운드 효과 (h-creations 느낌) */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10" />

			<section className="max-w-3xl text-center flex flex-col items-center z-10">
				<FadeUp delay={0.1}>
					<div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 mb-8 mx-auto shadow-2xl" />
				</FadeUp>

				<FadeUp delay={0.2}>
					<h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight">
						사용자 경험을 고민하는
						<br />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
							프론트엔드 개발자
						</span>
					</h1>
				</FadeUp>

				<FadeUp delay={0.3}>
					<p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl font-medium leading-relaxed">
						비즈니스 문제를 기술로 해결하는 것을 좋아합니다.
						<br />
						현재 React 생태계와 웹 성능 최적화에 깊이 빠져 있습니다.
					</p>
				</FadeUp>

				<FadeUp
					delay={0.4}
					className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
				>
					<Link
						href="/projects"
						className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
					>
						포트폴리오 보기
						<ArrowRight size={18} />
					</Link>
					<a
						href="mailto:hello@email.com"
						className="flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-bold hover:bg-secondary/80 transition-all"
					>
						연락하기
					</a>
				</FadeUp>

				<FadeUp
					delay={0.5}
					className="mt-16 flex items-center gap-6 text-muted-foreground"
				>
					<a
						href="https://github.com"
						target="_blank"
						rel="noreferrer"
						className="hover:text-primary transition-colors"
					>
						<Github size={24} />
					</a>
					<a
						href="https://linkedin.com"
						target="_blank"
						rel="noreferrer"
						className="hover:text-primary transition-colors"
					>
						<Linkedin size={24} />
					</a>
					<a
						href="mailto:hello@email.com"
						className="hover:text-primary transition-colors"
					>
						<Mail size={24} />
					</a>
				</FadeUp>
			</section>
		</main>
	)
}
