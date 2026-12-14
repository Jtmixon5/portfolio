import { Github, Linkedin } from 'lucide-react';

export default function SocialLinks() {
	return (
		<div className="flex items-center gap-5">
			<a href="https://github.com/jtmixon5" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
				<Github size={21} strokeWidth={1.8} aria-hidden="true" />
			</a>
			<a href="https://www.linkedin.com/in/jacobmixon/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
				<Linkedin size={21} strokeWidth={1.8} aria-hidden="true" />
			</a>
		</div>
	);
}
