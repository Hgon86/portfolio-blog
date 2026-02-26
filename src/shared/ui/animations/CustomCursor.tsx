'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
	const cursorRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const cursor = cursorRef.current
		if (!cursor) return

		// GSAP을 사용한 매우 부드러운 마우스 추적 (애니메이션이 포함됨)
		const moveCursor = (e: MouseEvent) => {
			gsap.to(cursor, {
				x: e.clientX,
				y: e.clientY,
				duration: 0.15,
				ease: 'power2.out',
			})
		}

		const handleMouseEnter = () => {
			gsap.to(cursor, {
				scale: 1.5,
				backgroundColor: 'var(--color-primary)',
				opacity: 0.2,
				duration: 0.2,
			})
		}

		const handleMouseLeave = () => {
			gsap.to(cursor, {
				scale: 1,
				backgroundColor: 'transparent',
				opacity: 1,
				duration: 0.2,
			})
		}

		window.addEventListener('mousemove', moveCursor)

		// A 태그나 버튼에 마우스를 올렸을 때의 이펙트
		const interactables = document.querySelectorAll(
			"a, button, [role='button']",
		)
		interactables.forEach((el) => {
			el.addEventListener('mouseenter', handleMouseEnter)
			el.addEventListener('mouseleave', handleMouseLeave)
		})

		return () => {
			window.removeEventListener('mousemove', moveCursor)
			interactables.forEach((el) => {
				el.removeEventListener('mouseenter', handleMouseEnter)
				el.removeEventListener('mouseleave', handleMouseLeave)
			})
		}
	}, [])

	return (
		<div
			ref={cursorRef}
			// 데스크탑에서만 작동하도록 hidden 처리, 마우스 이동 시에만 나타남
			className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary sm:block transition-colors"
			style={{ willChange: 'transform' }}
		/>
	)
}
