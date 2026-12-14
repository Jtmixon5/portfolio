import type { LucideIcon } from 'lucide-react';

export default function SectionHeading({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
	return (
		<h2 className="section-heading flex items-center">
			<Icon aria-hidden="true" strokeWidth={1.8} />
			{children}
		</h2>
	);
}
