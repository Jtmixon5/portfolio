'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const sections = ['Experience', 'Projects', 'Skills', 'Education', 'Contact'];

export default function Header() {
	const [open, setOpen] = useState(false);
	const toggle = useRef<HTMLButtonElement>(null);

	return (
		<header
			className="site-header sticky top-0 z-20 border-b border-white/10"
			onKeyDown={(event) => {
				if (event.key === 'Escape' && open) {
					setOpen(false);
					toggle.current?.focus();
				}
			}}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
			}}
		>
			<div className="wrap flex h-full items-center">
				<a href="#top" className="brand flex items-center gap-3" onClick={() => setOpen(false)}>
					<svg width="39" height="30" viewBox="0 0 39 30" fill="none" aria-hidden="true">
						<path d="M3 21h6V6h10v18h10V9h7" stroke="var(--accent)" strokeWidth="3.2" strokeLinejoin="round" />
						<circle cx="3" cy="21" r="3" fill="var(--accent)" />
						<circle cx="36" cy="9" r="3" fill="var(--accent)" />
					</svg>
					Jacob Mixon
				</a>
				<button
					type="button"
					className="menu-toggle"
					aria-label={open ? 'Close menu' : 'Open menu'}
					ref={toggle}
					aria-controls="main-nav"
					aria-expanded={open}
					onClick={() => setOpen(!open)}
				>
					{open ? <X /> : <Menu />}
				</button>
				<nav id="main-nav" className={open ? 'nav-links expanded' : 'nav-links'} aria-label="Main">
					{sections.map((section) => (
						<a key={section} href={`#${section.toLowerCase()}`} onClick={() => setOpen(false)}>
							{section}
						</a>
					))}
				</nav>
				<a
					href="/resume.pdf"
					target="_blank"
					rel="noopener noreferrer"
					className="button secondary resume-link"
					onClick={() => setOpen(false)}
				>
					Resume <ArrowUpRight size={17} aria-hidden="true" />
				</a>
			</div>
		</header>
	);
}
