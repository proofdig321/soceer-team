'use client'

import { useState } from 'react'
import Link from 'next/link'
import { VscMenu, VscChromeClose } from 'react-icons/vsc'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export default function MobileNav({ items }: { items: { label: string; href: string }[] }) {
	const [open, setOpen] = useState(false)
	const pathname = usePathname()

	useEffect(() => setOpen(false), [pathname])

	return (
		<>
			<button
				className="md:hidden text-white text-xl p-1"
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				aria-controls="stars-mobile-menu"
				onClick={() => setOpen(o => !o)}
			>
				{open ? <VscChromeClose /> : <VscMenu />}
			</button>

			{open && (
				<nav
					id="stars-mobile-menu"
					className="md:hidden absolute top-full left-0 right-0 bg-forest-mid border-t border-white/10 flex flex-col px-4 py-4 gap-4 z-20"
				>
					{items.map((item, i) => (
						<Link
							key={i}
							href={item.href}
							className="text-sm font-medium text-white/80 hover:text-white transition-colors"
						>
							{item.label}
						</Link>
					))}
				</nav>
			)}
		</>
	)
}
