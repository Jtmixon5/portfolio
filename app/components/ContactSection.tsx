import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import SocialLinks from './SocialLinks';

export default function ContactSection() {
	return (
		<section id="contact" className="contact">
			<div className="wrap">
				<h2>Get in touch</h2>
				<p>I’m open to opportunities in digital design, RTL verification, and computer architecture.</p>
				<div className="flex flex-wrap items-center gap-4">
					<a href="mailto:jtmixon10@gmail.com" className="button primary">
						<Mail size={18} aria-hidden="true" /> jtmixon10@gmail.com
					</a>
					<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="button secondary">
						View resume <ArrowUpRight size={17} aria-hidden="true" />
					</a>
				</div>
				<footer className="flex items-center justify-between">
					<SocialLinks />
					<a className="flex items-center gap-2" href="#top">
						Back to top <ArrowUp size={16} aria-hidden="true" />
					</a>
				</footer>
			</div>
		</section>
	);
}
