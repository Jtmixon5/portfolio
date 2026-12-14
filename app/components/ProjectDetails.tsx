'use client';

import { useId, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function ProjectDetails({ title, children }: { title: string; children: React.ReactNode }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const titleId = useId();

	return (
		<>
			<button
				type="button"
				className="project-link inline-flex items-center gap-1.5"
				aria-haspopup="dialog"
				onClick={() => dialog.current?.showModal()}
			>
				View details<span className="sr-only"> for {title}</span> <ArrowUpRight size={17} aria-hidden="true" />
			</button>
			<dialog
				ref={dialog}
				aria-labelledby={titleId}
				onClick={(event) => {
					if (event.target === event.currentTarget) dialog.current?.close();
				}}
			>
				<div className="project-details">
					<div className="flex items-start justify-between gap-4">
						<h3 id={titleId}>{title}</h3>
						<button type="button" onClick={() => dialog.current?.close()} aria-label="Close details">
							<X size={22} aria-hidden="true" />
						</button>
					</div>
					{children}
				</div>
			</dialog>
		</>
	);
}
